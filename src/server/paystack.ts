/*
  Paystack, through its REST API (no SDK). The visitor pays on Paystack's
  own page, so card details never reach this site.
    initialize  start a payment for an order → the page to send them to
    verify      ask Paystack how a payment went
    checkSignature  prove a webhook really came from Paystack
  Amounts go to Paystack in kobo (naira × 100).
*/
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { paystackSecret } from "./env";
import type { Order, PaystackTxn } from "./orders";

const API = "https://api.paystack.co";

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${paystackSecret()}`, "content-type": "application/json", accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const body = (await res.json().catch(() => null)) as { status?: boolean; message?: string; data?: T } | null;
  if (!res.ok || !body?.status || body.data === undefined) {
    throw new Error(`Paystack ${path.split("?")[0]} failed (${res.status}): ${body?.message ?? "no message"}`);
  }
  return body.data;
}

/** Starts a payment; returns the Paystack page to send the visitor to. */
export async function initialize(order: Order, origin: string): Promise<string> {
  const data = await call<{ authorization_url: string }>("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify({
      email: order.customer.email,
      amount: order.total * 100,
      currency: order.currency,
      reference: order.reference,
      callback_url: `${origin}/cart/confirmation`,
      metadata: {
        orderId: order.reference,
        // "Cancel payment" on Paystack's page brings them back to the cart
        cancel_action: `${origin}/cart`,
        custom_fields: [{ display_name: "Aké shop order", variable_name: "ake_order", value: order.reference }],
      },
    }),
  });
  const url = new URL(data.authorization_url);
  if (url.protocol !== "https:" || !url.hostname.endsWith("paystack.com")) throw new Error("Unexpected Paystack payment URL.");
  return url.toString();
}

/** How a payment went, straight from Paystack. */
export async function verify(reference: string): Promise<PaystackTxn> {
  const data = await call<PaystackTxn>(`/transaction/verify/${encodeURIComponent(reference)}`);
  return { reference: data.reference, status: data.status, amount: data.amount, currency: data.currency, channel: data.channel ?? null, paid_at: data.paid_at ?? null, fees: data.fees ?? null };
}

/** True when the x-paystack-signature header matches the raw body. */
export function checkSignature(rawBody: string, header: string | null): boolean {
  if (!header || !/^[a-f0-9]{128}$/i.test(header)) return false;
  const expected = createHmac("sha512", paystackSecret()).update(rawBody).digest();
  const given = Buffer.from(header, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
