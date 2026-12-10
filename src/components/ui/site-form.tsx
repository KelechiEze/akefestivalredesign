"use client";

/*
  The site's forms (newsletter, waitlist, contact, stands). None is wired to
  a back end yet: submitting shows an on-screen note and sends nothing.
*/

import { useState } from "react";

/* ---------- generic form: confirms on screen ---------- */
export function SiteForm({ className, children }: { className?: string; children: React.ReactNode }) {
  const [msg, setMsg] = useState("");
  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const n = e.currentTarget.querySelector<HTMLInputElement>("input[type=text]")?.value.trim();
        setMsg(`Thanks${n ? `, ${n}` : ""}. This form isn't connected yet, so nothing was sent.`);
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
