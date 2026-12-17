"use client";

/*
  Aké London · Eat the Book: chefs cook dishes described in African novels,
  served at lunch with readings from the books.

  Laid out after the docs/reference/cutent.jpg reference (its hero left out), in Aké
  London's blue and white:

  Intro    text on the left (title, what it is, date, time and place, the
           booking link) and three tall photo cards on the right: the three
           ideas (from the page, three regions, book early), each with a
           floating label; the idea's line rises over the photo on hover.
  Menu     a big rounded card in blue tint with the dish photo inside the
           Aké rings, the "Lunch, from the novels" text in the middle, and
           the three courses as pill rows on the right.
  Band     navy, rounded: limited places, add it to a day ticket, with the
           rings turning slowly; the marquee in white along its foot.
  The day  "The day around lunch": four photo cards with their times.
  Notes    what the ticket includes, refunds, accessibility, arrival.

  Every section reveals as it scrolls in: text rises, cards come up one
  after another, photos open with a clip, rows slide in from the side.
*/
import { motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { Marquee } from "@/components/shared/page-kit";
import { Icon } from "@/components/ui/icons";
import { goodToKnow, londonDayPhotos, londonDayPlan, routes, type IconName } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
const up: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.8, ease } }),
};
const card: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.94 },
  show: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { delay: 0.12 * i, duration: 0.9, ease } }),
};
const slide: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: (i: number) => ({ opacity: 1, x: 0, transition: { delay: 0.1 * i + 0.15, duration: 0.7, ease } }),
};
const open: Variants = {
  hidden: { clipPath: "inset(10% 10% 10% 10% round 6px)", opacity: 0 },
  show: { clipPath: "inset(0% 0% 0% 0% round 6px)", opacity: 1, transition: { duration: 1.1, ease } },
};

const lunch = londonDayPlan.find((p) => p.icon === "plate")!;
const hhmm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, "0") : "00"}`;
const DISH = londonDayPhotos.plate ?? "/images/photos/DSC05161.jpg";
/* the afternoon slot has no photo of its own: the Gateway House photo from the Venue page */
const VENUE = "/images/photos/DSC04137.jpg";

const IDEAS: { icon: IconName; t: string; d: string; photo?: string; pos: string }[] = [
  { icon: "book", t: "From the page", d: "Each dish starts as a passage in a novel. You hear the passage, then you taste it.", photo: londonDayPhotos.book, pos: "50% 35%" },
  { icon: "plate", t: "Three regions", d: "Chefs from Southern, East and West Africa, each cooking from a different book.", photo: londonDayPhotos.mic, pos: "50% 30%" },
  { icon: "cal", t: "Book early", d: "Seats are limited. Chefs and books are announced with the line-up.", photo: londonDayPhotos.shop, pos: "50% 40%" },
];

const COURSES = [
  { n: "I", region: "Southern Africa" },
  { n: "II", region: "East Africa" },
  { n: "III", region: "West Africa" },
];

const DAY = londonDayPlan.filter((p) => p.icon !== "shop");
const NOTES = goodToKnow.filter(([t]) => t !== "Age guidance");

export function EatPage() {
  const reduce = useReducedMotion();
  /** reveal once, when a quarter of it is on screen */
  const inView = (amount = 0.25) => (reduce ? {} : ({ initial: "hidden", whileInView: "show", viewport: { once: true, amount } } as const));

  return (
    <div className="lg pg blue eb">
      {/* ---------- intro: text + three photo cards ---------- */}
      <section className="eb-sec eb-intro" aria-labelledby="eb-title">
        <motion.div className="eb-intro-text" {...inView(0.2)}>
          <motion.p className="eb-eye" variants={up} custom={0}>
            Aké London · at lunchtime
          </motion.p>
          <motion.h1 id="eb-title" className="eb-h1" variants={up} custom={0.06}>
            Eat the Book
          </motion.h1>
          <motion.p className="eb-lede" variants={up} custom={0.12}>
            Chefs from Southern, East and West Africa cook dishes described in African novels. Lunch is served with readings from the books the food comes from.
          </motion.p>
          <motion.ul className="eb-meta" variants={up} custom={0.18}>
            <li>Saturday 3 July 2027</li>
            <li>
              {hhmm(lunch.from)} to {hhmm(lunch.to)}
            </li>
            <li>Gateway House, Woolwich</li>
          </motion.ul>
          <motion.div variants={up} custom={0.24}>
            <Link className="eb-link" href={routes.londonTickets}>
              Add Eat the Book <Arrow />
            </Link>
          </motion.div>
        </motion.div>

        <div className="eb-ideas">
          {IDEAS.map((it, i) => (
            <motion.article key={it.t} className="eb-idea" variants={card} custom={i} {...inView(0.3)}>
              {it.photo ? (
                <Image src={it.photo} alt="" fill sizes="(min-width: 1100px) 300px, (min-width: 700px) 33vw, 90vw" style={{ objectPosition: it.pos }} />
              ) : (
                <span className="eb-idea-ic" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
              )}
              <p className="eb-idea-d">{it.d}</p>
              <div className="eb-chip">
                <span className="eb-chip-ic" aria-hidden="true">
                  <Icon name={it.icon} />
                </span>
                <span className="eb-chip-t">
                  <b>{it.t}</b>
                  <small>0{i + 1}</small>
                </span>
                <span className="eb-go" aria-hidden="true">
                  <Arrow />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ---------- the menu: art card · text · course pills ---------- */}
      <section className="eb-sec eb-menu" aria-labelledby="eb-menu-t">
        <motion.div className="eb-art" variants={open} {...inView(0.3)}>
          <svg className="eb-rings" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="190" fill="none" stroke="rgba(10,34,157,.18)" strokeWidth="2" strokeDasharray="2 10" />
            <ellipse cx="200" cy="200" rx="176" ry="176" fill="none" stroke="#F38A32" strokeWidth="10" strokeDasharray="300 820" strokeLinecap="round" />
            <ellipse cx="200" cy="200" rx="160" ry="160" fill="none" stroke="#7F93F0" strokeWidth="12" strokeDasharray="420 600" strokeDashoffset="-260" strokeLinecap="round" />
            <ellipse cx="200" cy="200" rx="144" ry="144" fill="none" stroke="#3A54D0" strokeWidth="14" strokeDasharray="520 400" strokeDashoffset="-520" strokeLinecap="round" />
          </svg>
          <span className="eb-dish">
            <Image src={DISH} alt="Lunch at the Aké Festival" fill sizes="(min-width: 1000px) 260px, 50vw" />
          </span>
          <span className="eb-star" aria-hidden="true">
            ✦
          </span>
          <span className="eb-orbit" aria-hidden="true" />
        </motion.div>

        <motion.div className="eb-menu-text" {...inView(0.3)}>
          <motion.p className="eb-eye" variants={up} custom={0}>
            On the menu
          </motion.p>
          <motion.h2 id="eb-menu-t" className="eb-h2" variants={up} custom={0.06}>
            Lunch, from the novels
          </motion.h2>
          <motion.p className="eb-sub" variants={up} custom={0.12}>
            Three courses of an idea: the page, the regions, and a seat at the table.
          </motion.p>
          <motion.div variants={up} custom={0.18}>
            <Link className="eb-pill-btn" href={routes.londonTickets}>
              Add Eat the Book
              <span>
                <Arrow />
              </span>
            </Link>
          </motion.div>
        </motion.div>

        <ol className="eb-courses">
          {COURSES.map((c, i) => (
            <motion.li key={c.n} variants={slide} custom={i} {...inView(0.4)}>
              <span className="eb-roman">{c.n}</span>
              <span className="eb-course-t">
                <b>{c.region}</b>
                <small>Chef and book announced with the line-up</small>
              </span>
              <span className="eb-go" aria-hidden="true">
                <Arrow />
              </span>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* ---------- the band: the page's one colour section ---------- */}
      <section className="eb-sec eb-band-wrap" aria-labelledby="eb-band-t">
        <motion.div className="eb-band" variants={up} custom={0} {...inView(0.3)}>
          <div className="eb-band-in">
            <div className="eb-band-text">
              <motion.p className="eb-band-eye" variants={up} custom={0.1}>
                Limited places
              </motion.p>
              <motion.h2 id="eb-band-t" variants={up} custom={0.16}>
                Add it to a <em>day ticket</em>
              </motion.h2>
              <motion.p variants={up} custom={0.22}>
                Seats are limited. Chefs and books are announced with the line-up.
              </motion.p>
              <motion.div variants={up} custom={0.28}>
                <Link className="eb-pill-btn light" href={routes.londonTickets}>
                  Add Eat the Book
                  <span>
                    <Arrow />
                  </span>
                </Link>
              </motion.div>
            </div>
            <div className="eb-band-art" aria-hidden="true">
              <span className="eb-band-orbit" />
              <svg viewBox="0 0 400 400">
                <ellipse cx="200" cy="200" rx="176" ry="176" fill="none" stroke="#F38A32" strokeWidth="10" strokeDasharray="300 820" strokeLinecap="round" />
                <ellipse cx="200" cy="200" rx="156" ry="156" fill="none" stroke="#7F93F0" strokeWidth="12" strokeDasharray="420 600" strokeDashoffset="-260" strokeLinecap="round" />
                <ellipse cx="200" cy="200" rx="136" ry="136" fill="none" stroke="#fff" strokeWidth="14" strokeDasharray="520 400" strokeDashoffset="-520" strokeLinecap="round" />
              </svg>
              <span className="eb-band-plate">
                <Icon name="plate" />
              </span>
            </div>
          </div>
          <Marquee words={["Eat the Book", "Southern Africa", "East Africa", "West Africa"]} />
        </motion.div>
      </section>

      {/* ---------- the day around lunch ---------- */}
      <section className="eb-sec eb-day" aria-labelledby="eb-day-t">
        <motion.div className="eb-day-head" {...inView(0.4)}>
          <div>
            <motion.p className="eb-eye" variants={up} custom={0}>
              Saturday 3 July 2027
            </motion.p>
            <motion.h2 id="eb-day-t" className="eb-h2" variants={up} custom={0.06}>
              The day around lunch
            </motion.h2>
          </div>
          <motion.div variants={up} custom={0.12}>
            <Link className="eb-link" href={routes.londonTickets}>
              See tickets <Arrow />
            </Link>
          </motion.div>
        </motion.div>
        <div className="eb-day-grid">
          {DAY.map((p, i) => {
            const ph = londonDayPhotos[p.icon] ?? VENUE;
            return (
              <motion.article key={`${p.from}-${p.t}`} className={`eb-slot${p.icon === "plate" ? " on" : ""}`} variants={card} custom={i} {...inView(0.3)}>
                <div className="eb-slot-img">
                  {ph ? (
                    <Image src={ph} alt="" fill sizes="(min-width: 1100px) 300px, (min-width: 700px) 45vw, 90vw" />
                  ) : (
                    <span className="eb-idea-ic" aria-hidden="true">
                      <Icon name={p.icon} />
                    </span>
                  )}
                  <time className="eb-time">{hhmm(p.from)}</time>
                </div>
                <div className="eb-slot-foot">
                  <span className="eb-chip-ic" aria-hidden="true">
                    <Icon name={p.icon} />
                  </span>
                  <span>
                    <b>{p.t}</b>
                    <small>{p.d}</small>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ---------- know before you go ---------- */}
      <section className="eb-sec eb-notes" aria-labelledby="eb-notes-t">
        <motion.h2 id="eb-notes-t" className="eb-notes-t" variants={up} custom={0} {...inView(0.5)}>
          Know before you go
        </motion.h2>
        <div className="eb-notes-grid">
          {NOTES.map(([t, d], i) => (
            <motion.div key={t} variants={up} custom={0.08 * i} {...inView(0.4)}>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
