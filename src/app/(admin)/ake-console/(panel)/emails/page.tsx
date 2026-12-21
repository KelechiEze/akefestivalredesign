/*
  Emails sent: every transactional email the site sent through Brevo
  (form confirmations, office alerts, order emails, sign-in codes) and what
  happened to it: delivered, opened, bounced, marked as spam, blocked…
*/
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { brevoEmailEvents, brevoEmailReport } from "@/server/admin/brevo-read";
import { listSystemEvents } from "@/server/admin/data";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { Tone } from "../../_components/badge";
import { when } from "../../_components/format";

type SP = Promise<Record<string, string | string[] | undefined>>;
const EVENT: Record<string, { label: string; tone: string }> = {
  requests: { label: "Sent", tone: "blue" },
  delivered: { label: "Delivered", tone: "green" },
  opened: { label: "Opened", tone: "teal" },
  uniqueOpened: { label: "Opened", tone: "teal" },
  clicks: { label: "Clicked", tone: "purple" },
  softBounces: { label: "Soft bounce", tone: "amber" },
  hardBounces: { label: "Hard bounce", tone: "red" },
  invalid: { label: "Invalid address", tone: "red" },
  deferred: { label: "Delayed", tone: "amber" },
  blocked: { label: "Blocked", tone: "red" },
  spam: { label: "Marked as spam", tone: "red" },
  unsubscribed: { label: "Unsubscribed", tone: "grey" },
  error: { label: "Error", tone: "red" },
  loadedByProxy: { label: "Opened (privacy proxy)", tone: "teal" },
};
const PROBLEMS = new Set(["softBounces", "hardBounces", "invalid", "blocked", "spam", "error", "deferred"]);

async function Emails({ searchParams }: { searchParams: SP }) {
  await requireAccess("audience");
  const base = adminBase();
  const sp = await searchParams;
  const filter = typeof sp.show === "string" ? sp.show : "all";
  const [report, events, site] = await Promise.all([brevoEmailReport(30), brevoEmailEvents(30, 500), listSystemEvents(300)]);
  const failed = site.filter((e) => e.kind === "email.failed");
  const list = events.ok ? events.data.filter((e) => filter === "all" || (filter === "problems" ? PROBLEMS.has(e.event) : e.event === filter)) : [];
  const r = report.ok ? report.data : null;
  const minis = r
    ? [
        { k: "requests", n: r.requests, label: "Sent" },
        { k: "delivered", n: r.delivered, label: "Delivered" },
        { k: "opened", n: r.uniqueOpens, label: "Opened (people)" },
        { k: "problems", n: r.hardBounces + r.softBounces + r.blocked + r.invalid, label: "Bounced or blocked" },
        { k: "spam", n: r.spamReports, label: "Marked as spam" },
      ]
    : [];

  return (
    <>
      <PageHead title="Emails sent" sub="Last 30 days, live from Brevo" />
      {!report.ok && <p className="ad-note ad-rv" style={{ marginBottom: 22 }}>{report.reason}</p>}
      {failed.length > 0 && (
        <p className="ad-note red ad-rv" style={{ marginBottom: 22 }}>
          {failed.length} email{failed.length === 1 ? "" : "s"} couldn&rsquo;t be handed to Brevo recently (latest: {failed[0].summary}, {when(failed[0].at)}). See Activity.
        </p>
      )}
      {r && (
        <div className="ad-minis ad-rv">
          {minis.map((m) => (
            <Link key={m.k} href={`${base}/emails?show=${m.k}`} className={`ad-mini${filter === m.k ? " on" : ""}`}>
              <div className="ad-mini-num">{m.n}</div>
              <div className="ad-mini-label">{m.label}</div>
            </Link>
          ))}
        </div>
      )}
      <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
        <div className="ad-bar">
          {[
            ["all", "Everything"],
            ["problems", "Problems only"],
            ["delivered", "Delivered"],
            ["opened", "Opened"],
          ].map(([k, l]) => (
            <Link key={k} href={`${base}/emails${k === "all" ? "" : `?show=${k}`}`} className={`ad-chip${filter === k ? " on" : ""}`}>
              {l}
            </Link>
          ))}
        </div>
        {!events.ok ? (
          <div className="ad-empty">{events.reason}</div>
        ) : list.length ? (
          <div className="ad-tablewrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>When</th>
                  <th>To</th>
                  <th>Subject</th>
                  <th>What happened</th>
                </tr>
              </thead>
              <tbody>
                {list.slice(0, 300).map((e, i) => (
                  <tr key={`${e.messageId}-${e.event}-${i}`} style={{ "--i": i } as React.CSSProperties}>
                    <td className="muted nowrap">{when(Date.parse(e.date))}</td>
                    <td>{e.email}</td>
                    <td className="clip">{e.subject ?? "—"}</td>
                    <td>
                      <Tone tone={EVENT[e.event]?.tone ?? "grey"}>{EVENT[e.event]?.label ?? e.event}</Tone>
                      {e.reason && <span className="muted" style={{ marginLeft: 8, fontSize: 13 }}>{e.reason}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-empty">Nothing in the last 30 days.</div>
        )}
      </section>
    </>
  );
}

export default function EmailsPage({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Emails searchParams={searchParams} />
    </Suspense>
  );
}
