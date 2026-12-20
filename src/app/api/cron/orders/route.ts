/*
  Daily job for unpaid orders (Vercel Cron, vercel.json: 07:00 UTC = 08:00
  Lagos; the Hobby plan allows one run a day, and Vercel may start it any
  time within that hour). Every pending
  order is checked with Paystack first, then:
    paid after all (webhook missed) → marked paid, receipt + office alert
    declined                        → failed, "didn't go through" email
    2 hours old, no reminder yet    → one "finish your order" reminder
    24 hours old                    → cancelled, "order cancelled" email
  Each email goes once (closePendingOrder / claimReminder succeed once).
  The waits can be shortened for testing (orderTimings in env.ts).
  Vercel sends Authorization: Bearer $CRON_SECRET; anything else gets 401.
*/
import { after } from "next/server";
import { db } from "@/server/firebase";
import { cronSecret, orderTimings } from "@/server/env";
import { claimReminder, closePendingOrder, markPaid, type Order } from "@/server/orders";
import { verify } from "@/server/paystack";
import { sendCustomerOrderEmail, sendOrderEmails } from "@/server/order-emails";
import { logEvent } from "@/server/admin/events";
import { cleanUpAdminRecords } from "@/server/admin/auth";

const BATCH = 200;

export async function GET(request: Request) {
  const secret = cronSecret();
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });

  const { reminderMs, cancelMs } = orderTimings();
  const now = Date.now();
  // status only (no composite index needed); age is checked here
  const snap = await db().collection("orders").where("status", "==", "pending").limit(BATCH * 5).get();
  const due = snap.docs
    .map((d) => ({ order: d.data() as Order, age: now - (d.get("createdAt")?.toMillis?.() ?? now), reminded: !!d.get("reminderSentAt") }))
    .filter((x) => x.age >= cancelMs || (x.age >= reminderMs && !x.reminded))
    .slice(0, BATCH);

  const counts = { paid: 0, failed: 0, reminded: 0, cancelled: 0, errors: 0 };
  const jobs: (() => Promise<void>)[] = [];
  for (const { order, age } of due) {
    const ref = order.reference;
    try {
      const txn = await verify(ref).catch(() => null);
      if (txn?.status === "success") {
        const outcome = await markPaid(txn);
        if (outcome.result === "paid") {
          counts.paid++;
          jobs.push(() => sendOrderEmails(outcome.order, outcome.oversold));
        }
      } else if (txn?.status === "failed") {
        if (await closePendingOrder(ref, "failed")) {
          counts.failed++;
          jobs.push(() => sendCustomerOrderEmail("failed", order));
        }
      } else if (age >= cancelMs) {
        if (await closePendingOrder(ref, "cancelled")) {
          counts.cancelled++;
          jobs.push(() => sendCustomerOrderEmail("cancelled", order));
        }
      } else if (await claimReminder(ref)) {
        counts.reminded++;
        jobs.push(() => sendCustomerOrderEmail("reminder", order));
      }
    } catch (err) {
      counts.errors++;
      console.error(`[cron] order ${ref} failed`, err);
    }
  }
  if (jobs.length) after(async () => void (await Promise.all(jobs.map((j) => j()))));
  after(async () => {
    // expired admin sign-in codes, sessions, trusted browsers and locks
    const cleaned = await cleanUpAdminRecords().catch((err) => (console.error("[cron] admin clean-up failed", err), 0));
    await logEvent("cron.orders", `Daily check: ${due.length} unpaid order${due.length === 1 ? "" : "s"} looked at`, { checked: due.length, ...counts, adminRecordsRemoved: cleaned });
  });
  return Response.json({ checked: due.length, ...counts });
}
