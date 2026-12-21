/*
  The top bar of every admin page, as in the video: the page title in large
  grey on the left; the bell (opens Activity, with a dot when something
  went wrong in the last 24 hours) and the signed-in admin on the right.
*/
import Link from "next/link";
import { requireAdmin } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { listSystemEvents, requestTime } from "@/server/admin/data";
import { IconBell } from "./icons";
import { canView } from "@/lib/admin/access";
import { Avatar } from "./avatar";

export async function PageHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  const admin = await requireAdmin();
  const base = adminBase();
  const events = canView(admin.access, "watch") ? await listSystemEvents(100).catch(() => []) : [];
  const now = requestTime();
  const alert = events.some((e) => e.level === "error" && now - e.at < 86_400_000);
  return (
    <header className="ad-top">
      <h1 className="ad-title">
        {title}
        {sub && <small>{sub}</small>}
      </h1>
      <div className="ad-top-tools">
        {children}
        {canView(admin.access, "watch") && (
          <Link href={`${base}/activity`} className={`ad-bell${alert ? " on" : ""}`} aria-label={alert ? "Activity: something needs a look" : "Activity"}>
            <IconBell />
          </Link>
        )}
        {admin.owner ? (
          <Link href={`${base}/security`} className="ad-me ad-me-dot" title={`Signed in as ${admin.email} (owner)`}>
            <Avatar name={admin.email.split("@")[0].replace(/[._-]+/g, " ")} seed={admin.email} small />
          </Link>
        ) : (
          <span className="ad-me ad-me-dot" title={`Signed in as ${admin.email}`}>
            <Avatar name={admin.email.split("@")[0].replace(/[._-]+/g, " ")} seed={admin.email} small />
          </span>
        )}
      </div>
    </header>
  );
}
