/*
  Read-only data for the admin dashboard, from Firestore through the Admin
  SDK (the browser never reads Firestore). Every function here is called
  only from admin pages that have already passed requireAdmin().

  Queries are a single orderBy + limit, filtered in memory, so no composite
  indexes are needed (the same approach as the cron). That's plenty for a
  festival shop; raise the limits if the lists ever outgrow them.
*/
import "server-only";
import { cache } from "react";
import type { DocumentData } from "firebase-admin/firestore";
import { db } from "../firebase";
import type { Order, OrderStatus } from "../orders";
import { REFERENCE_RE } from "../orders";

/** The time of this request (admin pages are rendered per request, never cached). */
export function requestTime(): number {
  return Date.now();
}

/** Firestore Timestamp, Date, ISO string or ms → ms (0 if unknown). */
export function ms(v: unknown): number {
  if (!v) return 0;
  if (typeof v === "number") return v;
  if (typeof v === "string") return Date.parse(v) || 0;
  if (v instanceof Date) return v.getTime();
  const t = v as { toMillis?: () => number; _seconds?: number };
  if (typeof t.toMillis === "function") return t.toMillis();
  if (typeof t._seconds === "number") return t._seconds * 1000;
  return 0;
}

/* ---------- orders ---------- */

export type AdminOrder = Order & {
  createdAt: number;
  updatedAt: number;
  reminderSent: boolean;
  statusHistory: { status: string; at: number; by: string; note?: string }[];
};

function toOrder(data: DocumentData): AdminOrder {
  const d = data as Order & Record<string, unknown>;
  return {
    ...d,
    lines: Array.isArray(d.lines) ? d.lines : [],
    createdAt: ms(d.createdAt),
    updatedAt: ms(d.updatedAt),
    reminderSent: !!d.reminderSentAt,
    reminderSentAt: undefined,
    statusHistory: (Array.isArray(d.statusHistory) ? d.statusHistory : []).map((h: Record<string, unknown>) => ({
      status: String(h.status ?? ""),
      at: ms(h.at),
      by: String(h.by ?? "system"),
      ...(h.note ? { note: String(h.note) } : {}),
    })),
  };
}

export const listOrders = cache(async (limit = 1000): Promise<AdminOrder[]> => {
  const snap = await db().collection("orders").orderBy("createdAt", "desc").limit(limit).get();
  return snap.docs.map((d) => toOrder(d.data()));
});

export async function getAdminOrder(reference: string): Promise<AdminOrder | null> {
  if (!REFERENCE_RE.test(reference)) return null;
  const snap = await db().collection("orders").doc(reference).get();
  return snap.exists ? toOrder(snap.data()!) : null;
}

export const PAID_STATUSES: OrderStatus[] = ["paid", "packed", "shipped", "ready_for_collection", "completed"];

/** How a payment looks from the order's status. */
export type PaymentState = "successful" | "pending" | "failed" | "abandoned" | "refunded";
export function paymentState(status: OrderStatus): PaymentState {
  if (PAID_STATUSES.includes(status)) return "successful";
  if (status === "refunded") return "refunded";
  if (status === "failed") return "failed";
  if (status === "cancelled") return "abandoned";
  return "pending";
}

/* ---------- form entries ---------- */

export type Submission = { id: string; form: string; email: string; status: "new" | "read" | "done"; fields: Record<string, string>; createdAt: number; updatedAt: number };

function toSubmission(id: string, d: DocumentData): Submission {
  const fields: Record<string, string> = {};
  for (const [k, v] of Object.entries((d.fields ?? {}) as Record<string, unknown>)) fields[k] = v == null ? "" : String(v);
  const status = d.status === "read" || d.status === "done" ? d.status : "new";
  return { id, form: String(d.form ?? "unknown"), email: String(d.email ?? ""), status, fields, createdAt: ms(d.createdAt), updatedAt: ms(d.updatedAt) };
}

export const listSubmissions = cache(async (limit = 1000): Promise<Submission[]> => {
  const snap = await db().collection("submissions").orderBy("createdAt", "desc").limit(limit).get();
  return snap.docs.map((d) => toSubmission(d.id, d.data()));
});

const SUBMISSION_ID = /^[A-Za-z0-9]{10,40}$/;
export async function getSubmission(id: string): Promise<Submission | null> {
  if (!SUBMISSION_ID.test(id)) return null;
  const snap = await db().collection("submissions").doc(id).get();
  return snap.exists ? toSubmission(snap.id, snap.data()!) : null;
}

/** The person's name in a form entry, whatever the form calls the field. */
export function submissionName(s: Submission): string {
  const f = s.fields;
  return f["c-name"] || f["s-biz"] || f["l-first"] || f["name"] || [f["first"], f["last"]].filter(Boolean).join(" ") || s.email;
}

/** A one-line summary of a form entry. */
export function submissionSummary(s: Submission): string {
  const f = s.fields;
  if (s.form === "contact") return f["c-topic"] ? `${f["c-topic"]}: ${f["c-msg"] ?? ""}` : (f["c-msg"] ?? "");
  if (s.form === "vendors") return f["s-type"] ? `Sells: ${f["s-type"]}` : "Stand enquiry";
  if (s.form === "waitlist") return f["l-city"] ? `Interested in ${f["l-city"]}` : "Waitlist sign-up";
  return Object.values(f).filter(Boolean).slice(0, 3).join(" · ");
}

/** Friendly labels for the forms' field names. */
export const FIELD_LABELS: Record<string, string> = {
  "c-name": "Name",
  "c-email": "Email",
  "c-topic": "About",
  "c-msg": "Message",
  "s-biz": "Business",
  "s-email": "Email",
  "s-type": "Sells",
  "l-first": "First name",
  "l-email": "Email",
  "l-city": "Interested in",
};

export const FORM_LABELS: Record<string, string> = {
  contact: "Contact",
  vendors: "Stands",
  waitlist: "Waitlist",
  volunteering: "Volunteering",
  partners: "Partners",
};

/* ---------- payments, stock, logs ---------- */

export type PaymentEvent = { id: string; provider: string; event: string; reference: string; outcome: string; receivedAt: number };

export const listPaymentEvents = cache(async (limit = 300): Promise<PaymentEvent[]> => {
  const snap = await db().collection("paymentEvents").orderBy("receivedAt", "desc").limit(limit).get();
  return snap.docs.map((d) => {
    const x = d.data();
    return { id: d.id, provider: String(x.provider ?? ""), event: String(x.event ?? ""), reference: String(x.reference ?? ""), outcome: String(x.outcome ?? ""), receivedAt: ms(x.receivedAt) };
  });
});

export type StockRow = { id: string; productId: string; colour: string; size: string; stock: number; updatedAt: number };

export const listInventory = cache(async (): Promise<StockRow[]> => {
  const snap = await db().collection("inventory").limit(1000).get();
  return snap.docs
    .map((d) => {
      const x = d.data();
      const [productId = "", colour = "-", size = "-"] = d.id.split("__");
      return { id: d.id, productId: String(x.productId ?? productId), colour: String(x.colour ?? colour), size: String(x.size ?? size), stock: Number(x.stock ?? 0), updatedAt: ms(x.updatedAt) };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
});

export type SystemEvent = { id: string; kind: string; level: "info" | "warn" | "error"; summary: string; detail: Record<string, unknown>; at: number };

export const listSystemEvents = cache(async (limit = 500): Promise<SystemEvent[]> => {
  const snap = await db().collection("systemEvents").orderBy("at", "desc").limit(limit).get();
  return snap.docs.map((d) => {
    const x = d.data();
    const level = x.level === "warn" || x.level === "error" ? x.level : "info";
    return { id: d.id, kind: String(x.kind ?? ""), level, summary: String(x.summary ?? ""), detail: (x.detail ?? {}) as Record<string, unknown>, at: ms(x.at) };
  });
});

export type AuditRow = { id: string; actor: string; action: string; detail: string; place: string; browser: string; at: number };

export const listAudit = cache(async (limit = 300): Promise<AuditRow[]> => {
  const snap = await db().collection("adminAudit").orderBy("at", "desc").limit(limit).get();
  return snap.docs.map((d) => {
    const x = d.data();
    return { id: d.id, actor: String(x.actor ?? ""), action: String(x.action ?? ""), detail: String(x.detail ?? ""), place: String(x.place ?? ""), browser: String(x.browser ?? ""), at: ms(x.at) };
  });
});

export type SessionRow = { id: string; email: string; browser: string; place: string; createdAt: number; lastSeenAt: number; expiresAt: number };
export type DeviceRow = { id: string; email: string; browser: string; place: string; createdAt: number; lastUsedAt: number; expiresAt: number };
export type LockRow = { id: string; email: string | null; until: number };

export async function listSecurity(): Promise<{ sessions: SessionRow[]; devices: DeviceRow[]; locks: LockRow[] }> {
  const now = Date.now();
  const [s, d, l] = await Promise.all([
    db().collection("adminSessions").limit(200).get(),
    db().collection("adminDevices").limit(200).get(),
    db().collection("adminLocks").limit(200).get(),
  ]);
  const str = (v: unknown) => String(v ?? "");
  const num = (v: unknown) => Number(v ?? 0);
  return {
    sessions: s.docs
      .map((x) => ({ id: x.id, email: str(x.get("email")), browser: str(x.get("browser")), place: str(x.get("place")), createdAt: num(x.get("createdAt")), lastSeenAt: num(x.get("lastSeenAt")), expiresAt: num(x.get("expiresAt")) }))
      .filter((x) => x.expiresAt > now)
      .sort((a, b) => b.lastSeenAt - a.lastSeenAt),
    devices: d.docs
      .map((x) => ({ id: x.id, email: str(x.get("email")), browser: str(x.get("browser")), place: str(x.get("place")), createdAt: num(x.get("createdAt")), lastUsedAt: num(x.get("lastUsedAt")), expiresAt: num(x.get("expiresAt")) }))
      .filter((x) => x.expiresAt > now)
      .sort((a, b) => b.lastUsedAt - a.lastUsedAt),
    locks: l.docs.map((x) => ({ id: x.id, email: (x.get("email") as string | null) ?? null, until: num(x.get("until")) })).filter((x) => x.until > now),
  };
}

/* ---------- customers (built from orders) ---------- */

export type Customer = { email: string; name: string; phone: string; orders: number; paidOrders: number; spent: number; firstAt: number; lastAt: number; lastReference: string };

export function customersFrom(orders: AdminOrder[]): Customer[] {
  const by = new Map<string, Customer>();
  for (const o of orders) {
    const key = o.customer?.email?.toLowerCase();
    if (!key) continue;
    const c = by.get(key) ?? { email: key, name: o.customer.name, phone: o.customer.phone, orders: 0, paidOrders: 0, spent: 0, firstAt: o.createdAt, lastAt: 0, lastReference: o.reference };
    c.orders++;
    if (PAID_STATUSES.includes(o.status)) {
      c.paidOrders++;
      c.spent += o.total;
    }
    if (o.createdAt >= c.lastAt) {
      c.lastAt = o.createdAt;
      c.lastReference = o.reference;
      c.name = o.customer.name || c.name;
      c.phone = o.customer.phone || c.phone;
    }
    c.firstAt = Math.min(c.firstAt, o.createdAt);
    by.set(key, c);
  }
  return [...by.values()].sort((a, b) => b.lastAt - a.lastAt);
}

/* ---------- series for the charts ---------- */

const DAY = 86_400_000;

/** Lagos-time day key (yyyy-mm-dd) for a timestamp. */
export function dayKey(t: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date(t));
}

export type Point = { key: string; label: string; sub: string; value: number };

/** One point per day for the last `days` days (oldest first), summing `value(item)` for items on that day. */
export function dailySeries<T>(items: T[], at: (item: T) => number, days: number, value: (item: T) => number = () => 1, now = Date.now()): Point[] {
  const fmtDay = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", day: "numeric" });
  const fmtWeekday = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", weekday: "short" });
  const fmtMonth = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", month: "short" });
  const points: Point[] = [];
  const index = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) {
    const t = now - i * DAY;
    const key = dayKey(t);
    index.set(key, points.length);
    points.push({ key, label: fmtDay.format(t), sub: days <= 14 ? fmtWeekday.format(t) : fmtMonth.format(t), value: 0 });
  }
  for (const item of items) {
    const i = index.get(dayKey(at(item)));
    if (i !== undefined) points[i].value += value(item);
  }
  return points;
}
