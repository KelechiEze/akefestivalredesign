/*
  Backend settings, read from environment variables (Vercel project settings,
  or .env.local on a developer's machine, which git ignores).

  Each group is read when it is first used and fails loudly if a value is
  missing, so a misconfigured deploy errors on the server instead of quietly
  doing the wrong thing. Values never leave the server.
*/
import "server-only";

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Set it in Vercel (or .env.local for local development).`,
    );
  }
  return value;
}

/** Public URL of the site, e.g. https://akefestival.org (no trailing slash). */
export function siteUrl(): string {
  const url = new URL(required("SITE_URL"));
  if (url.protocol !== "https:" && url.hostname !== "localhost") {
    throw new Error("SITE_URL must use https.");
  }
  return url.origin;
}

/** Service-account credentials for the Firebase Admin SDK. */
export function firebaseEnv() {
  return {
    projectId: required("FIREBASE_PROJECT_ID"),
    clientEmail: required("FIREBASE_CLIENT_EMAIL"),
    // stored on one line in Vercel, with the key's line breaks written as \n
    privateKey: required("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n"),
  };
}

function optional(name: string): string | undefined {
  return process.env[name]?.trim() || undefined;
}

const PUBLIC_FALLBACK_URL = "https://akefestivalredesign.vercel.app";

/**
  Base URL for links and images inside emails. An email app can't load
  images from localhost, so a missing or local SITE_URL falls back to the
  public Vercel address.
*/
export function emailBaseUrl(): string {
  const raw = optional("SITE_URL");
  if (!raw) return PUBLIC_FALLBACK_URL;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return PUBLIC_FALLBACK_URL;
    return url.origin;
  } catch {
    return PUBLIC_FALLBACK_URL;
  }
}

/** Brevo settings. Without an API key, development prints emails instead of sending. */
export function brevoEnv() {
  const apiKey = optional("BREVO_API_KEY");
  if (!apiKey && process.env.NODE_ENV === "production") required("BREVO_API_KEY");
  return { apiKey, senderEmail: required("BREVO_SENDER_EMAIL") };
}

/**
  Where form submissions are emailed (office@akefestival.org). Several
  addresses may be given, separated by commas; the first is the main one
  (used as the reply-to on emails to visitors).
*/
export function staffEmails(): string[] {
  const list = required("STAFF_NOTIFY_EMAIL")
    .split(/[,;\s]+/)
    .map((e) => e.trim())
    .filter(Boolean);
  for (const e of list) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error("STAFF_NOTIFY_EMAIL has an address that isn't valid.");
  }
  return list;
}

/** Random string mixed into visitor-IP hashes for the rate limit. */
export function rateLimitSalt(): string {
  return required("RATE_LIMIT_SALT");
}

/** Cloudflare Turnstile secret (server side of the bot check). */
export function turnstileSecret(): string {
  return required("TURNSTILE_SECRET_KEY");
}

/**
  Optional Brevo template ID for an email, e.g. BREVO_TEMPLATE_CONTACT_REPLY=12.
  When set, Brevo's template is used instead of the coded one.
*/
export type TemplateName = "CONTACT_REPLY" | "CONTACT_STAFF" | "STAND_REPLY" | "STAND_STAFF" | "WAITLIST_REPLY" | "ORDER_RECEIPT" | "ORDER_STAFF" | "ORDER_FAILED" | "ORDER_REMINDER" | "ORDER_CANCELLED" | "ORDER_SHIPPED" | "ORDER_READY" | "ORDER_REFUNDED";

export function brevoTemplateId(name: TemplateName): number | undefined {
  const raw = optional(`BREVO_TEMPLATE_${name}`);
  if (!raw) return undefined;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) throw new Error(`BREVO_TEMPLATE_${name} must be a Brevo template number.`);
  return id;
}

/**
  Brevo lists that form entries are filed into, by city (Brevo folders
  "Aké Lagos" and "Aké London"):
    BREVO_LIST_LAGOS_CONTACT   8   Aké Lagos – Contact
    BREVO_LIST_LONDON_CONTACT  9   Aké London – Contact
    BREVO_LIST_LONDON_STANDS  10   Aké London – Stands
    BREVO_LIST_WAITLIST        5   Aké London – Waitlist
*/
export type FormList = "BREVO_LIST_LAGOS_CONTACT" | "BREVO_LIST_LONDON_CONTACT" | "BREVO_LIST_LONDON_STANDS" | "BREVO_LIST_WAITLIST";

export function brevoList(name: FormList): number {
  const id = Number(required(name));
  if (!Number.isInteger(id) || id <= 0) throw new Error(`${name} must be a Brevo list number.`);
  return id;
}

/**
  Paystack secret key (sk_test_… until go-live, then sk_live_…). A live key
  outside Production, or a test key in Production, is refused, so real
  money can't be taken from a Preview and test payments can't reach the
  live site. VERCEL_ENV is "production" only on the live deployment.
*/
export function paystackSecret(): string {
  const key = required("PAYSTACK_SECRET_KEY");
  const live = key.startsWith("sk_live_");
  if (!live && !key.startsWith("sk_test_")) throw new Error("PAYSTACK_SECRET_KEY must start with sk_test_ or sk_live_.");
  const productionSite = process.env.VERCEL_ENV === "production";
  if (live && !productionSite) throw new Error("A live Paystack key is only allowed on the production site.");
  if (!live && productionSite && process.env.PAYSTACK_ALLOW_TEST_IN_PRODUCTION !== "1") {
    throw new Error("The production site needs the live Paystack key (sk_live_…).");
  }
  return key;
}

/**
  Public address of the site for links people are sent back to (Paystack's
  return page). SITE_URL when it's set; otherwise, in development, the
  address the page was opened on (http://localhost:3000); otherwise the
  public Vercel address.
*/
export function siteOrigin(requestHost: string | null): string {
  const raw = optional("SITE_URL");
  if (raw) {
    try {
      return new URL(raw).origin;
    } catch {
      /* fall through */
    }
  }
  if (process.env.NODE_ENV !== "production" && requestHost && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(requestHost)) {
    return `http://${requestHost}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return PUBLIC_FALLBACK_URL;
}

/** Secret Vercel sends with its scheduled jobs (Authorization: Bearer …). */
export function cronSecret(): string | undefined {
  return optional("CRON_SECRET");
}

/** True while the site uses Paystack's test key: order emails are marked [TEST]. */
export function paystackTestMode(): boolean {
  return (optional("PAYSTACK_SECRET_KEY") ?? "sk_test_").startsWith("sk_test_");
}

/**
  How long an unpaid order waits before the reminder (2 hours) and before
  it's cancelled (24 hours), in milliseconds. ORDER_REMINDER_AFTER_MIN and
  ORDER_CANCEL_AFTER_MIN can shorten them for testing, but never on the
  live site.
*/
export function orderTimings(): { reminderMs: number; cancelMs: number } {
  const minutes = (name: string, fallback: number) => {
    if (process.env.VERCEL_ENV === "production") return fallback;
    const n = Number(optional(name));
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  return { reminderMs: minutes("ORDER_REMINDER_AFTER_MIN", 120) * 60_000, cancelMs: minutes("ORDER_CANCEL_AFTER_MIN", 24 * 60) * 60_000 };
}

/* ---------- admin dashboard (backend plan, Phase 4) ---------- */

/** Letters, digits, - and _, 32 to 128 long. Shared with src/proxy.ts (which can't import server-only code). */
export const ADMIN_PATH_RE = /^[A-Za-z0-9_-]{32,128}$/;

/**
  The secret admin address: the admin opens at /<ADMIN_PATH>. Null when it's
  missing or too short, which switches the admin off.
*/
export function adminPath(): string | null {
  const raw = optional("ADMIN_PATH");
  return raw && ADMIN_PATH_RE.test(raw) ? raw : null;
}

/** The admin's base URL path, e.g. "/3f9c…". Throws when the admin is switched off. */
export function adminBase(): string {
  const p = adminPath();
  if (!p) throw new Error("ADMIN_PATH is missing or shorter than 32 characters: the admin is switched off.");
  return `/${p}`;
}

const DEFAULT_ADMINS = ["office@akefestival.org", "kelechieze2000@gmail.com"];

/** Who may sign in to the admin (lower case). */
export function adminEmails(): string[] {
  const raw = optional("ADMIN_EMAILS");
  const list = (raw ? raw.split(/[,;\s]+/) : DEFAULT_ADMINS).map((e) => e.trim().toLowerCase()).filter(Boolean);
  for (const e of list) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error("ADMIN_EMAILS has an address that isn't valid.");
  }
  return list;
}

/** Key for hashing admin codes and tokens. Changing it signs everyone out. */
export function adminSecret(): string {
  const s = required("ADMIN_SECRET");
  if (s.length < 32) throw new Error("ADMIN_SECRET must be at least 32 characters.");
  return s;
}

/** ADMIN_LOCKDOWN=1 refuses every admin sign-in. */
export function adminLockdown(): boolean {
  return optional("ADMIN_LOCKDOWN") === "1";
}

/** Brevo API key, for reading lists and the send log in the admin (undefined in development without one). */
export function brevoApiKey(): string | undefined {
  return optional("BREVO_API_KEY");
}
