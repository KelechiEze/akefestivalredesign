"use client";

/*
  Preloader: "Aké Festival" cut out of a white page, with festival photos
  showing through the letters.

  Inside the letters, six columns of photos drift up and down against each
  other, so the word is alive while the page loads. Then the lettering draws back and fades, and the white page,
  cut into the hero's eight slats, folds away to the right in a wave: each
  slat turns on its right edge a beat after the one before. As it folds, the
  landing page's slats arrive from the front (louver-hero.tsx, on `ready`).

  When it plays: on a visitor's first page of the session, whatever page that
  is, and every time they come to the landing page: by a link from another
  page, by the back button, or by clicking a link to it (the logo) while
  already there. Arriving from another page, it covers the landing page in
  the same render, so the page never flashes first. Anywhere else it stays away: an inline script in the layout hides it
  before the first paint (html.pl-skip), so it never flashes.

  Per-frame work is CSS only (the drifting columns), so nothing re-renders
  while it runs.
*/
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  /** bumps every time the visitor (re)arrives on the landing page */
  const [run, setRun] = useState(0);
  const [prev, setPrev] = useState<string | null>(null);
  /** had this session already seen the preloader when the page loaded? */
  const seenAtLoad = useRef<boolean | null>(null);

  // arriving on the landing page from another page: cover it in this same
  // render, so the page never shows for a frame before the preloader
  if (prev !== path) {
    setPrev(path);
    if (path === "/" && prev !== null && prev !== "/") {
      setPhase("load");
      setRun((r) => r + 1);
    }
  }

  // a link to the landing page clicked while already on it (the logo, Home): play it again
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // (next/link has already called preventDefault on its own clicks, so that isn't checked)
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank") return;
      const to = new URL(a.href, location.href);
      if (to.origin === location.origin && to.pathname === "/" && !to.hash && location.pathname === "/") {
        window.scrollTo(0, 0);
        setPhase("load");
        setRun((r) => r + 1);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // before paint: decide whether it plays, hold the hero back, then time the fold
  useLayoutEffect(() => {
    const root = document.documentElement;
    // read once per page load (React may run this effect twice on mount)
    if (seenAtLoad.current === null) {
      seenAtLoad.current = false;
      try {
        seenAtLoad.current = !!sessionStorage.getItem(PL_SEEN);
        sessionStorage.setItem(PL_SEEN, "1");
      } catch {}
    }
    const seen = seenAtLoad.current;
    // a later page of the visit that isn't the landing page: no preloader
    if (run === 0 && seen && path !== "/") {
      setPhase("gone");
      setReady(true);
      return;
    }
    root.classList.remove("pl-skip");
    setReady(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 0.4 : HOLD;
    const t1 = window.setTimeout(() => setPhase("fold"), hold * 1000);
    // the hero's slats start arriving as the first slats fold away
    const t2 = window.setTimeout(() => setReady(true), (hold + (reduce ? 0 : 0.35)) * 1000);
    const t3 = window.setTimeout(() => setPhase("gone"), (hold + (reduce ? 0.4 : FOLD + SLATS * STAGGER + 0.5)) * 1000);
    return () => [t1, t2, t3].forEach(window.clearTimeout);
    // runs once on the first page, then again on every arrival at the landing page
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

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
          <Word wide />
          <Word />
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * "Aké Festival" as a window onto the photos: on one line for wide screens,
 * on two (Aké / Festival) for narrow ones. CSS shows one or the other.
 *
 * The photos are plain HTML columns that slide on the compositor (CSS
 * transforms only). Over them lies a still sheet, white with the letters in
 * black, blended with "screen": the GPU combines the two layers each frame
 * and nothing is repainted while the photos drift.
 */
function Word({ wide }: { wide?: boolean }) {
  const W = wide ? 1200 : 640;
  const H = wide ? 270 : 470;
  const text = wide
    ? [{ t: "Aké Festival", y: 222, size: 236, len: 1160 }]
    : [
        { t: "Aké", y: 200, size: 232, len: 430 },
        { t: "Festival", y: 430, size: 196, len: 610 },
      ];
  const letters = (cls?: string) =>
    text.map((l) => (
      <text key={l.t} className={cls} x={W / 2} y={l.y} textAnchor="middle" fontSize={l.size} textLength={l.len} lengthAdjust="spacingAndGlyphs">
        {l.t}
      </text>
    ));
  return (
    <div className={`pl-w ${wide ? "wide" : "tall"}`} style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label="Aké Festival">
      {/* the photos, drifting */}
      <div className="pl-window" aria-hidden="true">
        {Array.from({ length: COLS }, (_, c) => (
          <div key={c} className={`pl-col c${c}`}>
            {column(c).map((src, k) => (
              <span key={k} style={{ backgroundImage: `url(${src})` }} />
            ))}
          </div>
        ))}
      </div>
      {/* a still white sheet with the letters in black, screened over the
          photos: white hides them, black lets them through the letters */}
      <svg className="pl-svg pl-knock" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <rect x="-2" y="-2" width={W + 4} height={H + 4} fill="#fff" />
        {letters("pl-hole")}
      </svg>
      {/* the letters' faint outline, so the word reads while the photos load */}
      <svg className="pl-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {letters("pl-ghost")}
      </svg>
    </div>
  );
}
