/*
  One schema per form, built from the field names the forms use. Every field
  is trimmed and length-limited; unknown fields are dropped.
*/
import "server-only";
import { z } from "zod";
import { contactTopics } from "@/lib/site/pages";

/** One line of text: no line breaks or control characters (they're used in email subjects). */
const line = (label: string, max: number) =>
  z
    .string({ error: `Please enter your ${label}.` })
    .trim()
    .min(1, `Please enter your ${label}.`)
    .max(max, `Please keep your ${label} under ${max} characters.`)
    .regex(/^[^\p{Cc}]*$/u, `Please check your ${label}.`);

const email = z
  .string({ error: "Please enter your email." })
  .trim()
  .min(1, "Please enter your email.")
  .max(200, "That email address is too long.")
  .pipe(z.email("Please enter a valid email address."));

export const contactSchema = z.object({
  "c-name": line("name", 100),
  "c-email": email,
  "c-topic": z.enum(contactTopics as [string, ...string[]], { error: "Please choose what your message is about." }),
  "c-msg": z
    .string({ error: "Please write a message." })
    .trim()
    .min(1, "Please write a message.")
    .max(5000, "Please keep your message under 5,000 characters."),
});

export type ContactFields = z.infer<typeof contactSchema>;

/** The first error for each field, keyed by field name. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
