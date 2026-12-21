/* Activity: one timeline of everything (orders, form entries, site events, admin actions), newest first. */
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { listAudit, listOrders, listSubmissions, listSystemEvents, requestTime } from "@/server/admin/data";
import { buildActivity, type ActivityKind } from "@/server/admin/activity";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { Tone } from "../../_components/badge";
import { ago, when } from "../../_components/format";

type SP = Promise<Record<string, string | string[] | undefined>>;
const KINDS: { key: "all" | "problems" | ActivityKind; label: string }[] = [
  { key: "all", label: "Everything" },
  { key: "problems", label: "Problems" },
  { key: "order", label: "Orders & payments" },
  { key: "entry", label: "Form entries" },
  { key: "site", label: "Site events" },
  { key: "admin", label: "Admin actions" },
];
const KIND_TONE: Record<ActivityKind, string> = { order: "green", entry: "blue", site: "amber", admin: "purple" };
const KIND_LABEL: Record<ActivityKind, string> = { order: "Order", entry: "Entry", site: "Site", admin: "Admin" };

async function Activity({ searchParams }: { searchParams: SP }) {
  await requireAccess("watch");
  const base = adminBase();
  const sp = await searchParams;
  const show = KINDS.find((k) => k.key === sp.show)?.key ?? "all";
  const [orders, entries, events, audit] = await Promise.all([listOrders(), listSubmissions(), listSystemEvents(500), listAudit(300)]);
  const all = buildActivity({ orders, entries, events, audit }, base);
  const shown = all.filter((a) => (show === "all" ? true : show === "problems" ? a.level !== "info" : a.kind === show)).slice(0, 400);
  const now = requestTime();

  return (
    <>
      <PageHead title="Activity" sub="Everything that happened, newest first" />
      <div className="ad-bar ad-rv">
        {KINDS.map((k) => (
          <Link key={k.key} href={`${base}/activity${k.key === "all" ? "" : `?show=${k.key}`}`} className={`ad-chip${show === k.key ? " on" : ""}`}>
            {k.label}
            <em>{k.key === "all" ? all.length : k.key === "problems" ? all.filter((a) => a.level !== "info").length : all.filter((a) => a.kind === k.key).length}</em>
          </Link>
        ))}
      </div>
      <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
        {shown.length ? (
          <ul className="ad-timeline">
            {shown.map((a) => (
              <li key={a.id} className={a.level}>
                <Tone tone={KIND_TONE[a.kind]}>{KIND_LABEL[a.kind]}</Tone> {a.href ? <Link href={a.href}>{a.title}</Link> : a.title}
                <small>
                  <span title={when(a.at)}>{ago(a.at, now)}</span> · {a.sub}
                </small>
              </li>
            ))}
          </ul>
        ) : (
          <div className="ad-empty">Nothing here yet.</div>
        )}
      </section>
    </>
  );
}

export default function ActivityPage({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Activity searchParams={searchParams} />
    </Suspense>
  );
}
