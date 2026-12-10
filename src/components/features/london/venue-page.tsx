"use client";

/*
  Aké London · Venue & Travel.

  Hero       navy. A drawn map of the Thames bend with the Elizabeth line
             running east from central London to Woolwich, where a pin pulses
             over Gateway House; the photo of the venue sits on the map.
  The line   white. The Elizabeth line drawn as you scroll.
  The day    navy, vertical shutter. Accessibility, where to stay and the day
             itself, as cards that fill with blue from the bottom on hover.
*/
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { mapsHref } from "@/lib/site";
import { Photo } from "@/components/ui/wire";
import { PageHero, Reveal, SectionHead, Shutter, TiltCard } from "@/components/shared/page-kit";
import { LineJourney } from "./elizabeth-line";

const LINE = "by-elizabeth-line";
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
  return (
    <div className="lg pg blue">
      <PageHero
        photo="/images/photos/DSC04137.jpg"
        photoPos="50% 45%"
        tone="blue"
        eyebrow="Aké London · the venue"
        title="Venue & Travel"
        size="lg"
        line={
          <>
            <span>Gateway House, Woolwich</span>
            <em>South-east London · Elizabeth line</em>
          </>
        }
        text={<p>A modern conference venue with its own kitchen, a short walk from Woolwich station.</p>}
        ctas={[
          { label: "Open in Google Maps", href: mapsHref },
          { label: "By Elizabeth line", href: `#${LINE}`, kind: "ghost" },
        ]}
        facts={[
          { dt: "Station", dd: "Woolwich" },
          { dt: "Line", dd: "Elizabeth" },
          { dt: "Doors", dd: "09:00" },
        ]}
        art={<MapArt />}
      />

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

/* ---------- the drawn map ---------- */
function MapArt() {
  const reduce = useReducedMotion();
  const draw = (delay: number) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay, duration: 2.2, ease: [0.65, 0, 0.35, 1] as const } };
  return (
    <TiltCard className="ve-map" max={7}>
      <svg viewBox="0 0 560 420" aria-hidden="true">
        <defs>
          <pattern id="ve-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="560" height="420" fill="url(#ve-grid)" />
        {/* the Thames */}
        <motion.path
          d="M-20 150 C 60 140, 110 210, 170 205 S 250 120, 310 150 S 360 285, 420 270 S 500 210, 590 230"
          fill="none"
          stroke="rgba(143,184,255,.35)"
          strokeWidth="26"
          strokeLinecap="round"
          {...draw(0.6)}
        />
        {/* the Elizabeth line */}
        <motion.path
          d="M20 110 L 150 110 L 240 150 L 330 175 L 410 238 L 520 250"
          fill="none"
          stroke="#6950A1"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(1)}
        />
        {[
          [20, 110],
          [150, 110],
          [240, 150],
          [330, 175],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="7" fill="#fff" stroke="#6950A1" strokeWidth="4" />
        ))}
        <circle cx="520" cy="250" r="7" fill="#fff" stroke="#6950A1" strokeWidth="4" />
        <text x="20" y="90" className="ve-t">
          Paddington
        </text>
        <text x="210" y="132" className="ve-t">
          Central London
        </text>
        <text x="470" y="276" className="ve-t">
          Abbey Wood
        </text>
      </svg>
      <span className="ve-pin" aria-hidden="true">
        <i />
        <b>Woolwich</b>
        <em>Gateway House</em>
      </span>
      <span className="ve-photo">
        <Photo london label="Gateway House" />
      </span>
    </TiltCard>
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
