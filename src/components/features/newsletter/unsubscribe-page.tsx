"use client";

/*
  /newsletter/unsubscribe: where the link at the foot of every newsletter
  lands, and where the welcome modal points.

  1  the form    the email to take off the list, and an optional reason
  2  done        "You've been unsubscribed", with the email, and a way back
                 for anyone who clicked by mistake (the sign-up form opens
                 in place)

  Front end only for now: nothing is sent. Once the email service is
  connected, the link in each email carries a signed token for that
  subscriber, so one click unsubscribes them (no typing); this form stays as
  the fallback for anyone who arrives without one.
*/
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Link from "@/components/shared/site-link";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import { routes } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
const REASONS = ["Too many emails", "Not relevant to me", "I never signed up", "Something else"];

export function UnsubscribePage() {
  const [done, setDone] = useState<string | null>(null);
  const [again, setAgain] = useState(false);

  return (
    <div className="pg nl-page">
      <section className="nl-un" aria-labelledby="nl-un-t">
        <AnimatePresence mode="wait" initial={false}>
          {done === null ? (
            <motion.div key="form" className="nl-un-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}>
              <p className="nl-eyebrow">Aké newsletter</p>
              <h1 id="nl-un-t">Unsubscribe</h1>
              <p className="nl-lede">Enter your email and we&rsquo;ll stop sending you the Aké newsletter. Sorry to see you go.</p>
              <form
                className="nl-un-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const email = String(new FormData(form).get("email") ?? "").trim();
                  form.reset();
                  setDone(email);
                }}
              >
                <label className="nl-un-field">
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
                </label>
                <fieldset className="nl-un-why">
                  <legend>Tell us why (optional)</legend>
                  {REASONS.map((r) => (
                    <label key={r}>
                      <input type="radio" name="reason" value={r} />
                      <span>{r}</span>
                    </label>
                  ))}
                </fieldset>
                <button className="nl-btn" type="submit">
                  Unsubscribe
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div key="done" className="nl-un-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
              <span className="nl-mark sm" aria-hidden="true">
                <svg viewBox="0 0 20 20" width="22" height="22">
                  <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className="nl-eyebrow">Aké newsletter</p>
              <h1 id="nl-un-t" role="status">
                You&rsquo;ve been unsubscribed
              </h1>
              <p className="nl-lede">
                {done ? (
                  <>
                    <b className="nl-email">{done}</b> won&rsquo;t get the Aké newsletter any more.
                  </>
                ) : (
                  "You won't get the Aké newsletter any more."
                )}{" "}
                You can still follow the festival on our News page.
              </p>
              <div className="nl-btns">
                <Link className="nl-btn" href={routes.news}>
                  Go to News
                </Link>
                {!again && (
                  <button type="button" className="nl-btn ghost" onClick={() => setAgain(true)}>
                    Unsubscribed by mistake? Sign up again
                  </button>
                )}
              </div>
              <AnimatePresence>
                {again && (
                  <motion.div className="nl-un-again pg-light" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={{ duration: 0.45, ease }}>
                    <NewsletterForm id="nl-again" className="ft-form nl-again-form" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
