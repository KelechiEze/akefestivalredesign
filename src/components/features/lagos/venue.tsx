"use client";

/*
  Aké Lagos › Programme › Venue and where to stay.

  The venue    a cinematic photo of the venue, slowly settling in, with the
               name, address, map and directions over it, and frosted fact
               chips (airport, area, hotels nearby). Aké's welcome follows,
               set as an editorial lede.
  Where to     a search field and distance filters over the hotels, nearest
  stay         first: each a full photo (or a monogram until there is one)
               with a white card floating in it (name, address, distance,
               contacts, and the walking time large). Cards re-flow as you
               search or filter.
  Help         a red card on white: write to the logistics team for a hand
               with accommodation (the page's one colour block).
*/
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { hotels, venue2026, type Hotel } from "@/lib/site";
import { Arrow, EchoTitle, Eyebrow, Reveal, Shutter } from "@/components/shared/motion-kit";

import { SwipeHint } from "@/components/shared/swipe-hint";
const EASE = [0.22, 1, 0.36, 1] as const;
/** metres from the distance line ("400m walking distance…", "1.2km …") */
const metres = (h: Hotel) => {
  const m = h.distance.match(/([\d.]+)\s*(km|m)/i);
  if (!m) return 0;
  return parseFloat(m[1]) * (m[2].toLowerCase() === "km" ? 1000 : 1);
};
/** walking time at an easy 80 m a minute */
const walk = (h: Hotel) => Math.max(1, Math.round(metres(h) / 80));
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${venue2026.name}, ${venue2026.address.join(", ")}`)}`;

export function VenueBlock() {
  const ref = useRef<HTMLElement>(null);
  return (
    <>
      <section className="lg-sec vn" id="venue" aria-labelledby="vn-t">
        <div className="lg-wrap">
          <div className="lg-head">
            <div>
              <Eyebrow>Attending Aké</Eyebrow>
              <EchoTitle id="vn-t">Venue and where to stay</EchoTitle>
            </div>
            <div className="lg-headside">
              <p>The 2026 festival venue, and the hotels a short walk away.</p>
            </div>
          </div>

          <VenueHero />

          <Reveal className="vn-lede">
            <p className="vn-lede-big">Everyone is welcome at Ake Festival.</p>
            <p>{venue2026.intro.replace("Everyone is welcome at Ake Festival. ", "")}</p>
          </Reveal>

          <StayExplorer />
        </div>
      </section>

      <section ref={ref} className="lg-sec vn-help" aria-labelledby="vn-help-t">
        <div className="lg-wrap">
          <div className="lg-reg vn-help-card">
            <Shutter target={ref} dir="h" />
            <svg className="vn-help-rings" viewBox="0 0 220 200" aria-hidden="true">
              <ellipse cx="110" cy="158" rx="84" ry="26" />
              <ellipse cx="100" cy="104" rx="56" ry="20" transform="rotate(-14 100 104)" />
              <ellipse cx="90" cy="58" rx="34" ry="14" transform="rotate(12 90 58)" />
            </svg>
            <div className="vn-help-grid">
          <div>
            <Eyebrow dark>Accommodation</Eyebrow>
            <EchoTitle id="vn-help-t" className="lg" e1="#f38a32" e2="#ffc79a">
              Need a hand?
            </EchoTitle>
            <p className="vn-help-text">
              For enquiries, or if you need a hand with securing accommodation, please send an email to the logistics team. We&apos;re happy to help.
            </p>
          </div>
          <a className="vn-mail" href={`mailto:${venue2026.helpEmail}?subject=${encodeURIComponent("Accommodation for Aké Festival")}`}>
            <span className="vn-mail-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                <path d="m3.5 7 8.5 6 8.5-6" />
              </svg>
            </span>
            <span>
              <small>Write to</small>
              <b>{venue2026.helpEmail}</b>
            </span>
            <Arrow />
          </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- the venue, large ---------- */
function VenueHero() {
  const facts = [
    { k: "12 min", d: "from Murtala Muhammed International Airport" },
    { k: "Ikeja GRA", d: "safe, with places to eat, drink and stay" },
    { k: `${hotels.length} hotels`, d: "within a short walk or ride" },
  ];
  return (
    <Reveal className="vn-hero">
      <span className="vn-hero-img">
        <Image src={venue2026.photo} alt={`${venue2026.name}, the venue for Aké Festival 2026`} fill priority sizes="(max-width: 1240px) 92vw, 1240px" quality={92} />
      </span>
      <span className="vn-hero-shade" aria-hidden="true" />
      <div className="vn-hero-body">
        <p className="vn-hero-k">The venue · 19–21 November 2026</p>
        <h3>{venue2026.name}</h3>
        <p className="vn-hero-a">{venue2026.address.join(", ")}</p>
        <div className="vn-hero-btns">
          <a className="vn-btn solid" href={venue2026.map} target="_blank" rel="noopener noreferrer">
            Open in maps <Arrow out />
          </a>
          <a className="vn-btn glass" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">
            Get directions <Arrow out />
          </a>
        </div>
      </div>
      <ul className="vn-facts">
        {facts.map((f, i) => (
          <motion.li
            key={f.k}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.25 + i * 0.1, ease: EASE }}
          >
            <b>{f.k}</b>
            <small>{f.d}</small>
          </motion.li>
        ))}
      </ul>
    </Reveal>
  );
}

/* ---------- where to stay: search, filters and hotel cards ---------- */
const FILTERS = [
  { k: "all", label: "All", test: () => true },
  { k: "near", label: "5 minutes or less", test: (h: Hotel) => walk(h) <= 5 },
  { k: "walk", label: "Under 10 minutes", test: (h: Hotel) => walk(h) < 10 },
  { k: "ride", label: "Short ride", test: (h: Hotel) => walk(h) >= 10 },
] as const;
type FilterKey = (typeof FILTERS)[number]["k"];

/** where the card's arrow goes: the website, else an email, else WhatsApp */
const primary = (h: Hotel) =>
  h.web ? { href: h.web, label: "website" } : h.email ? { href: `mailto:${h.email}`, label: "email" } : h.whatsapp ? { href: `https://wa.me/${h.whatsapp.replace(/\D/g, "")}`, label: "WhatsApp" } : null;
const initials = (h: Hotel) =>
  h.name
    .replace(/^The /, "")
    .replace(/ Hotel.*/, "")
    .split(" ")
    .map((w) => w.charAt(0))
    .join("")
    .slice(0, 2);

function StayExplorer() {
  const [q, setQ] = useState("");
  const [f, setF] = useState<FilterKey>("all");
  const reduce = useReducedMotion();
  const test = FILTERS.find((x) => x.k === f)!.test;
  const list = [...hotels]
    .sort((a, b) => metres(a) - metres(b))
    .filter((h) => test(h) && `${h.name} ${h.address}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div className="vn-stay">
      <h3 className="vn-stay-t">Where to stay</h3>
      <div className="vn-tools">
        <label className="vn-search">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <span className="sr-only">Search hotels</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search hotels or streets…" />
        </label>
        <div className="vn-chips" role="group" aria-label="Distance from the venue">
          {FILTERS.map((x) => (
            <button key={x.k} type="button" aria-pressed={f === x.k} onClick={() => setF(x.k)}>
              {f === x.k && <motion.i layoutId="vn-chip" className="vn-chip-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span>{x.label}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul className="vn-cards m-swipe" layout={!reduce}>
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((h, i) => {
            const go = primary(h);
            return (
              <motion.li
                key={h.name}
                layout={!reduce}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, delay: i * 0.05, ease: EASE } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              >
                <article className="vn-card">
                  <span className={`vn-card-img${h.photo ? "" : " mono"}`}>
                    {h.photo ? (
                      <Image src={h.photo} alt={h.name} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 400px" />
                    ) : (
                      <span className="vn-mono" aria-hidden="true">
                        {initials(h)}
                      </span>
                    )}
                  </span>
                  <div className="vn-info">
                    <div className="vn-info-top">
                      <div>
                        <h4>{h.name}</h4>
                        <p>{h.address}</p>
                      </div>
                      {go && (
                        <a className="vn-go" href={go.href} target="_blank" rel="noopener noreferrer" aria-label={`${h.name}: ${go.label}`}>
                          <Arrow out />
                        </a>
                      )}
                    </div>
                    <p className="vn-walk">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="13" cy="4" r="2" />
                        <path d="m10 21 2-6 3 3v3M8 11l3-3 3 2 2 3M11 8l-1 5" />
                      </svg>
                      {h.distance}
                    </p>
                    <div className="vn-info-foot">
                      <span className="vn-links">
                        {h.web && (
                          <a href={h.web} target="_blank" rel="noopener noreferrer">
                            Website
                          </a>
                        )}
                        {h.email && <a href={`mailto:${h.email}`}>Email</a>}
                        {h.whatsapp && (
                          <a href={`https://wa.me/${h.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                            WhatsApp
                          </a>
                        )}
                      </span>
                      <b className="vn-min">
                        {walk(h)}
                        <small>min walk</small>
                      </b>
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
      <SwipeHint />
      {list.length === 0 && <p className="vn-none">No hotels match. Try another search or filter.</p>}
      <p className="vn-note">Rooms and rates are on each hotel&apos;s own website, or ask the hotel directly.</p>
    </div>
  );
}
