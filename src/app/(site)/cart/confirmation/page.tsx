/*
  /cart/confirmation: where Paystack sends people back after paying
  (?reference=AKE-…). Asks Paystack how the payment went and shows paid,
  declined or not finished. The webhook is the main way an order becomes
  paid; this page uses the same markPaid(), so if it gets there first the
  payment is still processed only once. A paid order empties the cart; a
  declined one sends the "didn't go through" email (once).
*/
import type { Metadata } from "next";
import { Suspense } from "react";
import { after } from "next/server";
import Link from "@/components/shared/site-link";
import { routes } from "@/lib/site";
import { naira } from "@/lib/shop/catalog";
import { closePendingOrder, getOrder, markPaid, type Order } from "@/server/orders";
import { verify } from "@/server/paystack";
import { sendCustomerOrderEmail, sendOrderEmails } from "@/server/order-emails";
import { ClearCart } from "./clear-cart";

export const metadata: Metadata = { title: "Your order", robots: { index: false, follow: false } };

type Shown = { kind: "paid"; order: Order } | { kind: "failed"; order: Order } | { kind: "waiting"; order: Order } | { kind: "missing" };

const PAID = new Set(["paid", "packed", "shipped", "ready_for_collection", "completed"]);

async function lookUp(reference: string): Promise<Shown> {
  const order = await getOrder(reference);
  if (!order) return { kind: "missing" };
  if (PAID.has(order.status)) return { kind: "paid", order };

  let txn;
  try {
    txn = await verify(reference);
  } catch (err) {
    console.error(`[confirmation] verify failed for ${reference}`, err);
    return { kind: "waiting", order };
  }
  if (txn.status === "success") {
    const outcome = await markPaid(txn);
    if (outcome.result === "paid") {
      after(() => sendOrderEmails(outcome.order, outcome.oversold));
      return { kind: "paid", order: outcome.order };
    }
    if (outcome.result === "already") return { kind: "paid", order: outcome.order };
    return { kind: "waiting", order };
  }
  if (txn.status === "failed") {
    // only the first visit closes it, so the "didn't go through" email goes once
    if (await closePendingOrder(reference, "failed")) after(() => sendCustomerOrderEmail("failed", order));
    return { kind: "failed", order };
  }
  return { kind: "waiting", order };
}

async function Result({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const raw = sp.reference ?? sp.trxref;
  const reference = typeof raw === "string" ? raw.trim().toUpperCase() : "";
  const shown = reference ? await lookUp(reference) : ({ kind: "missing" } as const);

  if (shown.kind === "paid") {
    const o = shown.order;
    return (
      <div className="sh-empty big" role="status">
        <ClearCart />
        <h1>Thank you, {o.customer.name.split(/\s+/)[0]}. Your order is paid.</h1>
        <p>
          Order <b>{o.reference}</b> · {naira(o.total)}. We&rsquo;ve emailed your receipt to <b>{o.customer.email}</b>.{" "}
          {o.address ? "We'll email you again when it's on its way." : "We'll email you when it's ready to collect at Aké Lagos."}
        </p>
        <div className="sh-empty-btns">
          <Link className="sh-btn" href={routes.shop}>
            Back to the shop
          </Link>
        </div>
      </div>
    );
  }
  if (shown.kind === "failed") {
    return (
      <div className="sh-empty big" role="alert">
        <h1>Your payment didn&rsquo;t go through</h1>
        <p>
          Order <b>{shown.order.reference}</b> wasn&rsquo;t paid, and no money was taken. Your cart is still saved, so you can try again with another card or
          another way to pay.
        </p>
        <div className="sh-empty-btns">
          <Link className="sh-btn" href="/cart">
            Try again
          </Link>
        </div>
      </div>
    );
  }
  if (shown.kind === "waiting") {
    return (
      <div className="sh-empty big" role="status">
        <h1>Your payment isn&rsquo;t finished yet</h1>
        <p>
          We haven&rsquo;t had confirmation from Paystack for order <b>{shown.order.reference}</b>. If you paid, it can take a minute: refresh this page, and
          watch for the receipt at <b>{shown.order.customer.email}</b>. If you left the payment page, your cart is still saved.
        </p>
        <div className="sh-empty-btns">
          <Link className="sh-btn" href="/cart">
            Back to your cart
          </Link>
          <a className="sh-btn ghost" href="mailto:office@akefestival.org">
            Email us
          </a>
        </div>
      </div>
    );
  }
  return (
    <div className="sh-empty big">
      <h1>We couldn&rsquo;t find that order</h1>
      <p>If you&rsquo;ve just paid, check your email for the receipt, or write to office@akefestival.org with your order number.</p>
      <div className="sh-empty-btns">
        <Link className="sh-btn" href={routes.shop}>
          Back to the shop
        </Link>
      </div>
    </div>
  );
}

export default function Page({ searchParams }: PageProps<"/cart/confirmation">) {
  return (
    <div className="sh-page">
      <div className="sh-wrap">
        <Suspense
          fallback={
            <div className="sh-empty big" role="status">
              <h1>Checking your payment…</h1>
              <p>This takes a second.</p>
            </div>
          }
        >
          <Result searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
