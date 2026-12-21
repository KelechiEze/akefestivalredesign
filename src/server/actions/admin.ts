"use server";
/*
  Server Actions for the admin dashboard. Every one of them:
    1. checks the admin session itself (requireAdmin), never trusting the page
    2. validates its input with zod
    3. writes what it did to the admin audit log
    4. returns only a short message, never internal details
*/
import "server-only";
import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";
import { db } from "../firebase";
import { brevoTemplateId, staffEmails } from "../env";
import { sendEmail } from "../brevo";
import { allowedTo, audit, requireAdmin, revokeDevice, revokeSession, signOutEverywhere, type AdminSession } from "../admin/auth";
import { AREA_KEYS, cleanAccess, LEVELS, presetLabel, PRESETS, type Area } from "@/lib/admin/access";
import { endAllFor, getTeamUser, isOwner, removeTeamUser, saveTeamUser } from "../admin/users";
import { closePendingOrder, getOrder, markPaid, REFERENCE_RE, type Order } from "../orders";
import { verify } from "../paystack";
import { sendCustomerOrderEmail, sendOrderEmails } from "../order-emails";
import { orderReady, orderRefunded, orderShipped } from "../email/order-templates";
import { logEvent } from "../admin/events";
import { EMAILS_CUSTOMER, nextStatuses, STATUS_LABEL, type Status } from "@/lib/admin/order-flow";
import type { ActionState } from "./admin-state";

const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" ? v : null;
};
const done = (message: string): ActionState => ({ ok: true, message, at: Date.now() });
const fail = (message: string): ActionState => ({ ok: false, message, at: Date.now() });
const refresh = () => revalidatePath("/ake-console", "layout");
const VIEW_ONLY = "You can look at this, but not change it. Ask an owner for edit access.";
/** the admin, if they may change things in this area (null: refuse with VIEW_ONLY) */
async function editor(area: Area): Promise<AdminSession | null> {
  const admin = await requireAdmin();
  return allowedTo(admin, area) ? admin : null;
}
async function owner(): Promise<AdminSession | null> {
  const admin = await requireAdmin();
  return admin.owner ? admin : null;
}

/* ---------- orders ---------- */

const statusSchema = z.object({
  reference: z.string().regex(REFERENCE_RE),
  status: z.enum(["packed", "shipped", "ready_for_collection", "completed", "refunded"]),
  note: z.string().trim().max(1000).optional().default(""),
});

export async function setOrderStatus(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await editor("orders");
  if (!admin) return fail(VIEW_ONLY);
  const p = statusSchema.safeParse({ reference: str(fd, "reference"), status: str(fd, "status"), note: str(fd, "note") ?? "" });
  if (!p.success) return fail("That change couldn't be read. Please refresh and try again.");
  const { reference, status, note } = p.data;
  const ref = db().collection("orders").doc(reference);
  try {
    const order = await db().runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) return null;
      const o = snap.data() as Order;
      if (!nextStatuses(o.status as Status, !o.address).includes(status)) return { o, allowed: false as const };
      tx.update(ref, {
        status,
        ...(note ? { note } : {}),
        statusHistory: FieldValue.arrayUnion({ status, at: new Date(), by: admin.email, ...(note ? { note } : {}) }),
        updatedAt: FieldValue.serverTimestamp(),
      });
      return { o: { ...o, status } as Order, allowed: true as const };
    });
    if (!order) return fail("That order doesn't exist.");
    if (!order.allowed) return fail(`An order that's "${STATUS_LABEL[order.o.status as Status]}" can't move to "${STATUS_LABEL[status]}".`);

    await audit(admin.email, `Order ${reference} → ${STATUS_LABEL[status]}`, note);
    if (EMAILS_CUSTOMER.includes(status)) {
      const o = order.o;
      const built = status === "shipped" ? orderShipped(o, note || undefined) : status === "ready_for_collection" ? orderReady(o, note || undefined) : orderRefunded(o, note || undefined);
      after(() =>
        sendEmail({ to: { email: o.customer.email, name: o.customer.name }, replyTo: { email: staffEmails()[0], name: "Aké Arts & Book Festival" }, ...built, templateId: brevoTemplateId(status === "shipped" ? "ORDER_SHIPPED" : status === "ready_for_collection" ? "ORDER_READY" : "ORDER_REFUNDED") }).catch(
          (err) => logEvent("email.failed", `"${STATUS_LABEL[status]}" email failed for ${reference}`, { reference, reason: String(err).slice(0, 200) }),
        ),
      );
    }
    refresh();
    return done(`${reference} is now "${STATUS_LABEL[status]}".${EMAILS_CUSTOMER.includes(status) ? " The customer has been emailed." : ""}`);
  } catch (err) {
    console.error("[admin] status change failed", err);
    return fail("Something went wrong. Please try again.");
  }
}

const noteSchema = z.object({ reference: z.string().regex(REFERENCE_RE), note: z.string().trim().max(1000) });

export async function saveOrderNote(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await editor("orders");
  if (!admin) return fail(VIEW_ONLY);
  const p = noteSchema.safeParse({ reference: str(fd, "reference"), note: str(fd, "note") ?? "" });
  if (!p.success) return fail("Please keep the note under 1,000 characters.");
  const ref = db().collection("orders").doc(p.data.reference);
  if (!(await ref.get()).exists) return fail("That order doesn't exist.");
  await ref.update({ note: p.data.note, updatedAt: FieldValue.serverTimestamp() });
  await audit(admin.email, `Note on order ${p.data.reference}`, p.data.note);
  refresh();
  return done("Note saved.");
}

/** Asks Paystack how an order's payment went and brings the order up to date (same steps as the webhook). */
export async function checkWithPaystack(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await editor("orders");
  if (!admin) return fail(VIEW_ONLY);
  const reference = str(fd, "reference") ?? "";
  if (!REFERENCE_RE.test(reference)) return fail("That isn't an order number.");
  const order = await getOrder(reference);
  if (!order) return fail("That order doesn't exist.");
  try {
    const txn = await verify(reference);
    await audit(admin.email, `Checked ${reference} with Paystack`, `Paystack: ${txn.status}`);
    if (txn.status === "success") {
      const outcome = await markPaid(txn);
      if (outcome.result === "paid") {
        after(() => sendOrderEmails(outcome.order, outcome.oversold));
        refresh();
        return done("Paystack says it's paid. The order is now Paid and the emails have gone out.");
      }
      if (outcome.result === "mismatch") return fail("Paystack says paid, but the amount doesn't match the order. Check it in the Paystack dashboard.");
      refresh();
      return done("Paystack says it's paid. The order was already up to date.");
    }
    if (txn.status === "failed" && order.status === "pending") {
      if (await closePendingOrder(reference, "failed")) after(() => sendCustomerOrderEmail("failed", order));
      refresh();
      return done("Paystack says the payment failed. The order is now Payment failed.");
    }
    return done(`Paystack says: ${txn.status || "no payment yet"}.`);
  } catch {
    return done("Paystack has no payment for this order yet (the customer never reached the payment page, or left it).");
  }
}

/* ---------- form entries ---------- */

const entrySchema = z.object({ id: z.string().regex(/^[A-Za-z0-9]{10,40}$/), status: z.enum(["new", "read", "done"]) });

export async function setEntryStatus(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await editor("entries");
  if (!admin) return fail(VIEW_ONLY);
  const p = entrySchema.safeParse({ id: str(fd, "id"), status: str(fd, "status") });
  if (!p.success) return fail("That change couldn't be read.");
  const ref = db().collection("submissions").doc(p.data.id);
  if (!(await ref.get()).exists) return fail("That entry doesn't exist.");
  await ref.update({ status: p.data.status, updatedAt: FieldValue.serverTimestamp() });
  await audit(admin.email, `Form entry ${p.data.id} marked ${p.data.status}`);
  refresh();
  return done(`Marked ${p.data.status}.`);
}

/* ---------- stock ---------- */

const stockSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,80}__[^/]{1,40}__[^/]{1,20}$/i),
  stock: z.coerce.number().int().min(0).max(100000),
});

export async function setStock(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await editor("stock");
  if (!admin) return fail(VIEW_ONLY);
  const p = stockSchema.safeParse({ id: str(fd, "id"), stock: str(fd, "stock") });
  if (!p.success) return fail("Stock must be a whole number from 0 to 100,000.");
  const ref = db().collection("inventory").doc(p.data.id);
  const before = await ref.get();
  if (!before.exists) return fail("That stock line doesn't exist.");
  await ref.update({ stock: p.data.stock, updatedAt: FieldValue.serverTimestamp() });
  await audit(admin.email, `Stock ${p.data.id}: ${before.get("stock") ?? 0} → ${p.data.stock}`);
  refresh();
  return done("Stock saved.");
}

/* ---------- security ---------- */

export async function endSession(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await owner();
  if (!admin) return fail("Only an owner can do that.");
  const id = str(fd, "id") ?? "";
  if (id === admin.id) return fail("That's this session: use Log out instead.");
  await revokeSession(admin.email, id);
  refresh();
  return done("Session ended.");
}

export async function forgetDevice(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await owner();
  if (!admin) return fail("Only an owner can do that.");
  await revokeDevice(admin.email, str(fd, "id") ?? "");
  refresh();
  return done("That browser will need a code next time.");
}

export async function signOutAll(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await owner();
  if (!admin) return fail("Only an owner can do that.");
  if (str(fd, "confirm") !== "yes") return fail("Tick the box to confirm.");
  await signOutEverywhere(admin.email);
  return done("Everyone has been signed out, including you.");
}

/* ---------- users (owners only) ---------- */

const userSchema = z.object({
  email: z.email().max(254).transform((e) => e.trim().toLowerCase()),
  name: z.string().trim().min(1).max(80).regex(/^[^\p{Cc}<>]*$/u),
});

/** the access levels sent by the Users page form (a-<area>), or a preset's */
function accessFromForm(fd: FormData) {
  const preset = PRESETS.find((p) => p.key === str(fd, "preset"));
  if (preset) return preset.access;
  return cleanAccess(Object.fromEntries(AREA_KEYS.map((k) => [k, str(fd, `a-${k}`)])));
}

export async function addUser(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await owner();
  if (!admin) return fail("Only an owner can add users.");
  const p = userSchema.safeParse({ email: str(fd, "email") ?? "", name: str(fd, "name") ?? "" });
  if (!p.success) return fail("Please enter a name and a valid email address.");
  if (isOwner(p.data.email)) return fail("That email is already an owner.");
  if (await getTeamUser(p.data.email)) return fail("That person is already a user: change their access in the table.");
  const access = accessFromForm(fd);
  await saveTeamUser(admin.email, { ...p.data, access }, true);
  await audit(admin.email, `Added user ${p.data.email} (${presetLabel(access)})`);
  refresh();
  return done(`${p.data.name} can now sign in with ${p.data.email}.`);
}

export async function updateUser(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await owner();
  if (!admin) return fail("Only an owner can change access.");
  const p = userSchema.safeParse({ email: str(fd, "email") ?? "", name: str(fd, "name") ?? "" });
  if (!p.success) return fail("That change couldn't be read. Please refresh and try again.");
  const before = await getTeamUser(p.data.email);
  if (!before) return fail("That user doesn't exist any more.");
  const access = cleanAccess(Object.fromEntries(AREA_KEYS.map((k) => [k, str(fd, `a-${k}`)])));
  const active = str(fd, "active") === "yes";
  await saveTeamUser(admin.email, { ...p.data, access, active }, false);
  // less access, or paused: they sign in again so nothing stale stays open
  const reduced = !active || AREA_KEYS.some((k) => LEVELS.indexOf(access[k]) < LEVELS.indexOf(before.access[k]));
  if (reduced) await endAllFor(p.data.email);
  await audit(admin.email, `Changed access for ${p.data.email}: ${active ? presetLabel(access) : "paused"}`);
  refresh();
  return done(`Saved.${reduced ? " They have been signed out and will sign in again with a code." : ""}`);
}

export async function deleteUser(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await owner();
  if (!admin) return fail("Only an owner can remove users.");
  const email = (str(fd, "email") ?? "").trim().toLowerCase();
  if (!(await getTeamUser(email))) return fail("That user doesn't exist any more.");
  await removeTeamUser(email);
  await audit(admin.email, `Removed user ${email}`);
  refresh();
  return done(`${email} can no longer sign in, and has been signed out.`);
}
