"use client";

/*
  Aké Review back copies: "Your details", one question at a time.

  Full name → Email → Phone → Delivery → Delivery address (only for
  delivery in Nigeria or the UK) → Choose at least one issue. Each answer
  folds into a small chip above the question (tap it to go back and change
  it); a row of dots shows the way through. The last step holds the
  receipt, and the button to Ouida Books appears once an issue is chosen.

  Enter moves on. The order is not connected yet: paying shows a note.
*/

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { reviewIssues } from "@/lib/site";
import { Arrow } from "@/components/shared/motion-kit";

export const SHIP = {
  "Nigeria": "Delivery in Nigeria",
  "United Kingdom": "Delivery to the UK",
  "Collect at Aké Lagos": "Collect at Aké Lagos",
  "Collect at Aké London": "Collect at Aké London",
} as const;
export type Ship = keyof typeof SHIP;

type Key = "name" | "email" | "phone" | "del" | "addr" | "issues";
const ALL: Key[] = ["name", "email", "phone", "del", "addr", "issues"];

const spring = { type: "spring", stiffness: 380, damping: 30 } as const;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export function OrderSteps({ qty, onAsk }: { qty: number[]; onAsk: (asking: boolean) => void }) {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [del, setDel] = useState<Ship>("Nigeria");
  const [addr, setAddr] = useState("");
  const [msg, setMsg] = useState("");
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState(1);
  const input = useRef<HTMLInputElement & HTMLTextAreaElement>(null);

  const needsAddress = del === "Nigeria" || del === "United Kingdom";
  const steps = ALL.filter((k) => k !== "addr" || needsAddress);
  const step = steps[Math.min(at, steps.length - 1)];
  const last = at >= steps.length - 1;
  const n = qty.reduce((a, b) => a + b, 0);

  const ok: Record<Key, boolean> = {
    name: name.trim().length > 1,
    email: isEmail(email),
    phone: true,
    del: true,
    addr: addr.trim().length > 5,
    issues: n > 0,
  };
  const answer: Partial<Record<Key, string>> = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    del,
    addr: addr.trim().replace(/\s+/g, " "),
  };

  // the issue list on the left calls for attention while the last step waits for it
  useEffect(() => onAsk(step === "issues" && n === 0), [step, n, onAsk]);
  // focus the field as each question arrives
  useEffect(() => {
    const t = window.setTimeout(() => input.current?.focus({ preventScroll: true }), 320);
    return () => window.clearTimeout(t);
  }, [step]);

  const go = (i: number) => {
    if (i === at) return;
    setDir(i > at ? 1 : -1);
    setAt(Math.max(0, Math.min(i, steps.length - 1)));
  };
  const next = () => ok[step] && go(at + 1);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !(e.target instanceof HTMLTextAreaElement && e.shiftKey)) {
      e.preventDefault();
      next();
    }
  };

  const slide = {
    in: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: 46 * d, rotate: 1.5 * d, scale: 0.96, filter: "blur(6px)" }),
    on: { opacity: 1, x: 0, rotate: 0, scale: 1, filter: "blur(0px)", transition: { ...spring, filter: { duration: 0.3 } } },
    out: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: -36 * d, rotate: -1 * d, scale: 0.97, filter: "blur(4px)", transition: { duration: 0.22 } }),
  };

  return (
    <div className="rv-slip ft-form rv-steps" onKeyDown={onKey}>
      <p className="rv-step">
        <span>2</span> Your details
      </p>

      {/* the way through: each dot a question; the current one stretches */}
      <ol className="rv-dots" aria-hidden="true">
        {steps.map((k, i) => (
          <motion.li key={k} layout transition={spring} className={i < at ? "done" : i === at ? "on" : undefined}>
            {i < at && (
              <motion.svg viewBox="0 0 12 12" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring}>
                <motion.path d="M2.5 6.2 5 8.6 9.6 3.6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.1 }} />
              </motion.svg>
            )}
          </motion.li>
        ))}
      </ol>

      {/* answers so far, folded into chips */}
      <ul className="rv-done">
        <AnimatePresence initial={false}>
          {steps.slice(0, at).map((k, i) =>
            k === "issues" || !answer[k] ? null : (
              <motion.li
                key={k}
                layout
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0, transition: { ...spring, delay: 0.05 } }}
                exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.15 } }}
              >
                <button type="button" onClick={() => go(i)} title="Change">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2 5 8.6 9.6 3.6" />
                  </svg>
                  {answer[k]}
                </button>
              </motion.li>
            ),
          )}
        </AnimatePresence>
      </ul>

      {/* the question */}
      <div className="rv-qbox">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div key={step} className="rv-q" custom={dir} variants={slide} initial="in" animate="on" exit="out">
            {step === "name" && (
              <div className="ft-field">
                <label htmlFor="o-name">Full name</label>
                <input ref={input} id="o-name" autoComplete="name" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            )}
            {step === "email" && (
              <div className="ft-field">
                <label htmlFor="o-email">Email</label>
                <input ref={input} id="o-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            )}
            {step === "phone" && (
              <div className="ft-field">
                <label htmlFor="o-phone">Phone (for the courier)</label>
                <input ref={input} id="o-phone" type="tel" autoComplete="tel" placeholder="+234 or +44" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
            )}
            {step === "del" && (
              <fieldset className="ft-chips rv-del">
                <legend>Delivery</legend>
                {(Object.keys(SHIP) as Ship[]).map((o, i) => (
                  <motion.label key={o} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { ...spring, delay: 0.06 * i } }}>
                    <input
                      type="radio"
                      name="o-del"
                      value={o}
                      checked={del === o}
                      onChange={() => setDel(o)}
                      // a choice is an answer, even the one already picked: move on after a beat
                      onClick={() =>
                        window.setTimeout(() => {
                          setDir(1);
                          setAt((a) => a + 1);
                        }, 380)
                      }
                    />
                    <span>{o}</span>
                  </motion.label>
                ))}
              </fieldset>
            )}
            {step === "addr" && (
              <div className="ft-field rv-addr">
                <label htmlFor="o-addr">Delivery address</label>
                <textarea ref={input} id="o-addr" placeholder="Street, city, postcode" value={addr} onChange={(e) => setAddr(e.target.value)} />
              </div>
            )}
            {step === "issues" && (
              <div className="rv-receipt" aria-live="polite">
                {n ? (
                  <>
                    <ul>
                      <AnimatePresence initial={false}>
                        {reviewIssues.map((iss, k) =>
                          qty[k] ? (
                            <motion.li
                              key={iss.name}
                              layout
                              initial={{ opacity: 0, x: -14, scale: 0.96 }}
                              animate={{ opacity: 1, x: 0, scale: 1, transition: spring }}
                              exit={{ opacity: 0, x: 14, transition: { duration: 0.2 } }}
                            >
                              <span>{iss.name}</span>
                              <b>× {qty[k]}</b>
                            </motion.li>
                          ) : null,
                        )}
                      </AnimatePresence>
                    </ul>
                    <p className="rv-tot">
                      <span>
                        {n} cop{n > 1 ? "ies" : "y"}
                      </span>
                      <span>{SHIP[del]}</span>
                    </p>
                    <p className="rv-fine">Price and delivery cost shown on the Ouida Books page.</p>
                  </>
                ) : (
                  <motion.p className="rv-fine rv-ask" animate={reduce ? undefined : { x: [0, -4, 4, -2, 0] }} transition={{ duration: 0.5, delay: 0.3 }}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M10 8H3M6 4.5 2.5 8 6 11.5" />
                    </svg>
                    Choose at least one issue.
                  </motion.p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* back and next; on the last step, the way to pay */}
      <div className="rv-nav">
        <AnimatePresence initial={false}>
          {at > 0 && (
            <motion.button
              key="back"
              type="button"
              className="rv-navbtn back"
              aria-label="Back"
              onClick={() => go(at - 1)}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, transition: spring }}
              exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.15 } }}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence mode="popLayout" initial={false}>
          {!last ? (
            <motion.button
              key={`next-${ok[step]}`}
              type="button"
              className="rv-navbtn next"
              aria-label="Next"
              disabled={!ok[step]}
              onClick={next}
              initial={{ scale: ok[step] ? 0.8 : 1 }}
              animate={{ scale: 1, transition: { type: "spring", stiffness: 520, damping: 14 } }}
              exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.15 } }}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </motion.button>
          ) : n > 0 ? (
            <motion.button
              key="pay"
              className="ft-submit fx rv-pay"
              type="button"
              onClick={() =>
                setMsg("On the live site you would now go to Ouida Books to pay. This order form isn't connected yet, so nothing was sent.")
              }
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 420, damping: 18 } }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
            >
              Continue to Ouida Books to pay <Arrow out />
              <span className="rv-shine" aria-hidden="true" />
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {last && n > 0 && (
          <motion.p className="rv-fine" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            Your choice of issues goes with you, so you do not have to pick them again.
          </motion.p>
        )}
      </AnimatePresence>
      {msg && (
        <motion.div className="thanks" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          {msg}
        </motion.div>
      )}
    </div>
  );
}
