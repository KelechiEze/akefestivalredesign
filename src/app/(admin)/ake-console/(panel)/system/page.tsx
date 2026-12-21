/*
  System: is everything switched on and working? Which settings are present
  (names only, never values), Paystack mode, the last cron run and webhook,
  Brevo credits, spam blocked and failures over the last 7 days, and how
  many records each collection holds.
*/
import { Suspense } from "react";
import { requireAccess } from "@/server/admin/auth";
import { adminLockdown, paystackTestMode } from "@/server/env";
import { db } from "@/server/firebase";
import { listPaymentEvents, listSystemEvents, requestTime } from "@/server/admin/data";
import { brevoAccount } from "@/server/admin/brevo-read";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { LevelBadge, Tone } from "../../_components/badge";
import { ago, when } from "../../_components/format";

const SETTINGS: { name: string; what: string; needed: boolean }[] = [
  { name: "SITE_URL", what: "Public address of the site", needed: true },
  { name: "FIREBASE_PROJECT_ID", what: "Database", needed: true },
  { name: "BREVO_API_KEY", what: "Sending email", needed: true },
  { name: "BREVO_SENDER_EMAIL", what: "Email sender", needed: true },
  { name: "STAFF_NOTIFY_EMAIL", what: "Office alerts", needed: true },
  { name: "TURNSTILE_SECRET_KEY", what: "Bot check", needed: true },
  { name: "NEXT_PUBLIC_TURNSTILE_SITE_KEY", what: "Bot check (browser)", needed: true },
  { name: "RATE_LIMIT_SALT", what: "Spam limits", needed: true },
  { name: "PAYSTACK_SECRET_KEY", what: "Payments", needed: true },
  { name: "CRON_SECRET", what: "Daily unpaid-orders check", needed: true },
  { name: "ADMIN_PATH", what: "Admin address", needed: true },
  { name: "ADMIN_SECRET", what: "Admin sign-in", needed: true },
  { name: "ADMIN_EMAILS", what: "Admins (defaults to the two)", needed: false },
  { name: "BREVO_DOI_TEMPLATE_ID", what: "Newsletter opt-in (Phase 1b)", needed: false },
];
const COLLECTIONS = ["orders", "submissions", "paymentEvents", "inventory", "systemEvents", "adminAudit"];

async function System() {
  await requireAccess("watch");
  const [events, payEvents, account, counts] = await Promise.all([
    listSystemEvents(500),
    listPaymentEvents(5),
    brevoAccount(),
    Promise.all(COLLECTIONS.map(async (c) => ({ c, n: await db().collection(c).count().get().then((s) => s.data().count).catch(() => null) }))),
  ]);
  const now = requestTime();
  const week = events.filter((e) => now - e.at < 7 * 86_400_000);
  const cron = events.find((e) => e.kind === "cron.orders");
  const tally = (k: string) => week.filter((e) => e.kind === k).length;

  return (
    <>
      <PageHead title="System" sub="Is everything switched on and working?" />
      <div className="ad-minis ad-rv">
        <div className="ad-mini">
          <Tone tone={paystackTestMode() ? "amber" : "green"}>{paystackTestMode() ? "Test mode" : "Live"}</Tone>
          <div className="ad-mini-label">Paystack</div>
        </div>
        <div className="ad-mini">
          <Tone tone={cron && now - cron.at < 26 * 3_600_000 ? "green" : "amber"}>{cron ? ago(cron.at, now) : "Not yet"}</Tone>
          <div className="ad-mini-label">Daily check last ran</div>
        </div>
        <div className="ad-mini">
          <Tone tone="blue">{payEvents[0] ? ago(payEvents[0].receivedAt, now) : "None yet"}</Tone>
          <div className="ad-mini-label">Last Paystack confirmation</div>
        </div>
        <div className="ad-mini">
          <Tone tone={account.ok ? "green" : "amber"}>{account.ok ? account.data.plan.map((p) => `${p.credits} ${p.creditsType === "sendLimit" ? "emails" : "credits"}`).join(" · ") || "OK" : "Unknown"}</Tone>
          <div className="ad-mini-label">Brevo plan</div>
        </div>
        <div className="ad-mini">
          <Tone tone={adminLockdown() ? "red" : "green"}>{adminLockdown() ? "Locked down" : "Open to admins"}</Tone>
          <div className="ad-mini-label">Admin sign-in</div>
        </div>
      </div>

      <div className="ad-grid2">
        <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
          <h2 className="ad-h2">Last 7 days</h2>
          <div className="ad-minis" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", marginBottom: 0 }}>
            {[
              ["spam.turnstile", "Failed the bot check"],
              ["spam.honeypot", "Bots caught by the hidden field"],
              ["spam.rate-limit", "Stopped for sending too often"],
              ["email.failed", "Emails that failed to send"],
              ["webhook.mismatch", "Payments that didn't match"],
              ["webhook.error", "Webhook errors"],
              ["checkout.failed", "Checkouts that broke"],
              ["checkout.started", "Checkouts started"],
            ].map(([k, l]) => (
              <div key={k} className="ad-mini">
                <div className="ad-mini-num" style={tally(k) && /failed|mismatch|error/.test(k) ? { color: "var(--ad-red)" } : undefined}>
                  {tally(k)}
                </div>
                <div className="ad-mini-label">{l}</div>
              </div>
            ))}
          </div>
          {cron && (
            <p className="ad-ph-sub" style={{ marginTop: 14 }}>
              Last daily check ({when(cron.at)}):{" "}
              {Object.entries(cron.detail)
                .map(([k, v]) => `${k} ${v}`)
                .join(" · ")}
            </p>
          )}
        </section>
        <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
          <h2 className="ad-h2">Settings on this server</h2>
          <div className="ad-tablewrap">
            <table className="ad-table">
              <tbody>
                {SETTINGS.map((s, i) => {
                  const set = !!process.env[s.name]?.trim();
                  return (
                    <tr key={s.name} style={{ "--i": i } as React.CSSProperties}>
                      <td className="ad-mono">{s.name}</td>
                      <td className="muted">{s.what}</td>
                      <td className="num">
                        <Tone tone={set ? "green" : s.needed ? "red" : "grey"}>{set ? "Set" : s.needed ? "Missing" : "Not set"}</Tone>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div className="ad-grid2" style={{ marginTop: 22 }}>
        <section className="ad-panel ad-rv" style={{ "--i": 3 } as React.CSSProperties}>
          <h2 className="ad-h2">Records in the database</h2>
          <div className="ad-minis" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", marginBottom: 0 }}>
            {counts.map(({ c, n }) => (
              <div key={c} className="ad-mini">
                <div className="ad-mini-num">{n ?? "—"}</div>
                <div className="ad-mini-label ad-mono">{c}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="ad-panel ad-rv" style={{ "--i": 4 } as React.CSSProperties}>
          <h2 className="ad-h2">Latest site events</h2>
          {events.length ? (
            <ul className="ad-timeline">
              {events.slice(0, 25).map((e) => (
                <li key={e.id} className={e.level}>
                  {e.summary} <LevelBadge level={e.level}>{e.kind}</LevelBadge>
                  <small>{when(e.at)}</small>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ad-empty">Nothing logged yet.</div>
          )}
        </section>
      </div>
    </>
  );
}

export default function SystemPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <System />
    </Suspense>
  );
}
