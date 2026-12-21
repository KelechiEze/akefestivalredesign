/* One form entry: everything the person sent, reply by email, mark read / done. Opening it marks it read. */
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { FIELD_LABELS, FORM_LABELS, getSubmission, submissionName } from "@/server/admin/data";
import { setEntryStatus } from "@/server/actions/admin";
import { markSubmissionRead } from "@/server/admin/mutations";
import { PageHead } from "../../../_components/page-head";
import { TableSkeleton } from "../../../_components/skeleton";
import { EntryBadge } from "../../../_components/badge";
import { ActionForm, Submit } from "../../../_components/action-form";
import { IconArrowLeft, IconMail } from "../../../_components/icons";
import { when } from "../../../_components/format";

async function Entry({ params }: { params: Promise<{ id: string }> }) {
  await requireAccess("entries");
  const base = adminBase();
  const { id } = await params;
  const e = await getSubmission(id);
  if (!e) notFound();
  if (e.status === "new") after(() => markSubmissionRead(e.id));
  const name = submissionName(e);
  const subject = e.form === "contact" ? `Re: your message to Aké` : e.form === "vendors" ? "Your Aké London stand enquiry" : "Aké Arts & Book Festival";

  return (
    <>
      <Link href={`${base}/entries`} className="ad-back">
        <IconArrowLeft width={16} height={16} /> All form entries
      </Link>
      <PageHead title={name} sub={`${FORM_LABELS[e.form] ?? e.form} form · ${when(e.createdAt)}`}>
        <EntryBadge status={e.status === "new" ? "read" : e.status} />
      </PageHead>
      <div className="ad-detail">
        <section className="ad-panel ad-rv">
          <h2 className="ad-h2">What they sent</h2>
          <dl className="ad-dl">
            {Object.entries(e.fields).map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{FIELD_LABELS[k] ?? k}</dt>
                <dd>{v || "—"}</dd>
              </div>
            ))}
            <dt>Reference</dt>
            <dd className="ad-mono">{e.id}</dd>
          </dl>
        </section>
        <div>
          <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
            <h2 className="ad-h2">Reply</h2>
            <a className="ad-btn" href={`mailto:${e.email}?subject=${encodeURIComponent(subject)}`}>
              <IconMail width={16} height={16} /> Email {e.email}
            </a>
            <p className="ad-ph-sub" style={{ marginTop: 10 }}>
              They already had an automatic confirmation when they sent the form.
            </p>
          </section>
          <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
            <h2 className="ad-h2">Mark as</h2>
            <ActionForm action={setEntryStatus}>
              <input type="hidden" name="id" value={e.id} />
              <div className="ad-btns">
                <Submit className="ad-btn sm" name="status" value="done" busy="Saving…">
                  Done
                </Submit>
                <Submit className="ad-btn ghost sm" name="status" value="read" busy="Saving…">
                  Read
                </Submit>
                <Submit className="ad-btn ghost sm" name="status" value="new" busy="Saving…">
                  New again
                </Submit>
              </div>
            </ActionForm>
          </section>
        </div>
      </div>
    </>
  );
}

export default function EntryPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Entry params={params} />
    </Suspense>
  );
}
