/*
  Admin sign-in (backend plan, Phase 4; security items 15 and 17–20).

  1. Email step   Turnstile, rate limits (per visitor and per email). Any
                  email that isn't an owner (ADMIN_EMAILS) or an active team
                  user (the Users page) is refused with "Wrong email" and
                  goes no further. An unlocked admin is emailed a
                  code; on a browser already trusted for that admin,
                  sign-in happens straight away.
  2. Code step    6 random digits, valid 10 minutes, once, only in the browser
                  that asked (the challenge id lives in an HttpOnly cookie, and
                  the browser must match). 5 wrong tries burn the challenge,
                  lock the email for 30 minutes and alert every admin.
  3. Session      random token in a __Host- cookie (HttpOnly, Secure,
                  SameSite=Strict); Firestore keeps only its hash. 8 hours at
                  most, 30 minutes idle, same browser, email still allowed.
                  Each page and action then checks the user's level for its
                  area (requireAccess / allowedTo; src/lib/admin/access.ts).
  4. Device       after a code, the browser is trusted for 30 days (its own
                  cookie, hash stored); every admin is emailed about it.
  Codes and tokens are never stored, only keyed hashes (ADMIN_SECRET).
  Every step is written to the admin audit log.
*/
import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { io } from "next/cache";
import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { FieldValue, type CollectionReference } from "firebase-admin/firestore";
import { z } from "zod";
import { db } from "../firebase";
import { adminBase, adminEmails, adminLockdown, adminSecret } from "../env";
import { verifyTurnstile } from "../turnstile";
import { checkRateLimit } from "../rate-limit";
import { sendEmail } from "../brevo";
import { adminCodeEmail, adminLockAlert, adminSignInAlert, type SignInContext } from "../email/admin-templates";
import { accessFor } from "./users";
import { canEdit, canView, type Access, type Area } from "@/lib/admin/access";

const CODE_MINUTES = 10;
const CODE_TTL_MS = CODE_MINUTES * 60_000;
const MAX_TRIES = 5;
const LOCK_MS = 30 * 60_000;
const SESSION_MAX_MS = 8 * 60 * 60_000;
const SESSION_IDLE_MS = 30 * 60_000;
const DEVICE_MS = 30 * 24 * 60 * 60_000;

// __Host- cookies need https; local development (http://localhost) uses plain names
const SECURE = process.env.NODE_ENV === "production";
const COOKIE = {
  session: SECURE ? "__Host-ake-admin" : "ake-admin",
  device: SECURE ? "__Host-ake-device" : "ake-device",
  challenge: SECURE ? "__Host-ake-otp" : "ake-otp",
} as const;

const cookieOptions = (maxAgeMs: number) => ({ httpOnly: true, secure: SECURE, sameSite: "strict" as const, path: "/", maxAge: Math.floor(maxAgeMs / 1000) });

const col = {
  challenges: () => db().collection("adminChallenges"),
  sessions: () => db().collection("adminSessions"),
  devices: () => db().collection("adminDevices"),
  locks: () => db().collection("adminLocks"),
  audit: () => db().collection("adminAudit"),
};

/* ---------- small helpers ---------- */

const keyed = (kind: string, value: string) => createHmac("sha256", adminSecret()).update(`${kind}|${value}`).digest("hex");
const newToken = () => randomBytes(32).toString("base64url");
const TOKEN_RE = /^[A-Za-z0-9_-]{40,60}$/;

function sameHash(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!domain) return "your email";
  return `${user.slice(0, 2)}${"•".repeat(Math.max(1, Math.min(6, user.length - 2)))}@${domain}`;
}

function describeBrowser(ua: string): string {
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\//.test(ua)
      ? "Opera"
      : /Firefox\//.test(ua)
        ? "Firefox"
        : /Chrome\//.test(ua)
          ? "Chrome"
          : /Safari\//.test(ua)
            ? "Safari"
            : "A browser";
  const os = /iPhone/.test(ua)
    ? "iPhone"
    : /iPad/.test(ua)
      ? "iPad"
      : /Android/.test(ua)
        ? "Android"
        : /Mac OS X/.test(ua)
          ? "Mac"
          : /Windows/.test(ua)
            ? "Windows"
            : /Linux/.test(ua)
              ? "Linux"
              : "unknown system";
  return `${browser} on ${os}`;
}

export type RequestContext = { ip: string | null; ipHash: string; uaKey: string; browser: string; place: string };

/** Who's asking: IP (hashed for storage), browser and rough place, from the request headers. */
export const requestContext = cache(async (): Promise<RequestContext> => {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;
  const ua = (h.get("user-agent") ?? "").slice(0, 512);
  let city = "";
  try {
    city = decodeURIComponent(h.get("x-vercel-ip-city") ?? "");
  } catch {}
  const country = h.get("x-vercel-ip-country") ?? "";
  const place = [city, country].filter((p) => p && /^[\p{L}\p{M} .'-]{1,60}$/u.test(p)).join(", ") || "Unknown place";
  return {
    ip,
    ipHash: keyed("ip", ip ?? "unknown").slice(0, 16),
    // version numbers are left out, so a browser update doesn't count as a new browser
    uaKey: keyed("ua", ua.replace(/[\d._]+/g, "")),
    browser: describeBrowser(ua),
    place,
  };
});

/** Adds a line to the admin audit log; never throws. */
export async function audit(actor: string, action: string, detail = "", ctx?: RequestContext): Promise<void> {
  try {
    const c = ctx ?? (await requestContext());
    await col.audit().add({
      actor: actor.slice(0, 254),
      action,
      detail: detail.slice(0, 500),
      place: c.place,
      browser: c.browser,
      ipHash: c.ipHash,
      at: FieldValue.serverTimestamp(),
    });
  } catch (err) {
    console.error("[admin] audit write failed", err);
  }
}

function signInContext(email: string, c: RequestContext): SignInContext {
  return { email, place: c.place, browser: c.browser, at: new Date() };
}

function emailAllAdmins(built: ReturnType<typeof adminSignInAlert>): Promise<void> {
  return sendEmail({ to: adminEmails().map((email) => ({ email })), ...built }).catch((err) => console.error("[admin] alert email failed", err));
}

/* ---------- sessions and devices ---------- */

async function createSession(email: string, c: RequestContext): Promise<void> {
  const token = newToken();
  const now = Date.now();
  await col.sessions().doc(keyed("session", token)).set({
    email,
    createdAt: now,
    lastSeenAt: now,
    expiresAt: now + SESSION_MAX_MS,
    uaKey: c.uaKey,
    ipHash: c.ipHash,
    browser: c.browser,
    place: c.place,
  });
  (await cookies()).set(COOKIE.session, token, cookieOptions(SESSION_MAX_MS));
}

async function trustDevice(email: string, c: RequestContext): Promise<void> {
  const token = newToken();
  const now = Date.now();
  await col.devices().doc(keyed("device", token)).set({
    email,
    uaKey: c.uaKey,
    browser: c.browser,
    place: c.place,
    createdAt: now,
    lastUsedAt: now,
    expiresAt: now + DEVICE_MS,
  });
  (await cookies()).set(COOKIE.device, token, cookieOptions(DEVICE_MS));
}

/** The trusted-device record for this browser and email, if it's still valid. */
async function trustedDevice(email: string, c: RequestContext) {
  const token = (await cookies()).get(COOKIE.device)?.value;
  if (!token || !TOKEN_RE.test(token)) return null;
  const ref = col.devices().doc(keyed("device", token));
  const snap = await ref.get();
  const d = snap.data();
  if (!d || d.email !== email || d.uaKey !== c.uaKey || typeof d.expiresAt !== "number" || d.expiresAt < Date.now()) return null;
  return ref;
}

async function isLocked(emailKey: string): Promise<boolean> {
  const snap = await col.locks().doc(emailKey).get();
  const until = snap.get("until");
  return typeof until === "number" && until > Date.now();
}

export type AdminSession = { id: string; email: string; createdAt: number; expiresAt: number; owner: boolean; access: Access };

/** The signed-in admin for this request, or null. Checked on every admin page, action and route. */
export const currentAdmin = cache(async (): Promise<AdminSession | null> => {
  // per request, never prerendered: the database client below uses random ids
  await io();
  if (adminLockdown()) return null;
  const token = (await cookies()).get(COOKIE.session)?.value;
  if (!token || !TOKEN_RE.test(token)) return null;
  const id = keyed("session", token);
  const ref = col.sessions().doc(id);
  const snap = await ref.get();
  const d = snap.data();
  if (!d) return null;
  const now = Date.now();
  const c = await requestContext();
  const stale = typeof d.expiresAt !== "number" || d.expiresAt < now || typeof d.lastSeenAt !== "number" || now - d.lastSeenAt > SESSION_IDLE_MS;
  const who = typeof d.email === "string" ? await accessFor(d.email) : null;
  const allowed = who !== null;
  if (stale || !allowed || d.uaKey !== c.uaKey) {
    await ref.delete().catch(() => {});
    if (allowed && d.uaKey !== c.uaKey) await audit(d.email, "Session refused: different browser", "", c);
    return null;
  }
  if (now - d.lastSeenAt > 60_000) await ref.update({ lastSeenAt: now }).catch(() => {});
  return { id, email: d.email, createdAt: d.createdAt, expiresAt: d.expiresAt, owner: who.owner, access: who.access };
});

/** For admin pages, actions and routes: the admin, or off to the sign-in page. */
export async function requireAdmin(): Promise<AdminSession> {
  const admin = await currentAdmin();
  if (!admin) redirect(`${adminBase()}/sign-in`);
  return admin;
}

/** For pages and routes of one area: the admin, or the "no access" page. */
export async function requireAccess(area: Area, level: "view" | "edit" = "view"): Promise<AdminSession> {
  const admin = await requireAdmin();
  const ok = level === "edit" ? canEdit(admin.access, area) : canView(admin.access, area);
  if (!ok) redirect(`${adminBase()}/no-access`);
  return admin;
}

/** For Security and Users: owners only. */
export async function requireOwner(): Promise<AdminSession> {
  const admin = await requireAdmin();
  if (!admin.owner) redirect(`${adminBase()}/no-access`);
  return admin;
}

/** For Server Actions: may this admin change things in this area? */
export const allowedTo = (admin: AdminSession, area: Area) => canEdit(admin.access, area);

/* ---------- the two sign-in steps ---------- */

export type StartResult = { ok: true; step: "code"; hint: string } | { ok: true; step: "done" } | { ok: false; message: string };
export type VerifyResult = { ok: true } | { ok: false; message: string; restart?: boolean };

const emailSchema = z.email().max(254);
const TOO_MANY = "Too many attempts from here. Please wait an hour and try again.";

export async function startSignIn(rawEmail: string | null, turnstileToken: string | null): Promise<StartResult> {
  if (adminLockdown()) return { ok: false, message: "Admin sign-in is switched off right now." };
  const c = await requestContext();
  if (!(await verifyTurnstile(turnstileToken, c.ip))) {
    return { ok: false, message: "We couldn't confirm you're not a robot. Please wait a second and try again." };
  }
  const parsed = emailSchema.safeParse((rawEmail ?? "").trim().toLowerCase());
  if (!parsed.success) return { ok: false, message: "Please enter a valid email address." };
  const email = parsed.data;
  const emailKey = keyed("email", email);

  if (!(await checkRateLimit("admin-code", c.ip, 10))) return { ok: false, message: TOO_MANY };

  // only owners and active team users go any further (decided by Kelechi, 2026-12-20: say so plainly)
  if (!(await accessFor(email))) {
    await audit(email, "Sign-in refused: not an admin email", "", c);
    return { ok: false, message: "Wrong email. Please enter an admin email." };
  }
  if (!(await checkRateLimit(`admin-code-${emailKey.slice(0, 24)}`, "any", 5))) return { ok: false, message: TOO_MANY };
  if (await isLocked(emailKey)) {
    await audit(email, "Sign-in code refused: locked", "", c);
    return { ok: false, message: "Too many wrong codes were typed for this email. Sign-in is locked for 30 minutes." };
  }

  // a browser already trusted for this admin: no code needed
  const device = await trustedDevice(email, c);
  if (device) {
    await device.update({ lastUsedAt: Date.now() });
    await createSession(email, c);
    await audit(email, "Signed in (trusted browser)", "", c);
    return { ok: true, step: "done" };
  }

  // a fresh code, emailed to the admin; the challenge is tied to this browser by a cookie
  const id = newToken();
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await col.challenges().doc(keyed("challenge", id)).set({
    emailKey,
    email,
    allowed: true,
    codeHash: keyed("code", `${id}|${code}`),
    attempts: 0,
    used: false,
    uaKey: c.uaKey,
    expiresAt: Date.now() + CODE_TTL_MS,
    createdAt: FieldValue.serverTimestamp(),
  });
  (await cookies()).set(COOKIE.challenge, id, cookieOptions(CODE_TTL_MS));
  after(() => sendEmail({ to: { email }, ...adminCodeEmail(code, CODE_MINUTES, signInContext(email, c)) }).catch((err) => console.error("[admin] code email failed", err)));
  await audit(email, "Sign-in code sent", "", c);
  return { ok: true, step: "code", hint: maskEmail(email) };
}

export async function verifyCode(rawCode: string | null): Promise<VerifyResult> {
  if (adminLockdown()) return { ok: false, message: "Admin sign-in is switched off right now." };
  const c = await requestContext();
  if (!(await checkRateLimit("admin-verify", c.ip, 30))) return { ok: false, message: TOO_MANY };

  const jar = await cookies();
  const id = jar.get(COOKIE.challenge)?.value;
  const expired: VerifyResult = { ok: false, message: "This code has run out or was already used. Please ask for a new one.", restart: true };
  if (!id || !TOKEN_RE.test(id)) return expired;
  const code = (rawCode ?? "").replace(/\D/g, "");

  const ref = col.challenges().doc(keyed("challenge", id));
  type Outcome = { r: "ok"; email: string } | { r: "wrong"; left: number } | { r: "locked"; email: string | null; allowed: boolean } | { r: "expired" };
  const outcome = await db().runTransaction<Outcome>(async (tx) => {
    const snap = await tx.get(ref);
    const ch = snap.data();
    if (!ch || ch.used || typeof ch.expiresAt !== "number" || ch.expiresAt < Date.now() || ch.uaKey !== c.uaKey) return { r: "expired" };
    const lockRef = col.locks().doc(ch.emailKey);
    const lock = await tx.get(lockRef);
    if ((lock.get("until") ?? 0) > Date.now()) return { r: "expired" };

    const attempts = (ch.attempts ?? 0) + 1;
    const good = ch.allowed === true && /^\d{6}$/.test(code) && sameHash(keyed("code", `${id}|${code}`), ch.codeHash);
    if (good) {
      tx.update(ref, { used: true, attempts });
      return { r: "ok", email: ch.email };
    }
    if (attempts >= MAX_TRIES) {
      tx.update(ref, { used: true, attempts });
      tx.set(lockRef, { until: Date.now() + LOCK_MS, email: ch.email ?? null, at: FieldValue.serverTimestamp() });
      return { r: "locked", email: ch.email ?? null, allowed: ch.email !== null };
    }
    tx.update(ref, { attempts });
    return { r: "wrong", left: MAX_TRIES - attempts };
  });

  if (outcome.r === "expired") {
    jar.delete(COOKIE.challenge);
    return expired;
  }
  if (outcome.r === "wrong") {
    return { ok: false, message: `That code isn't right. ${outcome.left} ${outcome.left === 1 ? "try" : "tries"} left.` };
  }
  if (outcome.r === "locked") {
    jar.delete(COOKIE.challenge);
    if (outcome.email) {
      await audit(outcome.email, "Sign-in locked: 5 wrong codes", "", c);
      if (outcome.allowed) after(() => emailAllAdmins(adminLockAlert(signInContext(outcome.email!, c))));
    }
    return { ok: false, message: "Too many wrong codes. Sign-in is locked for 30 minutes.", restart: true };
  }

  // checked again at the last moment: an owner taken off ADMIN_EMAILS, or a team user paused or removed, can't finish signing in
  jar.delete(COOKIE.challenge);
  if (!outcome.email || !(await accessFor(outcome.email))) {
    await audit(outcome.email ?? "unknown", "Sign-in refused: not on the admin list", "", c);
    return expired;
  }

  // signed in: a fresh session, and this browser is trusted for 30 days
  await createSession(outcome.email, c);
  await trustDevice(outcome.email, c);
  await audit(outcome.email, "Signed in with a code (new browser trusted)", "", c);
  after(() => emailAllAdmins(adminSignInAlert(signInContext(outcome.email, c))));
  return { ok: true };
}

/* ---------- signing out and revoking ---------- */

export async function signOut(): Promise<void> {
  const admin = await currentAdmin();
  const jar = await cookies();
  if (admin) {
    await col.sessions().doc(admin.id).delete();
    await audit(admin.email, "Signed out");
  }
  jar.delete(COOKIE.session);
}

/** Ends every session and forgets every trusted browser, for both admins. */
export async function signOutEverywhere(actor: string): Promise<void> {
  for (const c of [col.sessions(), col.devices()]) {
    const snap = await c.limit(500).get();
    const batch = db().batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
  (await cookies()).delete(COOKIE.session);
  (await cookies()).delete(COOKIE.device);
  await audit(actor, "Signed out everywhere (all sessions and trusted browsers removed)");
}

const HASH_ID = /^[a-f0-9]{64}$/;

export async function revokeSession(actor: string, id: string): Promise<void> {
  if (!HASH_ID.test(id)) return;
  await col.sessions().doc(id).delete();
  await audit(actor, "Ended a session");
}

export async function revokeDevice(actor: string, id: string): Promise<void> {
  if (!HASH_ID.test(id)) return;
  await col.devices().doc(id).delete();
  await audit(actor, "Removed a trusted browser");
}

/** Deletes expired challenges, sessions, devices and locks (run by the daily cron). */
export async function cleanUpAdminRecords(): Promise<number> {
  const now = Date.now();
  let removed = 0;
  const jobs: [CollectionReference, string][] = [
    [col.challenges(), "expiresAt"],
    [col.sessions(), "expiresAt"],
    [col.devices(), "expiresAt"],
    [col.locks(), "until"],
  ];
  for (const [c, field] of jobs) {
    const snap = await c.where(field, "<", now).limit(400).get();
    if (snap.empty) continue;
    const batch = db().batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    removed += snap.size;
  }
  return removed;
}
