"use client";

/*
  The site's forms (newsletter, waitlist, contact, stands).

  A form's result is always shown in a modal, never as a line under the form:

    sent            the "check your email" modal (FormSentModal)
    didn't go       the notice modal (FormNoticeModal): bot check failed, sent
    through         too often, or something broke on the server
    a field to fix  no modal: the note stays red under that field and the
                    first such field gets the focus

  With an `action` (a Server Action from src/server/actions/forms.ts) the form
  really sends: a hidden honeypot field and the Turnstile bot check go along,
  and the button shows it's busy. Fields are kept on a problem and cleared on
  success.

  Without an `action` (the newsletter, not connected yet) the form empties
  itself and hands what was typed to `onSent`, which opens the form's own
  modal.
*/

import { createContext, startTransition, useActionState, useContext, useEffect, useRef, useState } from "react";
import { HONEYPOT, initialFormState, type FormState } from "@/server/actions/form-state";
import { Turnstile } from "./turnstile";
import { FormSentModal, type Sent, type SentVariant } from "./form-sent-modal";
import { FormNoticeModal, type Notice } from "./form-notice-modal";

export type SentForm = { data: FormData; first: string };
type Action = (prev: FormState, data: FormData) => Promise<FormState>;

/* ---------- what fields and the button read from their form ---------- */
const FormContext = createContext<{ errors: Record<string, string>; pending: boolean }>({ errors: {}, pending: false });

export function useFormFeedback() {
  return useContext(FormContext);
}

/** The server's message for one field, if any. */
export function FieldError({ name }: { name: string }) {
  const { errors } = useFormFeedback();
  if (!errors[name]) return null;
  return (
    <span className="ft-err" id={`${name}-err`} role="alert">
      {errors[name]}
    </span>
  );
}

/* ---------- generic form ---------- */
export function SiteForm({
  className,
  children,
  onSent,
  action,
  sentVariant = "contact",
}: {
  className?: string;
  children: React.ReactNode;
  onSent?: (sent: SentForm) => void;
  action?: Action;
  /** Which "check your email" modal opens after a real send. */
  sentVariant?: SentVariant;
}) {
  if (action)
    return (
      <ConnectedForm className={className} action={action} sentVariant={sentVariant}>
        {children}
      </ConnectedForm>
    );
  if (!onSent) throw new Error("SiteForm needs either an action or onSent.");
  return (
    <LocalForm className={className} onSent={onSent}>
      {children}
    </LocalForm>
  );
}

function ConnectedForm({
  className,
  children,
  action,
  sentVariant,
}: {
  className?: string;
  children: React.ReactNode;
  action: Action;
  sentVariant: SentVariant;
}) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const ref = useRef<HTMLFormElement>(null);
  // each modal shows for the latest reply until it is closed
  const [closedAt, setClosedAt] = useState<number | undefined>();
  const open = state.at !== undefined && state.at !== closedAt;
  const hasFieldErrors = !!state.errors && Object.keys(state.errors).length > 0;
  const sent: Sent | null = open && state.ok && state.sent ? state.sent : null;
  const notice: Notice | null =
    open && !state.ok && !hasFieldErrors && state.message ? { tone: "problem", title: "That didn't go through", message: state.message } : null;

  useEffect(() => {
    if (state.ok) ref.current?.reset();
    // a field to fix: take the person to the first one
    else if (hasFieldErrors) {
      const form = ref.current;
      const firstName = Object.keys(state.errors ?? {})[0];
      const field =
        form?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? (firstName ? form?.querySelector<HTMLElement>(`[name="${CSS.escape(firstName)}"]`) : null);
      field?.focus();
    }
  }, [state, hasFieldErrors]);

  return (
    <FormContext.Provider value={{ errors: state.errors ?? {}, pending }}>
      <form
        ref={ref}
        className={className}
        aria-busy={pending}
        onSubmit={(e) => {
          // send without React's automatic reset, so fields stay on an error
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          startTransition(() => formAction(data));
        }}
      >
        <div className="ft-hp" aria-hidden="true">
          <label>
            Leave this empty
            <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {children}
        <Turnstile resetKey={state.at} />
      </form>
      <FormSentModal sent={sent} variant={sentVariant} onClose={() => setClosedAt(state.at)} />
      <FormNoticeModal notice={notice} onClose={() => setClosedAt(state.at)} />
    </FormContext.Provider>
  );
}

function LocalForm({ className, children, onSent }: { className?: string; children: React.ReactNode; onSent: (sent: SentForm) => void }) {
  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const first = form.querySelector<HTMLInputElement>("input[type=text]")?.value.trim() ?? "";
        const data = new FormData(form);
        form.reset();
        onSent({ data, first });
      }}
    >
      {children}
    </form>
  );
}
