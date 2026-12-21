/*
  Security: who is signed in, which browsers are trusted (30 days), any
  locked sign-ins, the sign-in log, and "Sign out everywhere".
*/
import { Suspense } from "react";
import { requireOwner } from "@/server/admin/auth";
import { adminEmails, adminLockdown } from "@/server/env";
import { listAudit, listSecurity, requestTime } from "@/server/admin/data";
import { endSession, forgetDevice, signOutAll } from "@/server/actions/admin";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { ActionForm, Submit } from "../../_components/action-form";
import { Tone } from "../../_components/badge";
import { ago, when } from "../../_components/format";

async function Security() {
  const admin = await requireOwner();
  const [{ sessions, devices, locks }, audit] = await Promise.all([listSecurity(), listAudit(300)]);
  const signIns = audit.filter((a) => /sign|code|locked|session|browser/i.test(a.action)).slice(0, 60);
  const now = requestTime();

  return (
    <>
      <PageHead title="Security" sub={`Owners: ${adminEmails().join(", ")} · team users are on the Users page`} />
      {adminLockdown() && <p className="ad-note red ad-rv" style={{ marginBottom: 22 }}>ADMIN_LOCKDOWN is on: nobody can sign in.</p>}
      {locks.length > 0 && (
        <p className="ad-note red ad-rv" style={{ marginBottom: 22 }}>
          Locked after 5 wrong codes: {locks.map((l) => `${l.email ?? "an address that isn't an admin"} (until ${when(l.until)})`).join(", ")}.
        </p>
      )}

      <section className="ad-panel ad-rv">
        <h2 className="ad-h2">Signed in now</h2>
        <div className="ad-tablewrap">
          <table className="ad-table">
            <thead>
              <tr>
                <th>Admin</th>
                <th>Browser</th>
                <th>Where</th>
                <th>Signed in</th>
                <th>Last active</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {sessions.map((s, i) => (
                <tr key={s.id} style={{ "--i": i } as React.CSSProperties}>
                  <td>
                    {s.email} {s.id === admin.id && <Tone tone="green">This session</Tone>}
                  </td>
                  <td className="muted">{s.browser}</td>
                  <td className="muted">{s.place}</td>
                  <td className="muted nowrap">{when(s.createdAt)}</td>
                  <td className="muted nowrap">{ago(s.lastSeenAt, now)}</td>
                  <td className="num">
                    {s.id !== admin.id && (
                      <ActionForm action={endSession}>
                        <input type="hidden" name="id" value={s.id} />
                        <Submit className="ad-btn ghost sm" busy="…">
                          End
                        </Submit>
                      </ActionForm>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
        <h2 className="ad-h2">Trusted browsers (no code needed for 30 days)</h2>
        {devices.length ? (
          <div className="ad-tablewrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Admin</th>
                  <th>Browser</th>
                  <th>First trusted from</th>
                  <th>Last used</th>
                  <th>Trusted until</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {devices.map((d, i) => (
                  <tr key={d.id} style={{ "--i": i } as React.CSSProperties}>
                    <td>{d.email}</td>
                    <td className="muted">{d.browser}</td>
                    <td className="muted">{d.place}</td>
                    <td className="muted nowrap">{ago(d.lastUsedAt, now)}</td>
                    <td className="muted nowrap">{when(d.expiresAt)}</td>
                    <td className="num">
                      <ActionForm action={forgetDevice} confirm="Forget this browser? It will need an emailed code next time.">
                        <input type="hidden" name="id" value={d.id} />
                        <Submit className="ad-btn ghost sm" busy="…">
                          Forget
                        </Submit>
                      </ActionForm>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-empty">No trusted browsers.</div>
        )}
      </section>

      <div className="ad-grid2" style={{ marginTop: 22 }}>
        <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
          <h2 className="ad-h2">Sign-in log</h2>
          {signIns.length ? (
            <ul className="ad-timeline">
              {signIns.map((a) => (
                <li key={a.id} className={/locked|refused|isn't an admin|different/i.test(a.action) ? "warn" : ""}>
                  {a.action}
                  <small>
                    {when(a.at)} · {a.actor} · {a.place} · {a.browser}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ad-empty">No sign-ins recorded yet.</div>
          )}
        </section>
        <section className="ad-panel ad-rv" style={{ "--i": 3 } as React.CSSProperties}>
          <h2 className="ad-h2">Sign out everywhere</h2>
          <p className="ad-ph-sub" style={{ marginBottom: 14 }}>
            Ends every session and forgets every trusted browser, for every owner and team user, including this one. Use it if a laptop or phone is lost, or if a sign-in alert
            wasn&rsquo;t one of you. Each admin then signs in again with an emailed code.
          </p>
          <ActionForm action={signOutAll} confirm="Sign everyone out, including you?">
            <label className="ad-check" style={{ marginBottom: 14 }}>
              <input type="checkbox" name="confirm" value="yes" required /> Yes, sign everyone out
            </label>
            <Submit className="ad-btn red" busy="Signing everyone out…">
              Sign out everywhere
            </Submit>
          </ActionForm>
        </section>
      </div>
    </>
  );
}

export default function SecurityPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Security />
    </Suspense>
  );
}
