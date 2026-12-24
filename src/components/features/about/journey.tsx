"use client";

/*
  About › Our story: the Aké journey, every edition's theme and city
  (from the client's "AABF Journey" chart).

    Aké Festival Lagos   2013–2026 on one line, years alternating above
                         and below it, the city over each year
    Aké Festival London  2027, then a dashed line: more to come

  Motion (lag-free, no scroll tracking): when a track comes into view it
  gets .in once; the line draws itself across, and each year's dot pops,
  its stem grows and its words rise just as the line reaches it. CSS
  animations on transform and opacity only, with fill "backwards" so the
  hover effects still work afterwards. The latest edition and London's
  first day carry a soft pulse. Nothing moves for reduced motion.

  Lagos keeps its red even on the London About page (a two-city history);
  London is blue. Styles: src/styles/pages/13-about.css (.jr).
  Below 1000px the Lagos line keeps its shape and scrolls sideways (about
  three years on screen), so it stays short on phones. It glides on by
  itself, one year every 2.6 seconds, back to 2013 after 2026, while it is
  on screen; the moment someone touches, swipes or uses the keys on it, it
  stops for good and is theirs to swipe. Off for reduced motion.
*/
import { useInView } from "motion/react";
import { useEffect, useRef } from "react";

const STEP_MS = 2600; // time on each year
const START_MS = 2400; // let the line draw first
const END_MS = 4000; // pause on 2026 before going back

/* Moves a sideways scroller one year at a time while `on`, until the
   person takes over. */
function useAutoGlide(
  ref: React.RefObject<HTMLDivElement | null>,
  on: boolean,
) {
  const stopped = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = () => {
      stopped.current = true;
    };
    const opts = { passive: true } as const;
    el.addEventListener("pointerdown", stop, opts);
    el.addEventListener("touchstart", stop, opts);
    el.addEventListener("wheel", stop, opts);
    el.addEventListener("keydown", stop);
    return () => {
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("touchstart", stop);
      el.removeEventListener("wheel", stop);
      el.removeEventListener("keydown", stop);
    };
  }, [ref]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !on || stopped.current) return;
    const narrow = window.matchMedia("(max-width: 1000px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!narrow.matches || calm.matches) return;

    let timer = 0;
    const tick = (wait: number) => {
      timer = window.setTimeout(() => {
        if (stopped.current || !narrow.matches) return;
        const year =
          el.querySelector("li")?.getBoundingClientRect().width ?? 112;
        const end = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= end - 4) {
          el.scrollTo({ left: 0, behavior: "smooth" });
          tick(STEP_MS + 800);
          return;
        }
        el.scrollBy({ left: year, behavior: "smooth" });
        tick(el.scrollLeft + year >= end - 4 ? END_MS : STEP_MS);
      }, wait);
    };
    tick(START_MS);
    return () => window.clearTimeout(timer);
  }, [ref, on]);
}

type Edition = { y: string; theme: string; place: "Abeokuta" | "Lagos" };

const LAGOS: Edition[] = [
  { y: "2013", theme: "The Shadow of Memory", place: "Abeokuta" },
  { y: "2014", theme: "Bridges and Pathways", place: "Abeokuta" },
  { y: "2015", theme: "Engaging the Fringe", place: "Abeokuta" },
  { y: "2016", theme: "Beneath This Skin", place: "Abeokuta" },
  { y: "2017", theme: "This F-Word", place: "Lagos" },
  { y: "2018", theme: "Fantastical Futures", place: "Lagos" },
  { y: "2019", theme: "Black Bodies, Grey Matter", place: "Lagos" },
  { y: "2020", theme: "African Time", place: "Lagos" },
  { y: "2021", theme: "Generational Discordance", place: "Lagos" },
  { y: "2022", theme: "Homecoming", place: "Lagos" },
  { y: "2023", theme: "Blood Ties", place: "Lagos" },
  { y: "2024", theme: "Finding Freedom", place: "Lagos" },
  { y: "2025", theme: "Reclaiming Truth", place: "Lagos" },
  { y: "2026", theme: "Native Intelligence", place: "Lagos" },
];

function useTrack() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  return [ref, seen] as const;
}

export function Journey() {
  const [lagosRef, lagosIn] = useTrack();
  const [londonRef, londonIn] = useTrack();
  const last = LAGOS.length - 1;
  const lineRef = useRef<HTMLDivElement>(null);
  // glides only while the Lagos line is actually on screen
  const lineOnScreen = useInView(lineRef, { amount: 0.6 });
  useAutoGlide(lineRef, lagosIn && lineOnScreen);

  return (
    <div className="jr">
      {/* ---------- Lagos ---------- */}
      <div
        ref={lagosRef}
        className={`jr-track jr-lagos${lagosIn ? " in" : ""}`}
      >
        <div className="jr-head">
          <h3>Aké Festival Lagos</h3>
          <p>Festival themes and locations</p>
        </div>
        <div
          ref={lineRef}
          className="jr-line jr-swipe"
          tabIndex={0}
          aria-label="Aké Lagos editions, 2013 to 2026"
        >
          <div className="jr-in">
            <span className="jr-rail" aria-hidden="true">
              <i />
            </span>
            <ol>
              {LAGOS.map((e, i) => (
                <li
                  key={e.y}
                  className={i % 2 ? "dn" : "up"}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <span
                    className={`jr-dot${i === last ? " now" : ""}`}
                    aria-hidden="true"
                  />
                  <div className="jr-card">
                    <span className="jr-stem" aria-hidden="true" />
                    <span className="jr-place">{e.place}</span>
                    <span className="jr-y">{e.y}</span>
                    <b className="jr-t">{e.theme}</b>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* ---------- London ---------- */}
      <div
        ref={londonRef}
        className={`jr-track jr-london${londonIn ? " in" : ""}`}
      >
        <div className="jr-head">
          <h3>Aké Festival London</h3>
          <p>The festival&rsquo;s first day in London</p>
        </div>
        <div className="jr-line">
          <div className="jr-in">
            <span className="jr-rail dash" aria-hidden="true">
              <i />
            </span>
            <ol>
              <li className="up" style={{ "--i": 0 } as React.CSSProperties}>
                <span className="jr-dot now" aria-hidden="true" />
                <div className="jr-card">
                  <span className="jr-stem" aria-hidden="true" />
                  <span className="jr-place">London</span>
                  <span className="jr-y">2027</span>
                  <b className="jr-t">The first Aké London</b>
                  <small className="jr-note">
                    <span>Saturday 3 July</span>
                    <span>Gateway House, Woolwich</span>
                  </small>
                </div>
              </li>
            </ol>
          </div>
          <p className="jr-next" aria-hidden="true">
            More to come
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path
                d="M1 7h11M8 3l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </p>
        </div>
      </div>
    </div>
  );
}
