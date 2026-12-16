"use client";

/*
  Footer: the giant "Aké" wordmark, and the back-to-top button.

  As the footer scrolls into view the letters drop in from above, slowly
  and one after another in reading order (A, then k, then é), settling with
  a soft bounce; the echo (two copies, orange then peach, swelling from the
  word's foot and blurring away) fades in once they have landed.

  Then a torch light sweeps across the word by itself, no pointer needed,
  lighting the letters warm where it passes. It is built for the GPU: a
  soft round window slides across the word while, inside it, a fully lit
  copy of the word slides the opposite way by the same amount, so the copy
  stays put and only the window seems to move. Both are plain transform
  animations with the same timing, so nothing is repainted per frame. It
  runs only while the wordmark is on screen.

  With reduced motion: no drop, no sweep, the letters rest fully lit.
*/
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const WORD = ["A", "k", "é"];
/** the drop: slow, one letter after another, a soft bounce on landing */
const DROP_GAP = 0.55;
const drop = { type: "spring" as const, duration: 1.6, bounce: 0.32 };
const LANDED = WORD.length * DROP_GAP + 0.8;

export function FooterMark() {
  const reduce = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    // the sweep runs only while the wordmark is on screen
    const io = new IntersectionObserver(
      ([e]) => {
        el.classList.toggle("on", e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = reduce || seen;
  const after = { delay: reduce ? 0 : LANDED, duration: 1 };
  return (
    <div ref={host} className="ft-mark" aria-hidden="true">
      <span className="ft-mark-in">
        {/* the echoes are built letter by letter, like the word, so they line up exactly */}
        <motion.span className="ft-echoes" initial={false} animate={{ opacity: show ? 1 : 0 }} transition={after}>
          {[1, 2].map((n) => (
            <span key={n} className={`ft-echo e${n}`}>
              {WORD.map((ch) => (
                <span key={ch} className="ft-l">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </motion.span>

        <span className="ft-word">
          {WORD.map((ch, i) => (
            <motion.span
              key={ch}
              className="ft-l"
              initial={reduce ? false : { y: "-115%", opacity: 0, rotate: -6 }}
              animate={show ? { y: "0%", opacity: 1, rotate: 0 } : undefined}
              transition={{ y: { ...drop, delay: i * DROP_GAP }, rotate: { ...drop, delay: i * DROP_GAP }, opacity: { duration: 0.6, delay: i * DROP_GAP } }}
            >
              <span className="ft-l-base">{ch}</span>
            </motion.span>
          ))}
        </span>

        {/* the torch: a window that moves, over a lit copy that moves back */}
        <motion.span className="ft-torch" initial={false} animate={{ opacity: show ? 1 : 0 }} transition={after}>
          <span className="ft-torch-win">
            <span className="ft-torch-word">
              {WORD.map((ch) => (
                <span key={ch} className="ft-l">
                  <span className="ft-l-lit">{ch}</span>
                </span>
              ))}
            </span>
          </span>
        </motion.span>
      </span>
    </div>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      className="ft-top-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
    >
      Back to top
      <span aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12">
          <path d="M6 11V1M2 5l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
