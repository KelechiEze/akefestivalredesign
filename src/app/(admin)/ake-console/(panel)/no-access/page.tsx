/* Shown when someone opens a dashboard page they don't have access to: the pages they can open instead. */
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { AREAS, canView } from "@/lib/admin/access";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";

const HOME: Record<string, string> = { overview: "/", orders: "/orders", entries: "/entries", audience: "/newsletter", stock: "/stock", watch: "/activity" };

async function NoAccess() {
  const admin = await requireAdmin();
  const base = adminBase();
  const open = AREAS.filter((a) => canView(admin.access, a.key));
  return (
    <>
      <PageHead title="No access" sub="This page isn't part of your access" />
      <section className="ad-panel ad-rv">
        <p className="ad-ph-sub" style={{ marginBottom: 14 }}>
          Ask an owner if you need it. You can open:
        </p>
        {open.length ? (
          <ul className="ad-timeline">
            {open.map((a) => (
              <li key={a.key}>
                <Link href={HOME[a.key] === "/" ? base : `${base}${HOME[a.key]}`}>{a.label}</Link>
                <small>{a.covers}</small>
              </li>
            ))}
          </ul>
        ) : (
          <div className="ad-empty">Nothing yet: an owner needs to give you access.</div>
        )}
      </section>
    </>
  );
}

export default function NoAccessPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <NoAccess />
    </Suspense>
  );
}
