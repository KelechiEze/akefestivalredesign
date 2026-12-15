"use client";

/*
  The site's forms (newsletter, waitlist, contact, stands). None is wired to
  a back end yet: submitting sends nothing.

  On submit the form empties itself (form.reset(): typed text is cleared,
  radios go back to their first choice). By default a short on-screen note
  confirms it; a form that passes `onSent` (the newsletter) shows its own
  confirmation instead and gets the values that were typed.
*/

import { useState } from "react";

export type SentForm = { data: FormData; first: string };

/* ---------- generic form: confirms on screen, then clears ---------- */
export function SiteForm({ className, children, onSent }: { className?: string; children: React.ReactNode; onSent?: (sent: SentForm) => void }) {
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
