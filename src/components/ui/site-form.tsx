"use client";

/*
  The site's forms (newsletter, waitlist, contact, stands).

  With an `action` (a Server Action from src/server/actions/forms.ts) the form
  really sends: a hidden honeypot field and the Turnstile bot check go along,
  the button shows it's busy, then the server's thank-you or the field to fix
  appears. Fields are kept on an error and cleared on success, and the
  "check your email" modal (FormSentModal) opens.

  Without an `action` (forms not connected yet) the form empties itself and
  shows a short note; a form that passes `onSent` (the newsletter) shows its
  own confirmation instead and gets the values that were typed.
*/

import { createContext, startTransition, useActionState, useContext, useEffect, useRef, useState } from "react";
import { HONEYPOT, initialFormState, type FormState } from "@/server/actions/form-state";
import { Turnstile } from "./turnstile";
import { FormSentModal, type Sent, type SentVariant } from "./form-sent-modal";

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
  return <LocalForm className={className} onSent={onSent}>{children}</LocalForm>;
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
  // the modal shows for the latest successful reply until it is closed
  const [closedAt, setClosedAt] = useState<number | undefined>();
  const sent: Sent | null = state.ok && state.sent && state.at !== closedAt ? state.sent : null;

  useEffect(() => {
    if (state.ok) ref.current?.reset();
  }, [state]);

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
        {state.message && (
          <div className={`thanks${state.ok ? "" : " thanks-err"}`} role="status">
            {state.message}
          </div>
        )}
      </form>
      <FormSentModal sent={sent} variant={sentVariant} onClose={() => setClosedAt(state.at)} />
    </FormContext.Provider>
  );
}

function LocalForm({ className, children, onSent }: { className?: string; children: React.ReactNode; onSent?: (sent: SentForm) => void }) {
  const [msg, setMsg] = useState("");
  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const first = form.querySelector<HTMLInputElement>("input[type=text]")?.value.trim() ?? "";
        const data = new FormData(form);
        form.reset();
        if (onSent) {
          setMsg("");
          onSent({ data, first });
          return;
        }
        setMsg(`Thanks${first ? `, ${first}` : ""}. This form isn't connected yet, so nothing was sent.`);
      }}
    >
      {children}
      {msg && (
        <div className="thanks" role="status">
          {msg}
        </div>
      )}
    </form>
  );
}
