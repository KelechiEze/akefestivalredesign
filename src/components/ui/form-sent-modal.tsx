"use client";

/*
  The "check your email" modal, opened after a form really sends (contact,
  and the other connected forms). Same look as the newsletter welcome modal
  (the nl-* styles in src/styles/pages/47-newsletter.css): a native <dialog>
  in the top layer that traps focus, closes on Esc, the buttons or a click on
  the backdrop, and follows the page colour (red Lagos, blue London).

    the mark     an envelope with a tick that draws itself
    the title    "Message sent, Ada." and the address the copy went to
    next steps   1 check your inbox (and spam)  2 when we reply  3 anything urgent
    the button   Done
*/
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export type Sent = { first: string; email: string };
export type SentCopy = {
  eyebrow: string;
  title: (first: string) => string;
  steps: { title: string; text: string }[];
};

const ease = [0.22, 1, 0.36, 1] as const;

export const contactSentCopy: SentCopy = {
  eyebrow: "Message sent",
  title: (first) => `Thank you${first ? `, ${first}` : ""}. Now check your email.`,
  steps: [
    {
      title: "Look for our email",
      text: "We've just sent you a copy of your message. If it isn't in your inbox in a few minutes, check your spam or promotions folder and mark us as safe.",
    },
    { title: "We'll reply to that address", text: "Someone from the Aké team reads every message and usually replies within a few working days." },
    { title: "Anything urgent?", text: "Write to office@akefestival.org and mention that you used the website form." },
  ],
};

export const standSentCopy: SentCopy = {
  eyebrow: "Stand application sent",
  title: (name) => `Thank you${name ? `, ${name}` : ""}. Now check your email.`,
  steps: [
    {
      title: "Look for our email",
      text: "We've sent a confirmation with a copy of your application. If it isn't in your inbox in a few minutes, check your spam or promotions folder and mark us as safe.",
    },
    { title: "What happens next", text: "The Aké London team will email you the stand price, size and set-up times, and confirm your place." },
    { title: "Questions before then?", text: "Write to office@akefestival.org and mention your business name." },
  ],
};

export const waitlistSentCopy: SentCopy = {
  eyebrow: "You're on the waitlist",
  title: (first) => `You're on the list${first ? `, ${first}` : ""}. Now check your email.`,
  steps: [
    {
      title: "Look for our email",
      text: "We've just sent you a confirmation. If it isn't in your inbox in a few minutes, check your spam or promotions folder and mark us as safe, so the line-up news finds you.",
    },
    { title: "What you'll hear about", text: "The line-up as soon as it's announced, and a reminder before early bird prices end." },
    { title: "Changed your mind?", text: "Reply to our email or write to office@akefestival.org and we'll take you off the list." },
  ],
};

export function FormSentModal({ sent, copy, onClose }: { sent: Sent | null; copy: SentCopy; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (sent && !d.open) d.showModal();
    if (!sent && d.open) d.close();
  }, [sent]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="nl-modal"
      aria-labelledby="fs-modal-t"
      aria-describedby="fs-modal-d"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {sent && (
        <div className="nl-card">
          <button type="button" className="nl-x" onClick={close} aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          <div className="nl-top">
            <span className="nl-mark" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="64" height="64">
                <motion.path
                  d="M10 20h44v28H10z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, ease }}
                />
                <motion.path
                  d="M10 20l22 16 22-16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.35, ease }}
                />
              </svg>
              <motion.span
                className="nl-tick"
                initial={reduce ? false : { scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 14, delay: 0.7 }}
              >
                <svg viewBox="0 0 20 20" width="20" height="20">
                  <motion.path
                    d="M5 10.5l3.2 3.2L15 7"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35, delay: 0.9, ease }}
                  />
                </svg>
              </motion.span>
            </span>

            <p className="nl-eyebrow">{copy.eyebrow}</p>
            <h2 id="fs-modal-t">{copy.title(sent.first)}</h2>
            <p id="fs-modal-d" className="nl-lede">
              We&rsquo;ve sent a confirmation to <b className="nl-email">{sent.email}</b>.
            </p>
          </div>

          <ol className="nl-steps">
            {copy.steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + i * 0.1, duration: 0.5, ease }}
              >
                <span className="nl-n">{i + 1}</span>
                <div>
                  <b>{s.title}</b>
                  <p>{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="nl-btns">
            <button type="button" className="nl-btn" onClick={close} autoFocus>
              Done
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
