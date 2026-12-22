"use client";

/*
  Shared pieces for the Aké Lagos page.

  EchoTitle  a heading with the hero's echo: two coloured copies grow out of
             the words and blur away, half a beat apart.
  Shutter    six white bands over the first screen of a dark section, tied to
             scroll. "v" columns lift away upward, left to right; "h" bands
             pull away to the right, top to bottom. Gone by the time the
             section's top reaches the top of the screen. Driven by a CSS
             view timeline, so it runs off the main thread; browsers without
             scroll-driven animations (and reduced motion) skip it.
  Reveal     content that rises and fades into place once on screen
             (transform and opacity only: no blur, which is costly to paint).
*/
import { motion } from "motion/react";
import { useState } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;
const BANDS = 6;

export function EchoTitle({
  children,
  id,
  as: Tag = "h2",
  className,
  e1 = "var(--orange)",
  e2 = "var(--red)",
}: {
  children: React.ReactNode;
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

/** `target` is no longer needed (the bands read their own place on the page); it is kept so callers need not change. */
export function Shutter({ dir }: { target?: React.RefObject<HTMLElement | null>; dir: "v" | "h" }) {
  return (
    <div className={`lg-shutter sd ${dir}`} aria-hidden="true">
      {Array.from({ length: BANDS }, (_, i) => {
        // each band's slice of the way in, as a share of the section's entry
        const start = dir === "v" ? 0.1 + i * 0.08 : 0.06 + (i / BANDS) * 0.7;
        const end = Math.min(1, start + (dir === "v" ? 0.4 : 0.3));
        const range = `entry ${Math.round(start * 100)}% entry ${Math.round(end * 100)}%`;
        return (
          <span
            key={i}
            style={
              dir === "v"
                ? ({ animationRange: range } as React.CSSProperties)
                : ({ animationRange: range, top: `${(i * 100) / BANDS}%`, height: `calc(${100 / BANDS}% + 1px)` } as React.CSSProperties)
            }
          />
        );
      })}
    </div>
  );
}

/**
 * The opening screen's six white columns, lifting away left to right once the
 * page is ready. A plain CSS animation (it runs on the compositor), removed
 * from the page as soon as the last column is gone. Hidden for reduced motion.
 */
export function HeroShutter({ go }: { go: boolean }) {
  const [done, setDone] = useState(false);
  if (done) return null;
  return (
    <div className={`lg-shutter v hero${go ? " go" : ""}`} aria-hidden="true">
      {Array.from({ length: BANDS }, (_, i) => (
        <span key={i} style={{ animationDelay: `${0.04 + i * 0.05}s` }} onAnimationEnd={i === BANDS - 1 ? () => setDone(true) : undefined} />
      ))}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  id,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "p" | "h2" | "ul";
  id?: string;
}) {
  const M = { div: motion.div, li: motion.li, p: motion.p, h2: motion.h2, ul: motion.ul }[as];
  return (
    <M
      id={id}
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay, duration: 0.9, ease }}
    >
      {children}
    </M>
  );
}

/** A small pill label above a heading. */
/* The small pill label above a heading ("With thanks", "Why Aké"…) is retired
   site-wide (Dec 2026): it renders nothing. Callers keep their text, unused. */
export function Eyebrow(_props: { children: React.ReactNode; dark?: boolean }) {
  return null;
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
