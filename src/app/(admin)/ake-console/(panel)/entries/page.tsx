/* Form entries: every form sent on the site (contact, stands, waitlist, …), by form and by new / read / done. */
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { FORM_LABELS, listSubmissions, submissionName, submissionSummary } from "@/server/admin/data";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { EntryBadge, Tone } from "../../_components/badge";
import { Avatar } from "../../_components/avatar";
import { LinkRow } from "../../_components/link-row";
import { IconDownload } from "../../_components/icons";
import { when } from "../../_components/format";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");
const FORM_TONE: Record<string, string> = { contact: "blue", vendors: "purple", waitlist: "teal", volunteering: "amber", partners: "ink" };

async function Entries({ searchParams }: { searchParams: SP }) {
  await requireAccess("entries");
  const base = adminBase();
  const sp = await searchParams;
  const form = one(sp.form) || "all";
  const status = one(sp.status) || "all";
  const q = one(sp.q).trim().toLowerCase().slice(0, 100);
  const entries = await listSubmissions();
  const forms = [...new Set(entries.map((e) => e.form))];
  const shown = entries.filter(
    (e) =>
      (form === "all" || e.form === form) &&
      (status === "all" || e.status === status) &&
      (!q || [e.email, submissionName(e), ...Object.values(e.fields)].some((v) => v.toLowerCase().includes(q))),
  );
  const href = (f: string, s: string) => `${base}/entries?${new URLSearchParams({ ...(f !== "all" ? { form: f } : {}), ...(s !== "all" ? { status: s } : {}), ...(q ? { q } : {}) })}`;

  return (
    <>
      <PageHead title="Form entries" sub={`${entries.filter((e) => e.status === "new").length} new · ${entries.length} in total`}>
        <a className="ad-btn ghost sm" href={`${base}/export?type=entries${form !== "all" ? `&form=${form}` : ""}`}>
          <IconDownload width={16} height={16} /> Download as Excel
        </a>
      </PageHead>
      <div className="ad-bar ad-rv">
        <Link href={href("all", status)} className={`ad-chip${form === "all" ? " on" : ""}`}>
          Every form <em>{entries.length}</em>
        </Link>
        {forms.map((f) => (
          <Link key={f} href={href(f, status)} className={`ad-chip${form === f ? " on" : ""}`}>
            {FORM_LABELS[f] ?? f} <em>{entries.filter((e) => e.form === f).length}</em>
          </Link>
        ))}
        <span style={{ width: 12 }} />
        {["all", "new", "read", "done"].map((s) => (
          <Link key={s} href={href(form, s)} className={`ad-chip${status === s ? " on" : ""}`}>
            {s === "all" ? "Any status" : s[0].toUpperCase() + s.slice(1)}
          </Link>
        ))}
        <form action={`${base}/entries`} style={{ marginLeft: "auto" }}>
          {form !== "all" && <input type="hidden" name="form" value={form} />}
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <input className="ad-search" type="search" name="q" placeholder="Search names, emails, messages" maxLength={100} />
        </form>
      </div>
      {q && (
        <p className="ad-searched ad-rv">
          Results for &ldquo;{q}&rdquo; · <Link href={href(form, status).replace(/[?&]q=[^&]*/, "")}>Clear search</Link>
        </p>
      )}
      <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
        {shown.length ? (
          <div className="ad-tablewrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Form</th>
                  <th>What they sent</th>
                  <th>Status</th>
                  <th>Received</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((e, i) => (
                  <LinkRow key={e.id} href={`${base}/entries/${e.id}`} i={i}>
                    <td>
                      <Link href={`${base}/entries/${e.id}`} className="ad-rowlink">
                        <Avatar name={submissionName(e)} seed={e.email} small live={e.status === "new"} />
                        <span>
                          {submissionName(e)}
                          <br />
                          <span className="muted" style={{ fontWeight: 400, fontSize: 13 }}>
                            {e.email}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td>
                      <Tone tone={FORM_TONE[e.form] ?? "grey"}>{FORM_LABELS[e.form] ?? e.form}</Tone>
                    </td>
                    <td className="clip muted">{submissionSummary(e)}</td>
                    <td>
                      <EntryBadge status={e.status} />
                    </td>
                    <td className="muted nowrap">{when(e.createdAt)}</td>
                  </LinkRow>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-empty">
            <b>No entries here</b>
            {q ? "Nothing matches that search." : "Entries appear here the moment a form is sent."}
          </div>
        )}
      </section>
    </>
  );
}

export default function EntriesPage({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Entries searchParams={searchParams} />
    </Suspense>
  );
}
