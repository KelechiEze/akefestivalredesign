/*
  Payments: every payment attempt on the shop, by state (successful,
  pending, failed, abandoned, refunded), plus the Paystack webhook log.
  Only Aké orders (AKE-… references) appear: the Paystack account is shared
  with Book Buzz Foundation, and its other payments are never read here.
*/
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase, paystackTestMode } from "@/server/env";
import { listOrders, listPaymentEvents, listSystemEvents, paymentState } from "@/server/admin/data";
import type { Status } from "@/lib/admin/order-flow";
import { received } from "@/server/orders";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { LevelBadge, PaymentBadge } from "../../_components/badge";
import { LinkRow } from "../../_components/link-row";
import { IconDownload } from "../../_components/icons";
import { money, PAYMENT_LABEL, when } from "../../_components/format";

type SP = Promise<Record<string, string | string[] | undefined>>;
const STATES = ["successful", "pending", "failed", "abandoned", "refunded"] as const;

async function Payments({ searchParams }: { searchParams: SP }) {
  await requireAccess("orders");
  const base = adminBase();
  const sp = await searchParams;
  const state = typeof sp.state === "string" && (STATES as readonly string[]).includes(sp.state) ? sp.state : "all";
  const [orders, events, siteEvents] = await Promise.all([listOrders(), listPaymentEvents(), listSystemEvents(500)]);
  const rows = orders.map((o) => ({ o, s: paymentState(o.status as Status) }));
  const shown = rows.filter((r) => state === "all" || r.s === state);
  const sum = (s: string) => rows.filter((r) => r.s === s).reduce((n, r) => n + r.o.total, 0);
  // successful payments: what customers paid, what Paystack kept, what reaches the bank
  const paid = rows.filter((r) => r.s === "successful" && r.o.payment).map((r) => r.o.payment!);
  const paidTotal = paid.reduce((n, p) => n + p.amount, 0);
  const feeTotal = paid.reduce((n, p) => n + (typeof p.fee === "number" ? p.fee : 0), 0);
  const feesMissing = paid.filter((p) => typeof p.fee !== "number").length;
  const webhookLog = siteEvents.filter((e) => e.kind.startsWith("webhook.") || e.kind.startsWith("checkout."));

  return (
    <>
      <PageHead title="Payments" sub={paystackTestMode() ? "Paystack test mode: no real money is moving" : "Paystack live"}>
        <a className="ad-btn ghost sm" href={`${base}/export?type=payments${state !== "all" ? `&state=${state}` : ""}`}>
          <IconDownload width={16} height={16} /> Download as Excel
        </a>
      </PageHead>

      <div className="ad-minis ad-rv">
        <Link href={`${base}/payments`} className={`ad-mini${state === "all" ? " on" : ""}`}>
          <div className="ad-mini-num">{rows.length}</div>
          <div className="ad-mini-label">All attempts</div>
        </Link>
        {STATES.map((s) => (
          <Link key={s} href={`${base}/payments?state=${s}`} className={`ad-mini${state === s ? " on" : ""}`}>
            <PaymentBadge state={s} />
            <div className="ad-mini-num">{rows.filter((r) => r.s === s).length}</div>
            <div className="ad-mini-label">{s === "successful" || s === "refunded" ? money(sum(s)) : PAYMENT_LABEL[s]}</div>
          </Link>
        ))}
      </div>

      {paid.length ? (
        <p className="ad-ph-sub ad-rv" style={{ margin: "14px 0 0" }}>
          Successful payments: <b>{money(paidTotal)}</b> paid by customers · <b>{money(feeTotal)}</b> Paystack fees · <b>{money(paidTotal - feeTotal)}</b> received
          {feesMissing ? ` (fee not recorded for ${feesMissing} older order${feesMissing === 1 ? "" : "s"}: open it and press “Check with Paystack”)` : ""}.
        </p>
      ) : null}

      <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
        <h2 className="ad-h2">{state === "all" ? "Every payment attempt" : PAYMENT_LABEL[state]}</h2>
        {shown.length ? (
          <div className="ad-tablewrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Customer</th>
                  <th className="num">Amount</th>
                  <th className="num">Paystack fee</th>
                  <th className="num">Received</th>
                  <th>State</th>
                  <th>Channel</th>
                  <th>Started</th>
                  <th>Paid</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(({ o, s }, i) => (
                  <LinkRow key={o.reference} href={`${base}/orders/${o.reference}`} i={i}>
                    <td className="ad-mono nowrap">
                      <Link href={`${base}/orders/${o.reference}`}>{o.reference}</Link>
                    </td>
                    <td>
                      {o.customer?.name}
                      <br />
                      <span className="muted" style={{ fontSize: 13 }}>
                        {o.customer?.email}
                      </span>
                    </td>
                    <td className="num">{money(o.total, o.currency)}</td>
                    <td className="num muted">{typeof o.payment?.fee === "number" ? money(o.payment.fee, o.currency) : "—"}</td>
                    <td className="num">{received(o.payment) !== null ? money(received(o.payment)!, o.currency) : "—"}</td>
                    <td>
                      <PaymentBadge state={s} />
                    </td>
                    <td className="muted">{o.payment?.channel ?? "—"}</td>
                    <td className="muted nowrap">{when(o.createdAt)}</td>
                    <td className="muted nowrap">{o.payment?.paidAt ? when(Date.parse(o.payment.paidAt)) : "—"}</td>
                  </LinkRow>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-empty">
            <b>Nothing here</b>No payments in this state.
          </div>
        )}
        <p className="ad-ph-sub" style={{ marginTop: 14 }}>
          Pending = sent to Paystack, not paid yet (a reminder goes at 2 hours). Abandoned = still unpaid after 24 hours, closed automatically. Open an order and press
          &ldquo;Check with Paystack&rdquo; to ask Paystack directly. Paystack fee = what Paystack keeps from each payment; Received = what Paystack pays out to
          Book Buzz Foundation&rsquo;s bank account.
        </p>
      </section>

      <div className="ad-grid2" style={{ marginTop: 22 }}>
        <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
          <h2 className="ad-h2">Paystack confirmations received</h2>
          {events.length ? (
            <ul className="ad-timeline">
              {events.slice(0, 40).map((e) => (
                <li key={e.id} className={e.outcome === "mismatch" ? "error" : ""}>
                  <Link href={`${base}/orders/${e.reference}`}>{e.reference}</Link> · {e.event} · {e.outcome}
                  <small>{when(e.receivedAt)}</small>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ad-empty">No webhook confirmations yet.</div>
          )}
        </section>
        <section className="ad-panel ad-rv" style={{ "--i": 3 } as React.CSSProperties}>
          <h2 className="ad-h2">Checkout and webhook log</h2>
          {webhookLog.length ? (
            <ul className="ad-timeline">
              {webhookLog.slice(0, 40).map((e) => (
                <li key={e.id} className={e.level}>
                  {e.summary} <LevelBadge level={e.level}>{e.kind}</LevelBadge>
                  <small>{when(e.at)}</small>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ad-empty">Nothing logged yet.</div>
          )}
        </section>
      </div>
    </>
  );
}

export default function PaymentsPage({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Payments searchParams={searchParams} />
    </Suspense>
  );
}
