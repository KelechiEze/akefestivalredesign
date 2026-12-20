/*
  Per-visitor limit for forms: LIMIT sends per form per hour (a form may
  ask for a different limit, e.g. checkout). Counted in
  Firestore rateLimits under a salted hash of IP + form; raw IPs are never
  stored.
*/
import "server-only";
import { createHash } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "./firebase";
import { rateLimitSalt } from "./env";

const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

/** True if this visitor may send the form now (and counts the send). */
export async function checkRateLimit(form: string, ip: string | null, limit = LIMIT): Promise<boolean> {
  const hash = createHash("sha256").update(`${rateLimitSalt()}|${ip ?? "unknown"}|${form}`).digest("hex");
  const ref = db().collection("rateLimits").doc(hash);
  return db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const now = Date.now();
    const data = snap.data() as { count?: number; windowStart?: number } | undefined;
    if (!data || typeof data.windowStart !== "number" || now - data.windowStart > WINDOW_MS) {
      tx.set(ref, { count: 1, windowStart: now, updatedAt: FieldValue.serverTimestamp() });
      return true;
    }
    if ((data.count ?? 0) >= limit) return false;
    tx.update(ref, { count: FieldValue.increment(1), updatedAt: FieldValue.serverTimestamp() });
    return true;
  });
}
