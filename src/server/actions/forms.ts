"use server";
/*
  Server Actions for the site's forms. Each one:
    1. checks the Cloudflare Turnstile token
    2. checks the honeypot (filled = bot: pretend success, save nothing)
    3. applies the rate limit (5 per form per hour per visitor)
    4. validates every field (zod)
    5. saves the submission to Firestore `submissions`
    6. emails office@ and the visitor through Brevo, after the reply is sent
  It returns only a success flag, a message and field errors.
*/
import "server-only";
import { headers } from "next/headers";
import { after } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../firebase";
import { brevoTemplateId, staffEmails } from "../env";
import { verifyTurnstile } from "../turnstile";
import { checkRateLimit } from "../rate-limit";
import { sendEmail } from "../brevo";
import { contactSchema, fieldErrors } from "../forms/schemas";
import { contactReply, contactStaffAlert, type ContactDetails } from "../email/templates";
import { HONEYPOT, type FormState } from "./form-state";

const GENERIC_ERROR = "Sorry, something went wrong and your message wasn't sent. Please try again in a moment, or email office@akefestival.org.";

async function visitorIp(): Promise<string | null> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;
}

function str(formData: FormData, key: string): string | null {
  const v = formData.get(key);
  return typeof v === "string" ? v : null;
}

export async function sendContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const at = Date.now();
  try {
    const ip = await visitorIp();

    // 1. bot check
    if (!(await verifyTurnstile(str(formData, "cf-turnstile-response"), ip))) {
      return { ok: false, at, message: "We couldn't confirm you're not a robot. Please wait a second and try again." };
    }

    // 2. honeypot
    if (str(formData, HONEYPOT)) {
      return { ok: true, at, message: "Thanks. We've got your message." };
    }

    // 3. validate (before counting, so typos don't use up the limit)
    const parsed = contactSchema.safeParse({
      "c-name": str(formData, "c-name"),
      "c-email": str(formData, "c-email"),
      "c-topic": str(formData, "c-topic"),
      "c-msg": str(formData, "c-msg"),
    });
    if (!parsed.success) {
      return { ok: false, at, message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) };
    }

    // 4. rate limit
    if (!(await checkRateLimit("contact", ip))) {
      return { ok: false, at, message: "You've sent a few messages already. Please try again in an hour, or email office@akefestival.org." };
    }

    // 5. save
    const fields = parsed.data;
    const ref = await db().collection("submissions").add({
      form: "contact",
      fields,
      email: fields["c-email"],
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    // 6. emails, after the visitor has their answer
    const details: ContactDetails = {
      name: fields["c-name"],
      email: fields["c-email"],
      topic: fields["c-topic"],
      message: fields["c-msg"],
      submissionId: ref.id,
      receivedAt: new Date(at),
    };
    after(() => sendContactEmails(details));

    const first = details.name.split(/\s+/)[0];
    return {
      ok: true,
      at,
      message: `Thanks, ${first}. We've got your message and sent a copy to ${details.email}.`,
      sent: { first, email: details.email },
    };
  } catch (err) {
    console.error("[forms] sendContact failed", err);
    return { ok: false, at, message: GENERIC_ERROR };
  }
}

async function sendContactEmails(c: ContactDetails): Promise<void> {
  const staff = contactStaffAlert(c);
  const reply = contactReply(c);
  const office = staffEmails();
  const results = await Promise.allSettled([
    sendEmail({
      to: office.map((email) => ({ email })),
      replyTo: { email: c.email, name: c.name },
      ...staff,
      templateId: brevoTemplateId("CONTACT_STAFF"),
    }),
    sendEmail({
      to: { email: c.email, name: c.name },
      replyTo: { email: office[0], name: "Aké Arts & Book Festival" },
      ...reply,
      templateId: brevoTemplateId("CONTACT_REPLY"),
    }),
  ]);
  for (const r of results) {
    if (r.status === "rejected") console.error(`[forms] contact email failed (submission ${c.submissionId})`, r.reason);
  }
}
