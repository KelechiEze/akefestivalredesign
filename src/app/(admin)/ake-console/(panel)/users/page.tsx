/*
  Users (owners only): who can sign in to the dashboard and what each person
  may open or change.

  Owners     the ADMIN_EMAILS setting in Vercel: everything, including
             Security and this page.
  Team       added here. Each area is No access, View or View and edit; a
             ready-made set (Manager, Shop, Comms, Viewer) fills the levels
             in when adding someone. Pausing or lowering access signs the
             person out; removing them stops them signing in at all.
  Areas      what each area covers, as a key.
*/
import { Suspense } from "react";
import { requireOwner } from "@/server/admin/auth";
import { adminEmails } from "@/server/env";
import { listTeamUsers } from "@/server/admin/users";
import { addUser, deleteUser, updateUser } from "@/server/actions/admin";
import { AREAS, LEVEL_LABEL, PRESETS, presetLabel, type Level } from "@/lib/admin/access";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { ActionForm, Submit } from "../../_components/action-form";
import { Tone } from "../../_components/badge";
import { when } from "../../_components/format";

const levelsFor = (editable: boolean): Level[] => (editable ? ["none", "view", "edit"] : ["none", "view"]);

async function Users() {
  await requireOwner();
  const team = await listTeamUsers();
  const owners = adminEmails();

  return (
    <>
      <PageHead title="Users" sub={`${owners.length} owner${owners.length === 1 ? "" : "s"} · ${team.length} team user${team.length === 1 ? "" : "s"}`} />

      <div className="ad-grid2">
        <section className="ad-panel ad-rv">
          <h2 className="ad-h2">Add a user</h2>
          <p className="ad-ph-sub" style={{ marginBottom: 14 }}>
            They sign in at the dashboard address with this email and a code we email them. Pick what they can do; you can fine-tune each area afterwards.
          </p>
          <ActionForm action={addUser}>
            <label className="ad-field">
              <span>Name</span>
              <input className="ad-input" name="name" required maxLength={80} placeholder="Their name" autoComplete="off" />
            </label>
            <label className="ad-field">
              <span>Email</span>
              <input className="ad-input" type="email" name="email" required maxLength={254} placeholder="name@example.com" autoComplete="off" />
            </label>
            <label className="ad-field">
              <span>Access</span>
              <select className="ad-select" name="preset" defaultValue="viewer">
                {PRESETS.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.label}: {p.about}
                  </option>
                ))}
              </select>
            </label>
            <Submit className="ad-btn" busy="Adding…">
              Add user
            </Submit>
          </ActionForm>
        </section>

        <section className="ad-panel ad-rv" style={{ "--i": 1 } as React.CSSProperties}>
          <h2 className="ad-h2">Owners</h2>
          <p className="ad-ph-sub" style={{ marginBottom: 14 }}>
            Owners can do everything, including Security and this page. They are set in Vercel (ADMIN_EMAILS), not here, so nobody can make themselves an owner
            from the dashboard.
          </p>
          <ul className="ad-timeline">
            {owners.map((e) => (
              <li key={e}>
                {e}
                <small>Owner · full access</small>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="ad-panel ad-rv" style={{ "--i": 2 } as React.CSSProperties}>
        <h2 className="ad-h2">Team users</h2>
        {team.length ? (
          <ul className="ad-users">
            {team.map((u, i) => (
              <li key={u.email} className="ad-rv" style={{ "--i": i } as React.CSSProperties}>
                <ActionForm action={updateUser} className="ad-users-form">
                  <input type="hidden" name="email" value={u.email} />
                  <div className="ad-users-who">
                    <input className="ad-input" name="name" defaultValue={u.name} required maxLength={80} aria-label={`Name of ${u.email}`} />
                    <small>
                      {u.email} · {presetLabel(u.access)}
                      {u.addedAt ? ` · added ${when(u.addedAt)}` : ""}
                    </small>
                    {!u.active && <Tone tone="amber">Paused: can&rsquo;t sign in</Tone>}
                  </div>
                  <div className="ad-users-levels">
                    {AREAS.map((a) => (
                      <label key={a.key} title={a.covers}>
                        <span>{a.label}</span>
                        <select className="ad-select sm" name={`a-${a.key}`} defaultValue={u.access[a.key]}>
                          {levelsFor(a.editable).map((l) => (
                            <option key={l} value={l}>
                              {LEVEL_LABEL[l]}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                    <label>
                      <span>Status</span>
                      <select className="ad-select sm" name="active" defaultValue={u.active ? "yes" : "no"}>
                        <option value="yes">Active</option>
                        <option value="no">Paused</option>
                      </select>
                    </label>
                  </div>
                  <Submit className="ad-btn sm" busy="Saving…">
                    Save
                  </Submit>
                </ActionForm>
                <ActionForm action={deleteUser} confirm={`Remove ${u.email}? They will be signed out and can't sign in again unless re-added.`}>
                  <input type="hidden" name="email" value={u.email} />
                  <Submit className="ad-btn ghost sm" busy="…">
                    Remove
                  </Submit>
                </ActionForm>
              </li>
            ))}
          </ul>
        ) : (
          <div className="ad-empty">
            <b>No team users yet</b>Add someone above. Until then, only the owners can sign in.
          </div>
        )}
      </section>

      <section className="ad-panel ad-rv" style={{ "--i": 3 } as React.CSSProperties}>
        <h2 className="ad-h2">What each area covers</h2>
        <ul className="ad-timeline">
          {AREAS.map((a) => (
            <li key={a.key}>
              {a.label}
              <small>
                {a.covers}
                {a.editable ? "" : " (view only: nothing to change here)"}
              </small>
            </li>
          ))}
          <li>
            Security and Users
            <small>Owners only.</small>
          </li>
        </ul>
      </section>
    </>
  );
}

export default function UsersPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Users />
    </Suspense>
  );
}
