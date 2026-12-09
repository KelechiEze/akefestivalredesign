"use client";

/*
  Preloader: the three rings of the Aké logo, stacked like balancing stones.

  Loading fills in three stages: the wide brown base ring drops in and draws
  itself, then the tilted red ring settles on it, then the small orange ring
  on top, each stroke drawing round as its share of the progress runs, with a
  soft shadow growing beneath the stack. "AKÉ" rises in letter by letter and
  "Arts & Book Festival" opens up beneath it; a counter runs to 100 in the
  bottom corner. When the stack is complete it settles with a small balancing
  wobble, holds, and at three and a half seconds the content lifts while the warm sheet
  rises away on a curved edge to reveal the page.

  Everything per frame is driven through motion values, so the counter and
  the drawing never re-render React.
*/
import { AnimatePresence, animate, motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/layout/providers";

const EASE = [0.22, 1, 0.36, 1] as const;
/** total time on screen before the reveal starts */
const TOTAL = 3.5;
/** the rings draw over this long; the rest is the settle and hold */
const FILL = 2.6;

/* the logo's rings, bottom to top, in a 220 x 200 box */
const RINGS = [
  { cx: 110, cy: 158, rx: 84, ry: 26, rot: 0, w: 11, color: "#60100f" },
  { cx: 100, cy: 104, rx: 56, ry: 20, rot: -14, w: 9, color: "#ad1f1f" },
  { cx: 90, cy: 58, rx: 34, ry: 14, rot: 12, w: 7, color: "#f38a32" },
];

export function Preloader() {
  const { setReady } = useApp();
  const [done, setDone] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const progress = useMotionValue(0);
  const tilt = useMotionValue(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fill = animate(progress, 100, {
      duration: reduce ? 0.3 : FILL,
      ease: [0.45, 0, 0.25, 1],
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, "0");
      },
      onComplete: () => {
        if (!reduce) animate(tilt, [0, -2.2, 1.4, -0.6, 0], { duration: 0.9, ease: "easeInOut" });
      },
    });
    const t1 = window.setTimeout(() => setDone(true), reduce ? 400 : TOTAL * 1000);
    // start the hero as the sheet begins to lift
    const t2 = window.setTimeout(() => setReady(true), reduce ? 400 : TOTAL * 1000 + 450);
    return () => {
      fill.stop();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [progress, tilt, setReady]);

  const shadowScale = useTransform(progress, [0, 100], [0.2, 1]);
  const shadowOpacity = useTransform(progress, [0, 30, 100], [0, 0.18, 0.28]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="pre" className="pre" exit={{ pointerEvents: "none" }} transition={{ duration: 1.3 }}>
          {/* the warm sheet that lifts away */}
          <motion.div
            className="pre-sheet"
            exit={{ borderBottomLeftRadius: "50% 14vh", borderBottomRightRadius: "50% 14vh", y: "-100%" }}
            transition={{ duration: 1, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="pre-frame"
            exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <motion.p
              className="pre-corner tl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
            >
              Aké Arts &amp; Book Festival
            </motion.p>
            <motion.p
              className="pre-corner tr"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
            >
              Lagos · London
            </motion.p>

            <div className="pre-center">
              <motion.svg className="pre-rings" viewBox="0 0 220 200" aria-hidden="true" style={{ rotate: tilt }}>
                <motion.ellipse
                  cx="110"
                  cy="186"
                  rx="86"
                  ry="7"
                  fill="#1d1515"
                  style={{ scaleX: shadowScale, opacity: shadowOpacity, transformOrigin: "110px 186px" }}
                />
                {RINGS.map((r, i) => (
                  <Ring key={i} i={i} r={r} progress={progress} />
                ))}
              </motion.svg>

              <p className="pre-word" aria-label="Aké">
                {"AKÉ".split("").map((ch, i) => (
                  <span key={i} className="pre-mask">
                    <motion.span
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ delay: 0.9 + i * 0.09, duration: 0.9, ease: EASE }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
              </p>
              <motion.p
                className="pre-sub"
                initial={{ opacity: 0, letterSpacing: "0.1em" }}
                animate={{ opacity: 1, letterSpacing: "0.32em" }}
                transition={{ delay: 1.4, duration: 1.4, ease: EASE }}
              >
                Arts &amp; Book Festival
              </motion.p>
            </div>

            <motion.div
              className="pre-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className="pre-count" role="progressbar" aria-label="Loading">
                <span ref={countRef}>000</span>
                <small>%</small>
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** One ring: drops in and draws round during its third of the progress. */
function Ring({ i, r, progress }: { i: number; r: (typeof RINGS)[number]; progress: MotionValue<number> }) {
  const from = i * 33.34;
  const to = from + 33.33;
  const local = useTransform(progress, [from, to], [0, 1], { clamp: true });
  const draw = useTransform(local, (p) => p);
  const y = useTransform(local, (p) => -26 * Math.pow(1 - Math.min(1, p * 1.6), 3));
  const opacity = useTransform(local, [0, 0.12], [0, 1]);
  return (
    <motion.g style={{ y, opacity }}>
      <g transform={`rotate(${r.rot} ${r.cx} ${r.cy})`}>
        {/* faint track, then the drawn stroke */}
        <ellipse cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry} fill="none" stroke={r.color} strokeOpacity="0.12" strokeWidth={r.w} />
        <motion.ellipse
          cx={r.cx}
          cy={r.cy}
          rx={r.rx}
          ry={r.ry}
          fill="none"
          stroke={r.color}
          strokeWidth={r.w}
          strokeLinecap="round"
          style={{ pathLength: draw }}
        />
      </g>
    </motion.g>
  );
}
