"use client";

/*
  The newsletter welcome modal, opened after "Sign up".

  A native <dialog> shown with showModal(): it sits above everything (the top
  layer), traps focus, closes on Esc, on the close buttons or on a click on
  the backdrop, and gives focus back to the page. The page behind does not
  scroll while it is open.

  What it says, top to bottom:
    the mark      an envelope with a tick that draws itself
    the welcome   "You're on the list, Ada." and what they signed up for
    next steps    1 the welcome email (and to check spam if it isn't there)
                  2 what the newsletter carries
                  3 how to leave: the link in every email, or the
                    unsubscribe page
    the buttons   Read the latest news · Done

  Colours follow the page: red on Lagos pages, blue on London pages (the
  dialog sits inside the page tree, so it inherits --acc).
*/
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import Link from "@/components/shared/site-link";
import { routes } from "@/lib/site";

export type Signup = { first: string; email: string; city: "Lagos" | "London" | "Both" };

const ease = [0.22, 1, 0.36, 1] as const;
const about = (c: Signup["city"]) => (c === "Both" ? "Aké Lagos and Aké London" : `Aké ${c}`);

export function NewsletterModal({ signup, onClose }: { signup: Signup | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (signup && !d.open) d.showModal();
    if (!signup && d.open) d.close();
  }, [signup]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="nl-modal"
      aria-labelledby="nl-modal-t"
      aria-describedby="nl-modal-d"
      onClose={onClose}
      onClick={(e) => {
        /* a click on the backdrop (outside the card) closes it */
        if (e.target === e.currentTarget) close();
      }}
    >
      {signup && (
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

            <p className="nl-eyebrow">Aké newsletter</p>
            <h2 id="nl-modal-t">
              You&rsquo;re on the list{signup.first ? `, ${signup.first}` : ""}.
            </h2>
            <p id="nl-modal-d" className="nl-lede">
              Thank you for signing up. We&rsquo;ll send news about <b>{about(signup.city)}</b>
              {signup.email && (
                <>
                  {" "}
                  to <b className="nl-email">{signup.email}</b>
                </>
              )}
              .
            </p>
          </div>

          <ol className="nl-steps">
            <motion.li initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.5, ease }}>
              <span className="nl-n">1</span>
              <div>
                <b>Look out for our welcome email</b>
                <p>If it isn&rsquo;t in your inbox, check your spam or promotions folder and mark us as safe, so the next one finds you.</p>
              </div>
            </motion.li>
            <motion.li initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.5, ease }}>
              <span className="nl-n">2</span>
              <div>
                <b>What you&rsquo;ll get</b>
                <p>New stories from our News page, guest and programme announcements, and ticket news.</p>
              </div>
            </motion.li>
            <motion.li initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.5, ease }}>
              <span className="nl-n">3</span>
              <div>
                <b>Leave whenever you like</b>
                <p>
                  Every email has an unsubscribe link at the bottom: one click and you&rsquo;re off the list. You can also{" "}
                  <Link href={routes.unsubscribe} onClick={close}>
                    unsubscribe here
                  </Link>
                  .
                </p>
              </div>
            </motion.li>
          </ol>

          <div className="nl-btns">
            <Link className="nl-btn" href={routes.news} onClick={close}>
              Read the latest news
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <button type="button" className="nl-btn ghost" onClick={close} autoFocus>
              Done
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
