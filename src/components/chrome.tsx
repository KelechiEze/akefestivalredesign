"use client";

import {
  AnimatePresence,
  animate,
  motion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./providers";
import { EASE } from "./motion-kit";

const BRAND = ["#B53A2F", "#F0782F", "#D68C37", "#505050"];

/* ------------------------------------------------------------------ */
/* Preloader: on white, the brand tiles assemble into the Aké diamond  */
/* while the counter runs; then the content fades and the white sheet  */
/* lifts upward to reveal the landing page.                            */
/* ------------------------------------------------------------------ */
export function Preloader() {
  const { setReady } = useApp();
  const [done, setDone] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = animate(0, 100, {
      duration: reduce ? 0.2 : 3.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;
      },
      onComplete: () => {
        setDone(true);
        // start the hero entrance as the sheet begins to lift
        setTimeout(() => setReady(true), reduce ? 0 : 380);
      },
    });
    return () => c.stop();
  }, [setReady]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          exit={{ pointerEvents: "none" }}
          transition={{ duration: 1.4 }}
        >
          {/* the white sheet that lifts away */}
          <motion.div
            className="absolute inset-0 bg-white"
            exit={{ borderBottomLeftRadius: "50% 12vh", borderBottomRightRadius: "50% 12vh", transform: "translate(0px, -100%)" }}
            transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="relative flex flex-col items-center gap-8"
            exit={{ opacity: 0, transform: "translate(0px, -30px)" }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="relative h-24 w-24">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute h-1/2 w-1/2"
                  style={{
                    background: BRAND[i],
                    left: i % 2 ? "50%" : 0,
                    top: i > 1 ? "50%" : 0,
                  }}
                  initial={{ borderRadius: "50%", transform: "rotate(180deg) scale(0)" }}
                  animate={{ borderRadius: "0%", transform: "rotate(0deg) scale(1)" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}
                />
              ))}
              <motion.div
                className="absolute inset-0"
                initial={{ transform: "rotate(0deg)" }}
                animate={{ transform: "rotate(45deg)" }}
                transition={{ duration: 0.8, delay: 1, ease: EASE }}
                style={{ boxShadow: "0 0 0 3px #fff inset" }}
              />
              <motion.div
                className="absolute inset-[-14px] rotate-45 border-2 border-[#F0782F]"
                initial={{ opacity: 0, transform: "rotate(45deg) scale(0.6)" }}
                animate={{ opacity: [0, 1, 0], transform: ["rotate(45deg) scale(0.6)", "rotate(45deg) scale(1)", "rotate(45deg) scale(1.35)"] }}
                transition={{ duration: 1.6, delay: 1.9, ease: "easeOut" }}
              />
            </div>
            <div className="font-mega overflow-hidden text-4xl tracking-[0.2em] text-[#B53A2F]">
              <motion.span
                className="inline-block"
                initial={{ transform: "translate(0px, 110%)" }}
                animate={{ transform: "translate(0px, 0px)" }}
                transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              >
                AKÉ
              </motion.span>
            </div>
            <div className="-mt-4 overflow-hidden">
              <motion.p
                className="font-display text-center text-sm tracking-[0.4em] text-[#D68C37] sm:text-base"
                initial={{ transform: "translateY(120%)", opacity: 0 }}
                animate={{ transform: "translateY(0%)", opacity: 1 }}
                transition={{ duration: 0.9, delay: 1.5, ease: EASE }}
              >
                NATIVE INTELLIGENCE · 19–21 NOV 2026
              </motion.p>
            </div>
            <div className="flex w-56 flex-col items-center">
              <span className="block h-[2px] w-full bg-[#505050]/10">
                <span
                  ref={barRef}
                  className="block h-full origin-left"
                  style={{ transform: "scaleX(0)", background: "linear-gradient(90deg,#B53A2F,#F0782F,#D68C37)" }}
                />
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Page progress bar — bound to the native ScrollTimeline (no JS/frame) */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  // pure CSS: animation-timeline: scroll(root) (see .page-progress)
  return (
    <div
      className="page-progress fixed inset-x-0 top-0 z-[80] h-[3px] origin-left"
      style={{ background: "linear-gradient(90deg,#B53A2F,#F0782F,#D68C37)" }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Floating "festival dust": three layers of dots, each painted ONCE as  */
/* a repeating background and slid upward on the compositor. Three      */
/* layers at different speeds give depth for the cost of three textures.*/
/* ------------------------------------------------------------------ */
const DUST_COLORS = ["255,255,255", "255,255,255", "255,255,255", "240,120,47", "214,140,55"];

function dustLayer(seed: number, count: number, size: number, alpha: number) {
  const r = (n: number) => (((seed * 7919 + n * 104729) % 233280) + 233280) % 233280 / 233280;
  const dots = Array.from({ length: count }, (_, i) => {
    const c = DUST_COLORS[i % DUST_COLORS.length];
    const s = (size * (0.6 + r(i * 3 + 1) * 0.8)).toFixed(2);
    const a = (alpha * (0.5 + r(i * 3 + 2) * 0.5)).toFixed(2);
    return `radial-gradient(circle at ${(r(i * 3) * 100).toFixed(1)}% ${(r(i * 3 + 7) * 100).toFixed(1)}%, rgba(${c},${a}) ${s}px, transparent ${(+s + 0.8).toFixed(2)}px)`;
  });
  return dots.join(",");
}
// one layer, mixed dot sizes: a single compositor texture for the whole effect
const DUST = [{ bg: [dustLayer(1, 22, 1.1, 0.7), dustLayer(2, 14, 1.7, 0.75), dustLayer(3, 8, 2.3, 0.8)].join(","), dur: "44s" }];

export function Particles({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none overflow-hidden ${className ?? ""}`} aria-hidden>
      {DUST.map((l, i) => (
        <div
          key={i}
          className="anim absolute inset-x-0 top-0 h-[200%]"
          style={{
            backgroundImage: l.bg,
            backgroundSize: "100% 50%",
            backgroundRepeat: "repeat-y",
            animation: `ake-dust ${l.dur} linear infinite`,
          }}
        />
      ))}
    </div>
  );
}
