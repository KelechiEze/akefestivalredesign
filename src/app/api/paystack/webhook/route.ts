/*
  Paystack's webhook: Paystack tells us directly that a payment went
  through. This is what officially marks an order paid.
    1. the signature must match (else 401)
    2. each event is handled once (paymentEvents)
    3. charge.success → markPaid(): amount and currency checked, order paid
       and stock reduced in one transaction
    4. the receipt and the office alert go out after the answer
  The Paystack account is Book Buzz Foundation's and shared with their other
  payments, so anything that isn't one of our orders (AKE-… reference) is
  answered 200 and ignored. Paystack retries on anything but 200.
*/
import { after } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "@/server/firebase";
import { checkSignature } from "@/server/paystack";
import { markPaid, REFERENCE_RE, type PaystackTxn } from "@/server/orders";
import { sendOrderEmails } from "@/server/order-emails";
import { logEvent } from "@/server/admin/events";

const MAX_BODY = 1_000_000;

type Event = { event?: string; data?: Partial<PaystackTxn> & { id?: number } };

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return new Response("Too large", { status: 413 });
  if (!checkSignature(raw, request.headers.get("x-paystack-signature"))) {
    return new Response("Bad signature", { status: 401 });
  }

  let body: Event;
  try {
    body = JSON.parse(raw) as Event;
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }

  const reference = typeof body.data?.reference === "string" ? body.data.reference : "";
  // not ours (another Book Buzz Foundation payment) or not a payment event we use
  if (body.event !== "charge.success" || !REFERENCE_RE.test(reference)) {
    // only our own references are recorded: other Book Buzz Foundation payments leave no trace here
    if (REFERENCE_RE.test(reference)) after(() => logEvent("webhook.ignored", `Paystack ${String(body.event).slice(0, 40)} for ${reference} (not used)`, { reference }));
    return new Response("Ignored", { status: 200 });
  }

  const eventId = `paystack_${body.event}_${body.data?.id ?? reference}`.replace(/[^\w.-]/g, "_");
  const eventRef = db().collection("paymentEvents").doc(eventId);
  try {
    if ((await eventRef.get()).exists) {
      after(() => logEvent("webhook.duplicate", `Paystack sent ${reference} again (already handled)`, { reference }));
      return new Response("Already handled", { status: 200 });
    }

    const data = body.data!;
    const outcome = await markPaid({
      reference,
      status: String(data.status ?? ""),
      amount: Number(data.amount),
      currency: String(data.currency ?? ""),
      channel: data.channel ?? null,
      paid_at: data.paid_at ?? null,
      fees: typeof data.fees === "number" ? data.fees : null,
    });

    await eventRef.set({ provider: "paystack", event: body.event, reference, outcome: outcome.result, receivedAt: FieldValue.serverTimestamp() });

    if (outcome.result === "paid") after(() => sendOrderEmails(outcome.order, outcome.oversold));
    if (outcome.result === "paid") after(() => logEvent("webhook.paid", `${reference} paid (Paystack webhook)`, { reference }));
    if (outcome.result === "mismatch") {
      console.error(`[paystack] amount or currency mismatch for ${reference}`);
      after(() => logEvent("webhook.mismatch", `${reference}: amount or currency didn't match the order`, { reference }));
    }
    return new Response("OK", { status: 200 });
  } catch (err) {
    // a 500 makes Paystack try again later; markPaid is safe to repeat
    console.error(`[paystack] webhook failed for ${reference}`, err);
    after(() => logEvent("webhook.error", `Webhook failed for ${reference} (Paystack will retry)`, { reference }));
    return new Response("Error", { status: 500 });
  }
}
