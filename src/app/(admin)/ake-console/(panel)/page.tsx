/*
  Overview: the reference video's dashboard with Aké's numbers.
    cards   orders waiting to be packed · paid sales (sparkline, counting
            up as the pill glides) · new form entries
    panels  form entries (people / chart) · orders (list / chart)
    below   payments by state, latest activity, site health
*/
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase, paystackTestMode } from "@/server/env";
import { dailySeries, FORM_LABELS, listAudit, listOrders, listSubmissions, listSystemEvents, PAID_STATUSES, paymentState, submissionName, requestTime } from "@/server/admin/data";
import { buildActivity } from "@/server/admin/activity";
import { STATUS_LABEL, type Status } from "@/lib/admin/order-flow";
import { PageHead } from "../_components/page-head";
import { PageSkeleton } from "../_components/skeleton";
import { SparkCard, StatCard } from "../_components/stat-card";
import { TabbedPanel, type PanelPeriod } from "../_components/tabbed-panel";
import { IconBag, IconChat, IconInbox, IconNaira, IconPulse, IconUsers } from "../_components/icons";
import { PaymentBadge } from "../_components/badge";
import { ago, money, PAYMENT_LABEL } from "../_components/format";

const DAY = 86_400_000;
const PERIODS = [
  { key: "7", label: "Last week", days: 7 },
  { key: "30", label: "Last month", days: 30 },
  { key: "90", label: "Last 3 months", days: 90 },
];

async function Overview() {
  await requireAccess("overview");
  const base = adminBase();
  const [orders, entries, events, audit] = await Promise.all([listOrders(), listSubmissions(), listSystemEvents(300), listAudit(100)]);
  const now = requestTime();

  const paid = orders.filter((o) => PAID_STATUSES.includes(o.status));
  const paidAt = (o: (typeof orders)[number]) => (o.payment?.paidAt ? Date.parse(o.payment.paidAt) || o.createdAt : o.createdAt);
  const toPack = orders.filter((o) => o.status === "paid" || o.status === "packed").length;
  const newEntries = entries.filter((e) => e.status === "new").length;

  const sales = PERIODS.map((p) => ({
    key: p.key,
    label: p.label,
    points: dailySeries(paid, paidAt, p.days, (o) => o.total, now),
    caption: `Paid sales,\n${p.label.toLowerCase()}`,
  }));

  const entryPeriods: PanelPeriod[] = PERIODS.map((p) => {
    const inPeriod = entries.filter((e) => now - e.createdAt < p.days * DAY);
    return {
      key: p.key,
      label: p.label,
      count: inPeriod.length,
      people: inPeriod.slice(0, 40).map((e) => ({
        id: e.id,
        name: submissionName(e),
        sub: `${FORM_LABELS[e.form] ?? e.form} · ${ago(e.createdAt, now)}`,
        href: `${base}/entries/${e.id}`,
        live: e.status === "new",
      })),
      points: dailySeries(entries, (e) => e.createdAt, p.days, () => 1, now),
    };
  });

  const orderPeriods: PanelPeriod[] = PERIODS.map((p) => {
    const inPeriod = orders.filter((o) => now - o.createdAt < p.days * DAY);
    return {
      key: p.key,
      label: p.label,
      count: inPeriod.length,
      people: inPeriod.slice(0, 40).map((o) => ({
        id: o.reference,
        name: o.customer?.name || o.reference,
        sub: `${money(o.total, o.currency)} · ${STATUS_LABEL[o.status as Status] ?? o.status}`,
        href: `${base}/orders/${o.reference}`,
        live: o.status === "paid",
      })),
      points: dailySeries(orders, (o) => o.createdAt, p.days, () => 1, now),
    };
  });

  const payCounts = { successful: 0, pending: 0, failed: 0, abandoned: 0, refunded: 0 } as Record<string, number>;
  for (const o of orders) payCounts[paymentState(o.status)]++;

  const activity = buildActivity({ orders, entries, events, audit }, base).slice(0, 9);
  const day = events.filter((e) => now - e.at < DAY);
  const spam = day.filter((e) => e.kind.startsWith("spam.")).length;
  const failures = day.filter((e) => e.level === "error").length;
  const lastCron = events.find((e) => e.kind === "cron.orders");

  return (
    <>
      <PageHead title="Dashboard" sub={paystackTestMode() ? "Paystack is in test mode: payments here are test payments" : undefined} />

      <div className="ad-stats">
        <StatCard tone="solid" icon={<IconBag />} value={toPack} label={"Orders waiting\nto be packed"} href={`${base}/orders?status=to-pack`} i={0} />
        <SparkCard icon={<IconNaira />} periods={sales} i={1} />
        <StatCard tone="warm" icon={<IconInbox />} value={newEntries} label={"New form entries\nto read"} href={`${base}/entries?status=new`} i={2} />
      </div>

      <div className="ad-grid2">
        <TabbedPanel icon={<IconUsers />} title="Form entries" periods={entryPeriods} listLabel="People" empty="No form entries in this period." i={3} />
        <TabbedPanel icon={<IconBag />} title="Orders" periods={orderPeriods} listLabel="Orders" defaultTab="chart" empty="No orders in this period." i={4} />
      </div>

      <section className="ad-panel ad-rv" style={{ "--i": 5 } as React.CSSProperties}>
        <div className="ad-ph">
          <span className="ad-ph-ic blue">
            <IconChat />
          </span>
          <span className="ad-ph-title">Payments, all time</span>
          <span className="ad-ph-end">
            <Link className="ad-btn ghost sm" href={`${base}/payments`}>
              See all payments
            </Link>
          </span>
        </div>
        <div className="ad-minis" style={{ marginBottom: 0 }}>
          {Object.entries(payCounts).map(([k, v]) => (
            <Link key={k} href={`${base}/payments?state=${k}`} className="ad-mini">
              <PaymentBadge state={k} />
              <div className="ad-mini-num">{v}</div>
              <div className="ad-mini-label">{PAYMENT_LABEL[k]}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="ad-grid2" style={{ marginTop: 22 }}>
        <section className="ad-panel ad-rv" style={{ "--i": 6 } as React.CSSProperties}>
          <div className="ad-ph">
            <span className="ad-ph-ic orange">
              <IconPulse />
            </span>
            <span className="ad-ph-title">Latest activity</span>
            <span className="ad-ph-end">
              <Link className="ad-btn ghost sm" href={`${base}/activity`}>
                Everything
              </Link>
            </span>
          </div>
          {activity.length ? (
            <ul className="ad-timeline">
              {activity.map((a) => (
                <li key={a.id} className={a.level}>
                  {a.href ? <Link href={a.href}>{a.title}</Link> : a.title}
                  <small>
                    {ago(a.at, now)} · {a.sub}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ad-empty">Nothing has happened yet.</div>
          )}
        </section>
        <section className="ad-panel ad-rv" style={{ "--i": 7 } as React.CSSProperties}>
          <div className="ad-ph">
            <span className="ad-ph-ic">
              <IconPulse />
            </span>
            <span className="ad-ph-title">Last 24 hours</span>
            <span className="ad-ph-end">
              <Link className="ad-btn ghost sm" href={`${base}/system`}>
                System
              </Link>
            </span>
          </div>
          <div className="ad-minis" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", marginBottom: 14 }}>
            <div className="ad-mini">
              <div className="ad-mini-num">{orders.filter((o) => now - o.createdAt < DAY).length}</div>
              <div className="ad-mini-label">Orders started</div>
            </div>
            <div className="ad-mini">
              <div className="ad-mini-num">{entries.filter((e) => now - e.createdAt < DAY).length}</div>
              <div className="ad-mini-label">Form entries</div>
            </div>
            <div className="ad-mini">
              <div className="ad-mini-num">{spam}</div>
              <div className="ad-mini-label">Spam attempts blocked</div>
            </div>
            <div className="ad-mini">
              <div className="ad-mini-num" style={failures ? { color: "var(--ad-red)" } : undefined}>
                {failures}
              </div>
              <div className="ad-mini-label">Problems (failed emails, webhooks)</div>
            </div>
          </div>
          <p className="ad-ph-sub">{lastCron ? `Unpaid-orders check last ran ${ago(lastCron.at, now)}.` : "The daily unpaid-orders check hasn't reported yet."}</p>
        </section>
      </div>
    </>
  );
}

export default function OverviewPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Overview />
    </Suspense>
  );
}
