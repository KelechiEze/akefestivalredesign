"use client";

/*
  Aké London · Venue & Travel.

  Intro      white, words only (no hero): the title, the address, the
             line about the venue, the two links and three quick facts.
  The line   white. The Elizabeth line drawn as you scroll.
  The day    navy, vertical shutter. Accessibility, where to stay and the day
             itself, as cards that fill with blue from the bottom on hover.
*/
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { mapsHref } from "@/lib/site";
import { Reveal, SectionHead, Shutter } from "@/components/shared/page-kit";
import { LineJourney } from "./elizabeth-line";

const LINE = "by-elizabeth-line";
const FACTS: [string, string][] = [
  ["Station", "Woolwich"],
  ["Line", "Elizabeth"],
  ["Doors", "09:00"],
];
const rise = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};
const CARDS = [
  {
    t: "Accessibility",
    d: "Step-free routes, seating, quiet space and companion tickets. Details to be confirmed with the venue before launch.",
    path: (
      <>
        <circle cx="12" cy="4.5" r="1.8" />
        <path d="M12 7.5v6h4.5l2 5M12 10.5h5" />
        <path d="M9 11.5a5 5 0 1 0 6.2 6.9" />
      </>
    ),
  },
  {
    t: "Where to stay",
    d: "Hotels near Woolwich and along the Elizabeth line for guests coming from further away.",
    path: (
      <>
        <path d="M3 19V8M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5" />
        <circle cx="7" cy="11" r="2" />
      </>
    ),
  },
  {
    t: "On the day",
    d: "Doors at 09:00, last event ends by 21:00. Cloakroom and food on site.",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

export function VenuePage() {
  const reduce = useReducedMotion();
  return (
    <div className="lg pg blue">
      {/* the first section: words only, no hero */}
      <section className="ve-intro" aria-labelledby="ve-title">
        <motion.div className="ve-intro-in" initial={reduce ? false : "hidden"} animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
          <motion.p className="ve-eyebrow" variants={rise}>
            Aké London · the venue
          </motion.p>
          <motion.h1 id="ve-title" className="ve-title" variants={rise}>
            Venue &amp; Travel
          </motion.h1>
          <motion.div className="ve-intro-row" variants={rise}>
            <div>
              <p className="ve-where">
                <b>Gateway House, Woolwich</b>
                <span>South-east London · Elizabeth line</span>
              </p>
              <p className="ve-text">A modern conference venue with its own kitchen, a short walk from Woolwich station.</p>
              <div className="ve-ctas">
                <a className="ve-btn" href={mapsHref} target="_blank" rel="noreferrer">
                  Open in Google Maps
                </a>
                <a className="ve-btn ghost" href={`#${LINE}`}>
                  By Elizabeth line
                </a>
              </div>
            </div>
            <dl className="ve-facts">
              {FACTS.map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </motion.div>
      </section>

      <section className="lg-sec ve-line" id={LINE} aria-labelledby="ve-l-t">
        <div className="lg-wrap">
          <SectionHead
            id="ve-l-t"
            tone="blue"
            eyebrow="Paddington to Abbey Wood"
            title="By Elizabeth line"
            side="Woolwich station is on the Elizabeth line, so central London is a direct ride away."
          />
          <LineJourney />
        </div>
      </section>

      <DayCards />
    </div>
  );
}

/* ---------- the day ---------- */
function DayCards() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-dark pg-colour ve-day" aria-labelledby="ve-d-t">
      <Shutter target={ref} dir="v" />
      <div className="lg-glow" aria-hidden="true" />
      <div className="lg-wrap">
        <SectionHead id="ve-d-t" dark tone="blue" eyebrow="Before you travel" title="Good to know" />
        <div className="lg-invgrid">
          {CARDS.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08}>
              <div className="lg-invcard ve-card" tabIndex={0}>
                <span className="lg-inv-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="lg-inv-ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {c.path}
                  </svg>
                </span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
