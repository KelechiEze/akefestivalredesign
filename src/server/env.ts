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
export type TemplateName = "CONTACT_REPLY" | "CONTACT_STAFF" | "STAND_REPLY" | "STAND_STAFF" | "WAITLIST_REPLY";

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
