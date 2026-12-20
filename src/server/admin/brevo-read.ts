/*
  Read-only Brevo data for the admin dashboard (REST, no SDK): the lists
  and their sign-ups, the transactional email log, and account credits.
  Each call returns { ok: false, reason } instead of throwing, so one
  Brevo hiccup never breaks an admin page. Without BREVO_API_KEY (local
  development) every call says so.
*/
import "server-only";
import { brevoApiKey } from "../env";

const API = "https://api.brevo.com/v3";

export type Result<T> = { ok: true; data: T } | { ok: false; reason: string };

async function get<T>(path: string): Promise<Result<T>> {
  const key = brevoApiKey();
  if (!key) return { ok: false, reason: "No Brevo API key on this server (BREVO_API_KEY)." };
  try {
    const res = await fetch(`${API}${path}`, { headers: { "api-key": key, accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!res.ok) return { ok: false, reason: `Brevo answered ${res.status}.` };
    return { ok: true, data: (await res.json()) as T };
  } catch (err) {
    console.error("[admin] brevo read failed", path, err);
    return { ok: false, reason: "Brevo couldn't be reached." };
  }
}

/** The lists the site uses, by city (docs/backend/README.md §4). */
export const SITE_LISTS: { id: number; name: string; city: "Lagos" | "London"; kind: "newsletter" | "records" }[] = [
  { id: 3, name: "Lagos Newsletter", city: "Lagos", kind: "newsletter" },
  { id: 4, name: "London Newsletter", city: "London", kind: "newsletter" },
  { id: 5, name: "London – Waitlist", city: "London", kind: "newsletter" },
  { id: 8, name: "Lagos – Contact", city: "Lagos", kind: "records" },
  { id: 9, name: "London – Contact", city: "London", kind: "records" },
  { id: 10, name: "London – Stands", city: "London", kind: "records" },
];

export type BrevoList = { id: number; name: string; totalSubscribers: number; totalBlacklisted: number; uniqueSubscribers?: number };

export async function brevoLists(): Promise<Result<BrevoList[]>> {
  const r = await get<{ lists?: BrevoList[] }>("/contacts/lists?limit=50&offset=0&sort=desc");
  return r.ok ? { ok: true, data: r.data.lists ?? [] } : r;
}

export type BrevoContact = { id: number; email: string; emailBlacklisted: boolean; createdAt: string; modifiedAt: string; listIds: number[]; attributes: Record<string, unknown> };

export async function brevoListContacts(listId: number, limit = 50): Promise<Result<BrevoContact[]>> {
  if (!Number.isInteger(listId) || listId <= 0) return { ok: false, reason: "Unknown list." };
  const r = await get<{ contacts?: BrevoContact[] }>(`/contacts/lists/${listId}/contacts?limit=${Math.min(500, limit)}&offset=0&sort=desc`);
  return r.ok ? { ok: true, data: r.data.contacts ?? [] } : r;
}

export type BrevoEvent = { email: string; date: string; subject?: string; messageId?: string; event: string; reason?: string; tag?: string; from?: string };

/** Transactional email events (requests, delivered, opened, bounces, spam, blocked…) for the last `days` days. */
export async function brevoEmailEvents(days = 7, limit = 300): Promise<Result<BrevoEvent[]>> {
  const r = await get<{ events?: BrevoEvent[] }>(`/smtp/statistics/events?limit=${Math.min(2500, limit)}&offset=0&days=${Math.min(90, days)}&sort=desc`);
  return r.ok ? { ok: true, data: r.data.events ?? [] } : r;
}

export type BrevoReport = { requests: number; delivered: number; hardBounces: number; softBounces: number; clicks: number; uniqueClicks: number; opens: number; uniqueOpens: number; spamReports: number; blocked: number; invalid: number; unsubscribed: number };

export async function brevoEmailReport(days = 30): Promise<Result<BrevoReport>> {
  return get<BrevoReport>(`/smtp/statistics/aggregatedReport?days=${Math.min(90, days)}`);
}

export type BrevoAccount = { email: string; companyName?: string; plan: { type: string; credits: number; creditsType: string }[] };

export async function brevoAccount(): Promise<Result<BrevoAccount>> {
  return get<BrevoAccount>("/account");
}
