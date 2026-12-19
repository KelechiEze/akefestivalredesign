/* What a form's Server Action returns to the page: never internal details. */
export type FormState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
  /** On a real send: who to address in the "check your email" modal. */
  sent?: { first: string; email: string; details: { label: string; value: string }[] };
  /** Changes on every reply, so the form can react (reset, refresh the bot check). */
  at?: number;
};

export const initialFormState: FormState = { ok: false };

/** Name of the hidden field real people leave empty. */
export const HONEYPOT = "website";
