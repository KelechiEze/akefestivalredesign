"use client";

/*
  The newsletter sign-up: first name, email, and Lagos / London / Both.
  Used in the footer, on the News page and on the unsubscribe page (the
  newsletter is built from the News stories).

  Front end only for now: nothing is sent. On "Sign up" the form clears and
  the welcome modal opens (NewsletterModal), which confirms who signed up and
  for what, says what happens next, and how to leave the list.

  When the email service is connected (Resend, Brevo as fallback), the submit
  becomes a server action: add the contact, send the welcome email with an
  unsubscribe link, then open this same modal on success, or show the error.
*/
import { useState } from "react";
import { NewsletterModal, type Signup } from "@/components/ui/newsletter-modal";
import { SiteForm } from "@/components/ui/site-form";

const CITIES = ["Lagos", "London", "Both"] as const;

export function NewsletterForm({ id = "n", className = "ft-form" }: { id?: string; className?: string }) {
  const [signup, setSignup] = useState<Signup | null>(null);
  return (
    <>
      <SiteForm
        className={className}
        onSent={({ data, first }) =>
          setSignup({
            first,
            email: String(data.get("email") ?? "").trim(),
            city: (String(data.get("city") ?? "Lagos") as Signup["city"]) || "Lagos",
          })
        }
      >
        <div className="ft-fields">
          <div className="ft-field">
            <label htmlFor={`${id}-first`}>First name</label>
            <input id={`${id}-first`} name="first" type="text" autoComplete="given-name" placeholder="Your first name" required />
          </div>
          <div className="ft-field">
            <label htmlFor={`${id}-email`}>Email</label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </div>
        </div>
        <div className="ft-row">
          <fieldset className="ft-chips">
            <legend>Send me news about</legend>
            {CITIES.map((c, i) => (
              <label key={c}>
                <input type="radio" name="city" value={c} defaultChecked={i === 0} />
                <span>{c}</span>
              </label>
            ))}
          </fieldset>
          <button className="ft-submit fx" type="submit">
            Sign up
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </SiteForm>
      <NewsletterModal signup={signup} onClose={() => setSignup(null)} />
    </>
  );
}
