/*
  Newsletter & lists: the Brevo lists the site files people into, by city
  (newsletters, waitlist, contact and stands records), with totals, the
  latest people on the chosen list and sign-ups over the last 30 days.
  Read from Brevo live; nothing is copied into Firestore.
*/
import { Suspense } from "react";
import Link from "next/link";
import { requireAccess } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { dailySeries, requestTime } from "@/server/admin/data";
import { brevoListContacts, brevoLists, SITE_LISTS } from "@/server/admin/brevo-read";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { AreaChart } from "../../_components/area-chart";
import { Avatar } from "../../_components/avatar";
import { Tone } from "../../_components/badge";
import { when } from "../../_components/format";

type SP = Promise<Record<string, string | string[] | undefined>>;

async function Newsletter({ searchParams }: { searchParams: SP }) {
  await requireAccess("audience");
  const base = adminBase();
  const sp = await searchParams;
  const listId = Number(typeof sp.list === "string" ? sp.list : SITE_LISTS[0].id);
  const chosen = SITE_LISTS.find((l) => l.id === listId) ?? SITE_LISTS[0];
  const [lists, contacts] = await Promise.all([brevoLists(), brevoListContacts(chosen.id, 500)]);
  const total = (id: number) => (lists.ok ? lists.data.find((l) => l.id === id)?.totalSubscribers ?? 0 : null);
  const people = contacts.ok ? contacts.data : [];
  const now = requestTime();
  const series = dailySeries(people, (c) => Date.parse(c.createdAt) || 0, 30);
  const attr = (c: (typeof people)[number], k: string) => (typeof c.attributes?.[k] === "string" ? (c.attributes[k] as string) : "");

  return (
    <>
      <PageHead title="Newsletter & lists" sub="Live from Brevo, by city" />
      {!lists.ok && <p className="ad-note ad-rv" style={{ marginBottom: 22 }}>{lists.reason} The list numbers will show once the server can reach Brevo.</p>}
      <p className="ad-note blue ad-rv" style={{ marginBottom: 22 }}>
        The newsletter sign-up form on the site is connected in Phase 1b (waiting on the opt-in email template). Until then the newsletter lists only grow from
        Brevo itself; the waitlist, contact and stands lists grow from the site&rsquo;s forms.
      </p>
      <div className="ad-minis ad-rv">
        {SITE_LISTS.map((l) => (
          <Link key={l.id} href={`${base}/newsletter?list=${l.id}`} className={`ad-mini${l.id === chosen.id ? " on" : ""}`}>
            <Tone tone={l.city === "Lagos" ? "red" : "blue"}>{l.city}</Tone>
            <div className="ad-mini-num">{total(l.id) ?? "—"}</div>
            <div className="ad-mini-label">
              {l.name.replace(/^(Lagos|London)\s*(–\s*)?/, "")} · #{l.id}
            </div>
          </Link>
        ))}
      </div>
      <div className="ad-grid2">
        <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
          <div className="ad-ph">
            <span className="ad-ph-num">{total(chosen.id) ?? "—"}</span>
            <span className="ad-ph-title">
              {chosen.name}
              <span className="ad-ph-sub" style={{ display: "block" }}>
                {chosen.kind === "newsletter" ? "Can be sent campaigns" : "A record of who wrote in: not a mailing list"}
              </span>
            </span>
          </div>
          <h2 className="ad-h2">Sign-ups, last 30 days</h2>
          <AreaChart points={series} tone={chosen.city === "Lagos" ? "orange" : "blue"} />
        </section>
        <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
          <h2 className="ad-h2">Latest on this list</h2>
          {!contacts.ok ? (
            <div className="ad-empty">{contacts.reason}</div>
          ) : people.length ? (
            <div className="ad-people" style={{ maxHeight: 340 }}>
              {people.slice(0, 120).map((c, i) => {
                const name = [attr(c, "FIRSTNAME"), attr(c, "LASTNAME")].filter(Boolean).join(" ") || c.email;
                return (
                  <div key={c.id} className="ad-person" style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>
                    <Avatar name={name} seed={c.email} live={!c.emailBlacklisted && now - Date.parse(c.createdAt) < 7 * 86_400_000} />
                    <span className="ad-person-tx">
                      <span className="ad-person-name" style={{ display: "block" }}>
                        {name}
                      </span>
                      <span className="ad-person-sub" style={{ display: "block" }}>
                        {c.emailBlacklisted ? "Unsubscribed" : when(Date.parse(c.createdAt))}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="ad-empty">Nobody on this list yet.</div>
          )}
        </section>
      </div>
    </>
  );
}

export default function NewsletterPage({ searchParams }: { searchParams: SP }) {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Newsletter searchParams={searchParams} />
    </Suspense>
  );
}
