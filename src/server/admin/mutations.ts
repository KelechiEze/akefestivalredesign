/*
  Small writes made by admin pages themselves (not Server Actions, so a
  browser can't call them directly). The page calling them has already
  passed requireAdmin().
*/
import "server-only";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../firebase";

/** Opening an entry marks it read (only if it was new). */
export async function markSubmissionRead(id: string): Promise<void> {
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return;
  const ref = db().collection("submissions").doc(id);
  await db().runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (s.exists && s.get("status") === "new") tx.update(ref, { status: "read", updatedAt: FieldValue.serverTimestamp() });
  });
}
