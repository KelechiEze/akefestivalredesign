"use client";

/*
  Preloader: "Aké Festival" cut out of a white page, with festival photos
  showing through the letters.

  Inside the letters, six columns of photos drift up and down against each
  other, so the word is alive while the page loads; a counter runs to 100 in
  the corner. Then the lettering draws back and fades, and the white page,
  cut into the hero's eight slats, folds away to the right in a wave: each
  slat turns on its right edge a beat after the one before. As it folds, the
  landing page's slats arrive from the front (louver-hero.tsx, on `ready`).

  When it plays: on a visitor's first page of the session, whatever page that
  is, and every time they come to the landing page (also by a link inside the
  site). Anywhere else it stays away: an inline script in the layout hides it
  before the first paint (html.pl-skip), so it never flashes.

  Per-frame work is CSS (the drifting columns) and motion values (the
  counter), so nothing re-renders while it runs.
*/
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/components/layout/providers";

/** time on screen before the fold */
const HOLD = 3;
/** the hero's slats, so the fold lines up with the page beneath */
const SLATS = 8;
const STAGGER = 0.075;
const FOLD = 0.95;
const EASE = [0.22, 1, 0.36, 1] as const;
const FOLD_EASE = [0.65, 0, 0.35, 1] as const;

/* six photos from the festival, one per column */
const PHOTOS = ["DSC04149", "IMG_8157", "DSC04184", "DSC04384", "IMG_9125", "DSC_2969", "IMG_9144", "DSC05161", "IMG_9164"].map(
  (n) => `/images/gallery/${n}.jpg`,
);
const COLS = 6;
const column = (c: number) => [0, 1, 2].map((k) => PHOTOS[(c + k * 2) % PHOTOS.length]);

/** sessionStorage key: the preloader has played in this session */
export const PL_SEEN = "ake-pl";

export function Preloader() {
  const { setReady } = useApp();
  const path = usePathname();
  const [phase, setPhase] = useState<"load" | "fold" | "gone">("load");
  const progress = useMotionValue(0);
  const count = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));

  useEffect(() => {
    const root = document.documentElement;
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(PL_SEEN);
      sessionStorage.setItem(PL_SEEN, "1");
    } catch {}
    // not the first page of the visit and not the landing page: no preloader
    if (seen && path !== "/") {
      const t = window.setTimeout(() => {
        setPhase("gone");
        setReady(true);
      }, 0);
      return () => window.clearTimeout(t);
    }
    root.classList.remove("pl-skip");
    progress.set(0);
    const t0 = window.setTimeout(() => {
      setReady(false);
      setPhase("load");
    }, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 0.4 : HOLD;
    const run = animate(progress, 100, { duration: hold * 0.9, ease: [0.45, 0, 0.25, 1] });
    const t1 = window.setTimeout(() => setPhase("fold"), hold * 1000);
    // the hero's slats start arriving as the first slats fold away
    const t2 = window.setTimeout(() => setReady(true), (hold + (reduce ? 0 : 0.35)) * 1000);
    const t3 = window.setTimeout(() => setPhase("gone"), (hold + (reduce ? 0.4 : FOLD + SLATS * STAGGER + 0.5)) * 1000);
    return () => {
      run.stop();
      [t0, t1, t2, t3].forEach(window.clearTimeout);
    };
    // runs again whenever the visitor arrives on the landing page
  }, [path === "/", progress, setReady]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "gone") return null;
  const folding = phase === "fold";

  return (
    <div className={`pl${folding ? " folding" : ""}`} role="status" aria-label="Loading Aké Arts & Book Festival">
      {/* the white page, in eight slats that fold away to the right */}
      <div className="pl-slats" aria-hidden="true">
        {Array.from({ length: SLATS }, (_, i) => (
          <motion.span
            key={i}
            className="pl-slat"
            initial={false}
            animate={folding ? { rotateY: -92, z: [0, -60, 0] } : { rotateY: 0, z: 0 }}
            transition={{ duration: FOLD, delay: 0.25 + i * STAGGER, ease: FOLD_EASE }}
          />
        ))}
      </div>

      {/* the word, the corners and the counter: they draw back before the fold */}
      <motion.div
        className="pl-scene"
        initial={false}
        animate={folding ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <motion.p className="pl-corner tl" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease: EASE }}>
          Aké Arts &amp; Book Festival
        </motion.p>
        <motion.p className="pl-corner tr" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7, ease: EASE }}>
          Lagos · London
        </motion.p>

        <motion.div
          className="pl-word"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Word id="pl-wide" wide />
          <Word id="pl-tall" />
        </motion.div>

        <p className="pl-count" aria-hidden="true">
          <motion.span>{count}</motion.span>
          <i>%</i>
        </p>
      </motion.div>
    </div>
  );
}

/**
 * "Aké Festival" as a window onto the photos: on one line for wide screens,
 * on two (Aké / Festival) for narrow ones. CSS shows one or the other.
 */
function Word({ id, wide }: { id: string; wide?: boolean }) {
  const W = wide ? 1200 : 640;
  const H = wide ? 270 : 470;
  const colW = W / COLS;
  const cellH = H;
  const text = wide
    ? [{ t: "Aké Festival", y: 222, size: 236, len: 1160 }]
    : [
        { t: "Aké", y: 200, size: 232, len: 430 },
        { t: "Festival", y: 430, size: 196, len: 610 },
      ];
  return (
    <svg className={`pl-svg ${wide ? "wide" : "tall"}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Aké Festival">
      <defs>
        <clipPath id={id}>
          {text.map((l) => (
            <text key={l.t} x={W / 2} y={l.y} textAnchor="middle" fontSize={l.size} textLength={l.len} lengthAdjust="spacingAndGlyphs">
              {l.t}
            </text>
          ))}
        </clipPath>
      </defs>
      {/* the letters' faint outline, so the word reads while the photos load */}
      {text.map((l) => (
        <text key={l.t} className="pl-ghost" x={W / 2} y={l.y} textAnchor="middle" fontSize={l.size} textLength={l.len} lengthAdjust="spacingAndGlyphs">
          {l.t}
        </text>
      ))}
      <g clipPath={`url(#${id})`}>
        <rect width={W} height={H} fill="#ad1f1f" />
        {Array.from({ length: COLS }, (_, c) => (
          <g key={c} className={`pl-col c${c}`}>
            {column(c).map((src, k) => (
              <image key={k} href={src} x={c * colW} y={k * cellH} width={colW + 1} height={cellH} preserveAspectRatio="xMidYMid slice" />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
