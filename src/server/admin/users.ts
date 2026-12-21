/*
  Admin users (beyond the owners).

  Owners are the ADMIN_EMAILS setting: full access, and only they can open
  Security and Users. Everyone else is a team user, kept in Firestore
  (adminUsers, one document per email) with a level per area (see
  src/lib/admin/access.ts). A team user who is paused or removed can't sign
  in, and any session they have ends on their next click.
*/
import "server-only";
import { cache } from "react";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../firebase";
import { adminEmails } from "../env";
import { cleanAccess, FULL_ACCESS, type Access } from "@/lib/admin/access";

export type TeamUser = {
  email: string;
  name: string;
  access: Access;
  active: boolean;
  addedBy: string;
  addedAt: number;
  updatedAt: number;
};

const users = () => db().collection("adminUsers");
const EMAIL_ID = /^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/;

export const isOwner = (email: string) => adminEmails().includes(email.toLowerCase());

const millis = (v: unknown) => (v && typeof (v as { toMillis?: () => number }).toMillis === "function" ? (v as { toMillis: () => number }).toMillis() : typeof v === "number" ? v : 0);

function toUser(id: string, d: FirebaseFirestore.DocumentData): TeamUser {
  return {
    email: id,
    name: typeof d.name === "string" ? d.name : "",
    access: cleanAccess(d.access),
    active: d.active !== false,
    addedBy: typeof d.addedBy === "string" ? d.addedBy : "",
    addedAt: millis(d.addedAt),
    updatedAt: millis(d.updatedAt),
  };
}

/** a team user by email, or null (once per request) */
export const getTeamUser = cache(async (email: string): Promise<TeamUser | null> => {
  const e = email.toLowerCase();
  if (!EMAIL_ID.test(e)) return null;
  const snap = await users().doc(e).get();
  return snap.exists ? toUser(snap.id, snap.data()!) : null;
});

/** What this email may do in the dashboard: everything for an owner, a team user's levels, or null (not allowed in). */
export async function accessFor(email: string): Promise<{ owner: boolean; access: Access } | null> {
  if (isOwner(email)) return { owner: true, access: FULL_ACCESS };
  const u = await getTeamUser(email);
  if (!u || !u.active) return null;
  return { owner: false, access: u.access };
}

export async function listTeamUsers(): Promise<TeamUser[]> {
  const snap = await users().limit(200).get();
  return snap.docs.map((d) => toUser(d.id, d.data())).sort((a, b) => a.name.localeCompare(b.name) || a.email.localeCompare(b.email));
}

export async function saveTeamUser(by: string, u: { email: string; name: string; access: Access; active?: boolean }, isNew: boolean): Promise<void> {
  const ref = users().doc(u.email.toLowerCase());
  await ref.set(
    {
      name: u.name,
      access: u.access,
      ...(u.active === undefined ? {} : { active: u.active }),
      updatedAt: FieldValue.serverTimestamp(),
      ...(isNew ? { addedBy: by, addedAt: FieldValue.serverTimestamp(), active: true } : {}),
    },
    { merge: true },
  );
}

/** Removes a team user and ends their sessions and trusted browsers. */
export async function removeTeamUser(email: string): Promise<void> {
  const e = email.toLowerCase();
  await users().doc(e).delete();
  await endAllFor(e);
}

/** Ends every session and forgets every trusted browser of one user (after a pause, a removal or a change of access). */
export async function endAllFor(email: string): Promise<void> {
  for (const c of [db().collection("adminSessions"), db().collection("adminDevices")]) {
    const snap = await c.where("email", "==", email.toLowerCase()).limit(400).get();
    if (snap.empty) continue;
    const batch = db().batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
}
