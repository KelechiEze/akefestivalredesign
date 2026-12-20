/*
  The steps every public form runs, in order:
    1. Cloudflare Turnstile token     (else: "please try again")
    2. honeypot                       (filled = bot: pretend success, save nothing)
    3. validate every field (zod)     (else: the field errors)
    4. rate limit, 5 per form/hour    (counted only for valid sends)
    5. save to Firestore `submissions`
    6. after the reply is sent: the visitor's confirmation, the office alert
       (forms that need a reply) and any extra step (e.g. a Brevo list)
  It returns only a success flag, a message and field errors.
*/
import "server-only";
import { headers } from "next/headers";
import { after } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import type { z } from "zod";
import { db } from "../firebase";
import { brevoTemplateId, staffEmails, type TemplateName } from "../env";
import { verifyTurnstile } from "../turnstile";
import { checkRateLimit } from "../rate-limit";
import { sendEmail } from "../brevo";
import type { BuiltEmail } from "../email/templates";
import { fieldErrors } from "./schemas";
import { HONEYPOT, type FormState } from "../actions/form-state";
import { logEvent } from "../admin/events";

export type FormName = "contact" | "vendors" | "waitlist";

type Saved<T> = { fields: T; submissionId: string; receivedAt: Date };

export type FormSpec<S extends z.ZodObject> = {
  form: FormName;
  schema: S;
  /** the field names to read from the form */
  keys: (keyof z.infer<S> & string)[];
  /** the email field's name */
  emailKey: keyof z.infer<S> & string;
  emails: (saved: Saved<z.infer<S>>) => {
    visitorName: string;
    reply: BuiltEmail;
    /** the office alert; leave out for forms nobody needs to answer (the waitlist) */
    staff?: BuiltEmail;
    templates: { reply: TemplateName; staff?: TemplateName };
  };
  /** an extra step after saving, e.g. adding the person to a Brevo list */
  afterSave?: (saved: Saved<z.infer<S>>) => Promise<void>;
  /** the thank-you, and who the "check your email" modal addresses */
  success: (fields: z.infer<S>) => { message: string; first: string; details: { label: string; value: string }[] };
  /** said when something breaks, e.g. "your message wasn't sent" */
  failure: string;
};

async function visitorIp(): Promise<string | null> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;
}

function str(formData: FormData, key: string): string | null {
  const v = formData.get(key);
  return typeof v === "string" ? v : null;
}

export async function runForm<S extends z.ZodObject>(spec: FormSpec<S>, formData: FormData): Promise<FormState> {
  const at = Date.now();
  try {
    const ip = await visitorIp();

    if (!(await verifyTurnstile(str(formData, "cf-turnstile-response"), ip))) {
      after(() => logEvent("spam.turnstile", `${spec.form} form: failed the bot check`, { form: spec.form }));
      return { ok: false, at, message: "We couldn't confirm you're not a robot. Please wait a second and try again." };
    }

    if (str(formData, HONEYPOT)) {
      after(() => logEvent("spam.honeypot", `${spec.form} form: bot filled the hidden field`, { form: spec.form }));
      return { ok: true, at, message: "Thanks. It's been sent." };
    }

    const raw = Object.fromEntries(spec.keys.map((k) => [k, str(formData, k)]));
    const parsed = spec.schema.safeParse(raw);
    if (!parsed.success) {
      return { ok: false, at, message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) };
    }

    if (!(await checkRateLimit(spec.form, ip))) {
      after(() => logEvent("spam.rate-limit", `${spec.form} form: too many sends from one visitor`, { form: spec.form }));
      return { ok: false, at, message: "You've sent this form a few times already. Please try again in an hour, or email office@akefestival.org." };
    }

    const fields = parsed.data as z.infer<S>;
    const email = String(fields[spec.emailKey]);
    const ref = await db().collection("submissions").add({
      form: spec.form,
      fields,
      email,
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    const saved = { fields, submissionId: ref.id, receivedAt: new Date(at) };
    after(async () => {
      await sendFormEmails(spec, saved, email);
      if (spec.afterSave) {
        await spec.afterSave(saved).catch((err) => console.error(`[forms] ${spec.form} extra step failed (submission ${saved.submissionId})`, err));
      }
    });

    const { message, first, details } = spec.success(fields);
    return { ok: true, at, message, sent: { first, email, details } };
  } catch (err) {
    console.error(`[forms] ${spec.form} failed`, err);
    return { ok: false, at, message: `Sorry, something went wrong and ${spec.failure}. Please try again in a moment, or email office@akefestival.org.` };
  }
}

async function sendFormEmails<S extends z.ZodObject>(spec: FormSpec<S>, saved: Saved<z.infer<S>>, email: string): Promise<void> {
  const { visitorName, staff, reply, templates } = spec.emails(saved);
  const office = staffEmails();
  const results = await Promise.allSettled([
    sendEmail({ to: { email, name: visitorName }, replyTo: { email: office[0], name: "Aké Arts & Book Festival" }, ...reply, templateId: brevoTemplateId(templates.reply) }),
    ...(staff
      ? [
          sendEmail({
            to: office.map((e) => ({ email: e })),
            replyTo: { email, name: visitorName },
            ...staff,
            templateId: templates.staff ? brevoTemplateId(templates.staff) : undefined,
          }),
        ]
      : []),
  ]);
  for (const r of results) {
    if (r.status === "rejected") {
      console.error(`[forms] ${spec.form} email failed (submission ${saved.submissionId})`, r.reason);
      await logEvent("email.failed", `${spec.form} form email failed`, { form: spec.form, submission: saved.submissionId, reason: String(r.reason).slice(0, 200) });
    }
  }
}
