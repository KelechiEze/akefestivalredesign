/* Orders: every shop order, filterable by status and shop, searchable; click a row for the detail. */
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { listOrders } from "@/server/admin/data";
import { STATUS_LABEL, type Status } from "@/lib/admin/order-flow";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { OrderBadge } from "../../_components/badge";
import { Avatar } from "../../_components/avatar";
import { LinkRow } from "../../_components/link-row";
import { IconDownload } from "../../_components/icons";
import { money, when } from "../../_components/format";

const FILTERS: { key: string; label: string; match: (s: Status) => boolean }[] = [
  { key: "all", label: "All", match: () => true },
  { key: "to-pack", label: "To pack", match: (s) => s === "paid" || s === "packed" },
  ...(Object.keys(STATUS_LABEL) as Status[]).map((s) => ({ key: s, label: STATUS_LABEL[s], match: (x: Status) => x === s })),
];

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

async function Orders({ searchParams }: { searchParams: SP }) {
  await requireAccess("orders");
  const base = adminBase();
  const sp = await searchParams;
  const status = one(sp.status) || "all";
  const q = one(sp.q).trim().toLowerCase().slice(0, 100);
  const orders = await listOrders();
  const filter = FILTERS.find((f) => f.key === status) ?? FILTERS[0];
  const shown = orders.filter(
    (o) => filter.match(o.status as Status) && (!q || [o.reference, o.customer?.name, o.customer?.email, o.customer?.phone].some((v) => v?.toLowerCase().includes(q))),
  );
  const href = (s: string) => `${base}/orders?${new URLSearchParams({ ...(s !== "all" ? { status: s } : {}), ...(q ? { q } : {}) })}`;

  return (
    <>
      <PageHead title="Orders" sub={`${orders.length} order${orders.length === 1 ? "" : "s"} in total`}>
        <a className="ad-btn ghost sm" href={`${base}/export?type=orders${status !== "all" ? `&status=${status}` : ""}`}>
          <IconDownload width={16} height={16} /> Download as Excel
        </a>
      </PageHead>
      <div className="ad-bar ad-rv">
        {FILTERS.map((f) => {
          const n = orders.filter((o) => f.match(o.status as Status)).length;
          if (!n && f.key !== "all" && f.key !== status) return null;
          return (
            <Link key={f.key} href={href(f.key)} className={`ad-chip${f.key === filter.key ? " on" : ""}`}>
              {f.label} <em>{n}</em>
            </Link>
          );
        })}
        <form action={`${base}/orders`} style={{ marginLeft: "auto" }}>
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <input className="ad-search" type="search" name="q" placeholder="Search name, email, phone or AKE-…" maxLength={100} />
        </form>
      </div>
      {q && (
        <p className="ad-searched ad-rv">
          Results for &ldquo;{q}&rdquo; · <Link href={`${base}/orders${status !== "all" ? `?status=${status}` : ""}`}>Clear search</Link>
        </p>
      )}
      <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
        {shown.length ? (
          <div className="ad-tablewrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Order</th>
                  <th>Items</th>
                  <th>Delivery</th>
                  <th className="num">Total</th>
                  <th>Status</th>
                  <th>Placed</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((o, i) => (
                  <LinkRow key={o.reference} href={`${base}/orders/${o.reference}`} i={i}>
                    <td>
                      <Link href={`${base}/orders/${o.reference}`} className="ad-rowlink">
                        <Avatar name={o.customer?.name || "?"} seed={o.customer?.email} small live={o.status === "paid"} />
                        <span>
                          {o.customer?.name}
                          <br />
                          <span className="muted" style={{ fontWeight: 400, fontSize: 13 }}>
                            {o.customer?.email}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="ad-mono nowrap">{o.reference}</td>
                    <td className="muted">{o.lines.reduce((n, l) => n + l.qty, 0)}</td>
                    <td className="muted nowrap">{o.delivery?.label}</td>
                    <td className="num">{money(o.total, o.currency)}</td>
                    <td>
                      <OrderBadge status={o.status} />
                    </td>
                    <td className="muted nowrap">{when(o.createdAt)}</td>
                  </LinkRow>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-empty">
            <b>No orders here</b>
            {q ? "Nothing matches that search." : "Orders appear the moment someone starts paying."}
          </div>
        )}
      </section>
    </>
  );
}

export default function OrdersPage({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Orders searchParams={searchParams} />
    </Suspense>
  );
}
