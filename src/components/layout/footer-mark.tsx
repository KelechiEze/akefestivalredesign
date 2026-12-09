"use client";

/*
  Footer: the giant "Aké" wordmark, and the back-to-top button.

  The wordmark rests in a faint top-lit fill, with an echo pulsing out of it:
  two copies, orange then peach, swell gently from the word's foot and blur
  away, half a cycle apart. Under the
  pointer it comes alive: a warm light fills the letters around the cursor,
  and each letter rises and leans toward the pointer the closer it is, on
  springs, settling back when the pointer leaves. On touch screens the letters
  rest filled with the warm light instead.
*/
import { motion, useReducedMotion, useSpring, type MotionValue } from "motion/react";
import { useRef } from "react";

const WORD = ["A", "k", "é"];
const spring = { stiffness: 220, damping: 18, mass: 0.6 };

function useLetter() {
  return { y: useSpring(0, spring), rotate: useSpring(0, spring), scale: useSpring(1, spring) };
}

export function FooterMark() {
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  // one set of springs per letter (the word is fixed, so the hook order is too)
  const l0 = useLetter();
  const l1 = useLetter();
  const l2 = useLetter();
  const letters = [l0, l1, l2];

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const host = e.currentTarget;
    host.style.setProperty("--lit", "1");
    refs.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      // where the light sits, in this letter's own box
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      if (reduce) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const reach = r.width * 1.3;
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / reach);
      letters[i].y.set(-near * r.height * 0.09);
      letters[i].rotate.set(Math.max(-1, Math.min(1, dx / reach)) * near * 7);
      letters[i].scale.set(1 + near * 0.04);
    });
  };
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--lit", "0");
    letters.forEach((l) => {
      l.y.set(0);
      l.rotate.set(0);
      l.scale.set(1);
    });
  };

  return (
    <div className="ft-mark" onPointerMove={move} onPointerLeave={leave} aria-hidden="true">
      <span className="ft-mark-in">
        {/* the echoes are built letter by letter, like the word, so they line up exactly */}
        {[1, 2].map((n) => (
          <span key={n} className={`ft-echo e${n}`}>
            {WORD.map((ch) => (
              <span key={ch} className="ft-l">
                {ch}
              </span>
            ))}
          </span>
        ))}
        <span className="ft-word">
          {WORD.map((ch, i) => (
            <Letter key={ch} ch={ch} l={letters[i]} setRef={(el) => (refs.current[i] = el)} />
          ))}
        </span>
      </span>
    </div>
  );
}

function Letter({
  ch,
  l,
  setRef,
}: {
  ch: string;
  l: { y: MotionValue<number>; rotate: MotionValue<number>; scale: MotionValue<number> };
  setRef: (el: HTMLSpanElement | null) => void;
}) {
  return (
    <motion.span ref={setRef} className="ft-l" style={{ y: l.y, rotate: l.rotate, scale: l.scale }}>
      <span className="ft-l-base">{ch}</span>
      <span className="ft-l-lit">{ch}</span>
    </motion.span>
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
