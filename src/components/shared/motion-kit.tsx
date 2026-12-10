"use client";

/*
  Shared pieces for the Aké Lagos page.

  EchoTitle  a heading with the hero's echo: two coloured copies grow out of
             the words and blur away, half a beat apart.
  Shutter    six white bands over the first screen of a dark section, tied to
             scroll. "v" columns lift away upward, left to right; "h" bands
             pull away to the right, top to bottom. Gone by the time the
             section's top reaches the top of the screen. Skipped with reduced
             motion.
  Reveal     content that rises and sharpens into place once on screen.
*/
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;
const inOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const BANDS = 6;

export function EchoTitle({
  children,
  id,
  as: Tag = "h2",
  className,
  e1 = "#f38a32",
  e2 = "#ad1f1f",
}: {
  children: string;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
  e1?: string;
  e2?: string;
}) {
  return (
    <Tag id={id} className={`lg-title${className ? ` ${className}` : ""}`} style={{ "--e1": e1, "--e2": e2 } as React.CSSProperties}>
      <span className="lv-echo" aria-hidden="true">
        {children}
      </span>
      <span className="lv-echo e2" aria-hidden="true">
        {children}
      </span>
      <span className="lg-crisp">{children}</span>
    </Tag>
  );
}

export function Shutter({ target, dir }: { target: React.RefObject<HTMLElement | null>; dir: "v" | "h" }) {
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({ target, offset: ["start end", "start start"] });
  if (reduce) return null;
  return (
    <div className={`lg-shutter ${dir}`} aria-hidden="true">
      {Array.from({ length: BANDS }, (_, i) => (dir === "v" ? <Column key={i} i={i} enter={enter} /> : <Band key={i} i={i} enter={enter} />))}
    </div>
  );
}

function Column({ i, enter }: { i: number; enter: MotionValue<number> }) {
  const start = 0.1 + i * 0.08;
  const scaleY = useTransform(enter, [start, Math.min(1, start + 0.4)], [1, 0], { clamp: true, ease: inOut });
  return <motion.span style={{ scaleY }} />;
}

function Band({ i, enter }: { i: number; enter: MotionValue<number> }) {
  const start = 0.06 + (i / BANDS) * 0.7;
  const scaleX = useTransform(enter, [start, Math.min(1, start + 0.3)], [1, 0], { clamp: true, ease: inOut });
  return <motion.span style={{ scaleX, top: `${(i * 100) / BANDS}%`, height: `calc(${100 / BANDS}% + 1px)` }} />;
}

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "p";
}) {
  const M = as === "li" ? motion.li : as === "p" ? motion.p : motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 34, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay, duration: 0.9, ease }}
    >
      {children}
    </M>
  );
}

/** A small pill label above a heading. */
export function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`lg-eyebrow${dark ? " inv" : ""}`}>
      <span>{children}</span>
    </p>
  );
}

export function Arrow({ out, up, back }: { out?: boolean; up?: boolean; back?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d={out ? "M3 11 11 3M5 3h6v6" : up ? "M7 13V2M3 6l4-4 4 4" : back ? "M13 7H2M6 3 2 7l4 4" : "M1 7h11M8 3l4 4-4 4"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
