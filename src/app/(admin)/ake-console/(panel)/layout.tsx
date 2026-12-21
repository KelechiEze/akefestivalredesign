/*
  The signed-in frame: the white panel with the sidebar, as in the video.
  While it loads, the empty frame shows first (the video's load-in), then
  the content rises in. Signed out → the sign-in page. Each page and action
  also checks the session itself.
*/
import { Suspense } from "react";
import { requireAdmin } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { listOrders, listSubmissions, listSystemEvents, requestTime } from "@/server/admin/data";
import { Sidebar } from "../_components/sidebar";
import { AutoRefresh } from "../_components/auto-refresh";
import { PageSkeleton } from "../_components/skeleton";

async function Frame({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const base = adminBase();
  const [orders, entries, events] = await Promise.all([
    listOrders().catch(() => []),
    listSubmissions().catch(() => []),
    listSystemEvents(200).catch(() => []),
  ]);
  const now = requestTime();
  const badges = {
    orders: orders.filter((o) => o.status === "paid" || o.status === "packed").length,
    entries: entries.filter((e) => e.status === "new").length,
    alerts: events.filter((e) => e.level === "error" && now - e.at < 86_400_000).length,
  };
  return (
    <div className="ad-frame">
      <Sidebar base={base} badges={badges} owner={admin.owner} access={admin.access} />
      <div className="ad-main">{children}</div>
      <AutoRefresh />
    </div>
  );
}

function EmptyFrame() {
  return (
    <div className="ad-frame" aria-busy="true">
      <aside className="ad-side">
        <div className="ad-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/ake-logo.png" alt="Aké Arts & Book Festival" className="ad-logo-img" />
        </div>
      </aside>
      <div className="ad-main">
        <PageSkeleton />
      </div>
    </div>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<EmptyFrame />}>
      <Frame>{children}</Frame>
    </Suspense>
  );
}
