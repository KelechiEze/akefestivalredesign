/* Customers: everyone who has ordered, with their orders, what they've spent and when they last ordered. */
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { customersFrom, listOrders } from "@/server/admin/data";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { Avatar } from "../../_components/avatar";
import { LinkRow } from "../../_components/link-row";
import { IconDownload } from "../../_components/icons";
import { money, when } from "../../_components/format";

type SP = Promise<Record<string, string | string[] | undefined>>;

async function Customers({ searchParams }: { searchParams: SP }) {
  await requireAccess("orders");
  const base = adminBase();
  const sp = await searchParams;
  const q = (typeof sp.q === "string" ? sp.q : "").trim().toLowerCase().slice(0, 100);
  const all = customersFrom(await listOrders());
  const shown = all.filter((c) => !q || [c.name, c.email, c.phone].some((v) => v?.toLowerCase().includes(q)));
  const buyers = all.filter((c) => c.paidOrders > 0);

  return (
    <>
      <PageHead title="Customers" sub={`${all.length} people ordered · ${buyers.length} paid`}>
        <a className="ad-btn ghost sm" href={`${base}/export?type=customers`}>
          <IconDownload width={16} height={16} /> Download as Excel
        </a>
      </PageHead>
      <div className="ad-minis ad-rv">
        <div className="ad-mini">
          <div className="ad-mini-num">{buyers.length}</div>
          <div className="ad-mini-label">Paying customers</div>
        </div>
        <div className="ad-mini">
          <div className="ad-mini-num">{buyers.filter((c) => c.paidOrders > 1).length}</div>
          <div className="ad-mini-label">Came back for more</div>
        </div>
        <div className="ad-mini">
          <div className="ad-mini-num">{money(buyers.reduce((n, c) => n + c.spent, 0))}</div>
          <div className="ad-mini-label">Spent in total</div>
        </div>
        <div className="ad-mini">
          <div className="ad-mini-num">{all.length - buyers.length}</div>
          <div className="ad-mini-label">Started but never paid</div>
        </div>
      </div>
      <div className="ad-bar ad-rv">
        <form action={`${base}/customers`}>
          <input className="ad-search" type="search" name="q" placeholder="Search name, email or phone" maxLength={100} />
        </form>
      </div>
      {q && (
        <p className="ad-searched ad-rv">
          Results for &ldquo;{q}&rdquo; · <Link href={`${base}/customers`}>Clear search</Link>
        </p>
      )}
      <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
        {shown.length ? (
          <div className="ad-tablewrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th className="num">Orders</th>
                  <th className="num">Paid</th>
                  <th className="num">Spent</th>
                  <th>Last order</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((c, i) => (
                  <LinkRow key={c.email} href={`${base}/orders/${c.lastReference}`} i={i}>
                    <td>
                      <Link href={`${base}/orders?q=${encodeURIComponent(c.email)}`} className="ad-rowlink">
                        <Avatar name={c.name} seed={c.email} small />
                        <span>
                          {c.name}
                          <br />
                          <span className="muted" style={{ fontWeight: 400, fontSize: 13 }}>
                            {c.email}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="muted nowrap">{c.phone}</td>
                    <td className="num">{c.orders}</td>
                    <td className="num">{c.paidOrders}</td>
                    <td className="num">{money(c.spent)}</td>
                    <td className="muted nowrap">{when(c.lastAt)}</td>
                  </LinkRow>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-empty">
            <b>No customers yet</b>People appear here once they start an order.
          </div>
        )}
      </section>
    </>
  );
}

export default function CustomersPage({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Customers searchParams={searchParams} />
    </Suspense>
  );
}
