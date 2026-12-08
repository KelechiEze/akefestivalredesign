"use client";

import {
  AnimatePresence,
  animate,
  motion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/layout/providers";
import { EASE } from "@/components/ui/motion-kit";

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
