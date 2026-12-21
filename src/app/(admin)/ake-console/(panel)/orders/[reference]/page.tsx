/* One order: items, customer, address, payment, history, and the buttons that move it along. */
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { getAdminOrder, paymentState } from "@/server/admin/data";
import { received } from "@/server/orders";
import { checkWithPaystack, saveOrderNote, setOrderStatus } from "@/server/actions/admin";
import { EMAILS_CUSTOMER, nextStatuses, STATUS_LABEL, type Status } from "@/lib/admin/order-flow";
import { formatAddress } from "@/lib/shop/address";
import { PageHead } from "../../../_components/page-head";
import { TableSkeleton } from "../../../_components/skeleton";
import { OrderBadge, PaymentBadge } from "../../../_components/badge";
import { ActionForm, Submit } from "../../../_components/action-form";
import { IconArrowLeft, IconRefresh } from "../../../_components/icons";
import { money, when } from "../../../_components/format";

async function OrderDetail({ params }: { params: Promise<{ reference: string }> }) {
  await requireAccess("orders");
  const base = adminBase();
  const { reference } = await params;
  const o = await getAdminOrder(decodeURIComponent(reference).toUpperCase());
  if (!o) notFound();
  const collecting = !o.address;
  const next = nextStatuses(o.status as Status, collecting);
  const pay = paymentState(o.status as Status);

  return (
    <>
      <Link href={`${base}/orders`} className="ad-back">
        <IconArrowLeft width={16} height={16} /> All orders
      </Link>
      <PageHead title={o.reference} sub={`${o.customer.name} · placed ${when(o.createdAt)}`}>
        <OrderBadge status={o.status} />
      </PageHead>

      {o.note && <p className={`ad-note${/oversold|didn't match/i.test(o.note) ? " red" : ""} ad-rv`} style={{ marginBottom: 22 }}>{o.note}</p>}

      <div className="ad-detail">
        <div>
          <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
            <h2 className="ad-h2">Items</h2>
            <table className="ad-lines">
              <tbody>
                {o.lines.map((l, i) => (
                  <tr key={i}>
                    <td>
                      {l.qty} × {l.name}
                      {(l.colour || l.size) && <span style={{ color: "var(--ad-muted)" }}> · {[l.colour, l.size && `size ${l.size}`].filter(Boolean).join(", ")}</span>}
                    </td>
                    <td style={{ textAlign: "right" }}>{money(l.qty * l.unitPrice, o.currency)}</td>
                  </tr>
                ))}
                <tr>
                  <td style={{ color: "var(--ad-muted)" }}>Subtotal</td>
                  <td style={{ textAlign: "right" }}>{money(o.subtotal, o.currency)}</td>
                </tr>
                <tr>
                  <td style={{ color: "var(--ad-muted)" }}>{o.delivery.label}</td>
                  <td style={{ textAlign: "right" }}>{o.delivery.price ? money(o.delivery.price, o.currency) : "Free"}</td>
                </tr>
                <tr className="total">
                  <td>Total</td>
                  <td style={{ textAlign: "right" }}>{money(o.total, o.currency)}</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
            <h2 className="ad-h2">Customer</h2>
            <dl className="ad-dl">
              <dt>Name</dt>
              <dd>{o.customer.name}</dd>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${o.customer.email}?subject=${encodeURIComponent(`Your Aké order ${o.reference}`)}`} style={{ color: "var(--ad-blue-mid)" }}>
                  {o.customer.email}
                </a>
              </dd>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${o.customer.phone}`}>{o.customer.phone}</a>
              </dd>
              <dt>{collecting ? "Collection" : "Address"}</dt>
              <dd>{o.address ? formatAddress(o.address) : o.delivery.label}</dd>
              <dt>Shop</dt>
              <dd>{o.store === "london" ? "Shop Aké London" : "Shop Aké Lagos"}</dd>
            </dl>
          </section>

          <section className="ad-panel ad-rv" style={{ "--i": 3 } as React.CSSProperties}>
            <h2 className="ad-h2">Payment</h2>
            <dl className="ad-dl">
              <dt>State</dt>
              <dd>
                <PaymentBadge state={pay} />
              </dd>
              <dt>Provider</dt>
              <dd>Paystack</dd>
              <dt>Reference</dt>
              <dd className="ad-mono">{o.payment?.reference ?? o.reference}</dd>
              <dt>Channel</dt>
              <dd>{o.payment?.channel ?? "—"}</dd>
              <dt>Paid</dt>
              <dd>{o.payment?.paidAt ? when(Date.parse(o.payment.paidAt)) : "Not paid"}</dd>
              <dt>Customer paid</dt>
              <dd>{o.payment ? money(o.payment.amount, o.currency) : "—"}</dd>
              {o.payment ? (
                <>
                  <dt>Paystack fee</dt>
                  <dd>{typeof o.payment.fee === "number" ? money(o.payment.fee, o.currency) : <span className="muted">Not recorded yet. Press &ldquo;Check with Paystack&rdquo;</span>}</dd>
                  <dt>Received</dt>
                  <dd>{received(o.payment) !== null ? <b>{money(received(o.payment)!, o.currency)}</b> : "—"}</dd>
                </>
              ) : null}
              <dt>Reminder</dt>
              <dd>{o.reminderSent ? "“Finish your order” email sent" : "None sent"}</dd>
            </dl>
            <div style={{ marginTop: 16 }}>
              <ActionForm action={checkWithPaystack}>
                <input type="hidden" name="reference" value={o.reference} />
                <Submit className="ad-btn ghost sm" busy="Asking Paystack…">
                  <IconRefresh width={15} height={15} /> Check with Paystack
                </Submit>
              </ActionForm>
            </div>
          </section>
        </div>

        <div>
          <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
            <h2 className="ad-h2">Move this order on</h2>
            {next.length ? (
              <ActionForm action={setOrderStatus} confirm="Change this order's status? Shipped, Ready to collect and Refunded email the customer.">
                <input type="hidden" name="reference" value={o.reference} />
                <label className="ad-field">
                      <span>Note (optional, included in the customer&rsquo;s email)</span>
                      <textarea className="ad-textarea" name="note" maxLength={1000} placeholder="e.g. Courier: GIG, tracking 12345" />
                    </label>
                    <div className="ad-btns">
                      {next.map((s) => (
                        <Submit key={s} className={`ad-btn sm${s === "refunded" ? " red" : ""}`} name="status" value={s} busy="Saving…">
                          {STATUS_LABEL[s]}
                          {EMAILS_CUSTOMER.includes(s) ? " ✉" : ""}
                        </Submit>
                      ))}
                    </div>
                    <p className="ad-ph-sub" style={{ marginTop: 10 }}>
                      ✉ emails the customer. Refund the money in the Paystack dashboard first, then mark it Refunded here.
                    </p>
              </ActionForm>
            ) : (
              <p className="ad-ph-sub">
                {o.status === "pending"
                  ? "Waiting for payment. It moves by itself when Paystack confirms, or is closed after 24 hours."
                  : o.status === "refunded"
                    ? "Refunded: nothing more to do."
                    : "Nothing to do: this order wasn't paid."}
              </p>
            )}
          </section>

          <section className="ad-panel ad-rv" style={{ "--i": 3 } as React.CSSProperties}>
            <h2 className="ad-h2">Staff note</h2>
            <ActionForm action={saveOrderNote}>
              <input type="hidden" name="reference" value={o.reference} />
              {o.note && <p className="ad-ph-sub" style={{ marginBottom: 10, whiteSpace: "pre-wrap" }}>Current note: {o.note}</p>}
              <textarea className="ad-textarea" name="note" maxLength={1000} placeholder={o.note ? "Write a new note to replace it" : "Only the team sees this"} />
              <div style={{ marginTop: 10 }}>
                <Submit className="ad-btn ghost sm" busy="Saving…">
                  Save note
                </Submit>
              </div>
            </ActionForm>
          </section>

          <section className="ad-panel ad-rv" style={{ "--i": 4 } as React.CSSProperties}>
            <h2 className="ad-h2">History</h2>
            <ul className="ad-timeline">
              {[...o.statusHistory].reverse().map((h, i) => (
                <li key={i} className={h.status === "failed" ? "warn" : ""}>
                  {STATUS_LABEL[h.status as Status] ?? h.status}
                  <small>
                    {when(h.at)} · {h.by === "system" ? "automatic" : h.by}
                    {h.note ? ` · ${h.note}` : ""}
                  </small>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}

export default function OrderPage({ params }: { params: Promise<{ reference: string }> }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <OrderDetail params={params} />
    </Suspense>
  );
}
