"use client";

/*
  The Elizabeth line, drawn as the page scrolls: the purple line grows from
  Paddington, each stop lights as the line reaches it, and a train runs along
  it to Woolwich, where the stop pulses in Aké orange. On phones the line runs
  down the screen instead of across it.
*/
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { elizabethLine } from "@/lib/site";

const N = elizabethLine.length;
const HOME = elizabethLine.indexOf("Woolwich");

export function LineJourney({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.45"] });
  const grow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  // the train stops at Woolwich (the track runs from 5% to 95% of the row)
  const stopAt = ((HOME + 0.5) / N - 0.05) / 0.9;
  const train = useTransform(scrollYProgress, [0, 1], ["0%", `${stopAt * 100}%`]);

  return (
    <div ref={ref} className={`ln ${className ?? ""}`}>
      <div className="ln-track" aria-hidden="true">
        <motion.span className="ln-fill" style={reduce ? undefined : { scaleX: grow }} />
        <motion.span className="ln-train" style={reduce ? { left: `${stopAt * 100}%` } : { left: train }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="3" width="14" height="14" rx="3" />
            <path d="M5 11h14M9 21l-2-4M15 21l2-4" />
            <circle cx="9" cy="14" r="0.6" fill="currentColor" />
            <circle cx="15" cy="14" r="0.6" fill="currentColor" />
          </svg>
        </motion.span>
      </div>
      <ol className="ln-stops">
        {elizabethLine.map((s, i) => (
          <Stop key={s} s={s} i={i} progress={scrollYProgress} still={!!reduce} />
        ))}
      </ol>
    </div>
  );
}

function Stop({ s, i, progress, still }: { s: string; i: number; progress: MotionValue<number>; still: boolean }) {
  const at = (i + 0.5) / N;
  const lit = useTransform(progress, [Math.max(0, at - 0.06), at], [0.25, 1]);
  const home = i === HOME;
  return (
    <motion.li className={home ? "home" : undefined} style={still ? undefined : { opacity: home ? 1 : lit }}>
      <i aria-hidden="true" />
      <span>{s}</span>
      {home && <em>Gateway House</em>}
    </motion.li>
  );
}
