/*
  The site's event log for the admin dashboard (Firestore `systemEvents`):
  things worth seeing that aren't an order or a form entry, e.g. spam
  blocked, an email that failed, a webhook event that was ignored or didn't
  match, a cron run. logEvent never throws and never holds up the visitor:
  call it inside after() or fire and forget.
*/
import "server-only";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../firebase";

export type EventKind =
  | "spam.turnstile" // failed the bot check
  | "spam.honeypot" // filled the hidden field
  | "spam.rate-limit" // too many sends
  | "email.failed" // Brevo refused or failed to send
  | "webhook.ignored" // not ours or not an event we use
  | "webhook.duplicate" // already handled
  | "webhook.mismatch" // amount or currency didn't match the order
  | "webhook.paid" // an order paid through the webhook
  | "webhook.error" // our handler failed (Paystack will retry)
  | "cron.orders" // the hourly unpaid-orders run
  | "checkout.started" // an order was created and sent to Paystack
  | "checkout.failed"; // creating the order or starting the payment failed

export type EventLevel = "info" | "warn" | "error";

const LEVEL: Record<EventKind, EventLevel> = {
  "spam.turnstile": "warn",
  "spam.honeypot": "warn",
  "spam.rate-limit": "warn",
  "email.failed": "error",
  "webhook.ignored": "info",
  "webhook.duplicate": "info",
  "webhook.mismatch": "error",
  "webhook.paid": "info",
  "webhook.error": "error",
  "cron.orders": "info",
  "checkout.started": "info",
  "checkout.failed": "error",
};

/** Records an event. `detail` must not hold secrets; keep it short. */
export async function logEvent(kind: EventKind, summary: string, detail: Record<string, string | number | boolean | null> = {}): Promise<void> {
  try {
    await db()
      .collection("systemEvents")
      .add({ kind, level: LEVEL[kind], summary: summary.slice(0, 300), detail, at: FieldValue.serverTimestamp() });
  } catch (err) {
    console.error("[events] couldn't log", kind, err);
  }
}
