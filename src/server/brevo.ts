/*
  Sending email through Brevo's transactional API (REST, no SDK).

  Each email is either our coded HTML (htmlContent) or, when the team has
  built one in Brevo, a Brevo template (templateId + params). The same params
  are always sent, so a Brevo template can use {{ params.name }} etc.

  In development with no BREVO_API_KEY, the email is printed in the terminal.
*/
import "server-only";
import { brevoEnv } from "./env";

const SEND_URL = "https://api.brevo.com/v3/smtp/email";
export const SENDER_NAME = "Aké Arts & Book Festival";

export type Email = {
  to: { email: string; name?: string } | { email: string; name?: string }[];
  replyTo?: { email: string; name?: string };
  subject: string;
  html: string;
  text: string;
  params: Record<string, string>;
  /** Brevo template to use instead of the coded HTML. */
  templateId?: number;
};

export async function sendEmail(email: Email): Promise<void> {
  const { apiKey, senderEmail } = brevoEnv();
  const base = {
    sender: { name: SENDER_NAME, email: senderEmail },
    to: Array.isArray(email.to) ? email.to : [email.to],
    ...(email.replyTo ? { replyTo: email.replyTo } : {}),
    params: email.params,
  };
  const payload = email.templateId
    ? { ...base, templateId: email.templateId }
    : { ...base, subject: email.subject, htmlContent: email.html, textContent: email.text };

  if (!apiKey) {
    console.log(
      `\n[brevo] No BREVO_API_KEY: printing instead of sending\nTo: ${(Array.isArray(email.to) ? email.to : [email.to]).map((t) => t.email).join(", ")}\nSubject: ${email.subject}\n${email.templateId ? `Brevo template #${email.templateId}` : email.text}\n`,
    );
    return;
  }

  const res = await fetch(SEND_URL, {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Brevo send failed (${res.status}): ${(await res.text()).slice(0, 500)}`);
  }
}

const CONTACTS_URL = "https://api.brevo.com/v3/contacts";

/**
  Adds a person to Brevo lists, creating the contact or updating it if it
  already exists (e.g. a newsletter subscriber joining the waitlist).
  Someone who unsubscribed in Brevo stays unsubscribed.
  In development with no BREVO_API_KEY, prints instead.
*/
export async function addContactToLists(contact: { email: string; attributes: Record<string, string>; listIds: number[] }): Promise<void> {
  const { apiKey } = brevoEnv();
  if (!apiKey) {
    console.log(`\n[brevo] No BREVO_API_KEY: would add ${contact.email} to lists ${contact.listIds.join(", ")}\n`);
    return;
  }
  const res = await fetch(CONTACTS_URL, {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email: contact.email, attributes: contact.attributes, listIds: contact.listIds, updateEnabled: true }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Brevo contact failed (${res.status}): ${(await res.text()).slice(0, 500)}`);
  }
}
