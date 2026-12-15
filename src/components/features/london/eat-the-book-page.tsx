"use client";

/*
  Aké London · Eat the Book: chefs cook dishes described in African novels,
  served at lunch with readings from the books.

  Laid out after the Getty's literary supper club page (getty.edu, "Getty
  Supper Club: The Literary Gourmet"): an editorial page with a label column
  on the left and the content on the right, thin rules between sections, a
  menu that pairs each course with where it comes from, and "Know before you
  go". In Aké London's blue and white, with one blue band at the end.

  Head     trail, the title, a wide photo that opens as it arrives, and the
           facts strip (date, time, place, tickets) with the booking button.
  About    what it is.
  Menu     three courses, one per region; chefs and books are announced
           with the line-up, so each course says so (no invented dishes).
  How      the three ideas: from the page, three regions, book early.
  Know     the day around lunch, and the ticket notes.
  Band     blue: limited places, add it to a day ticket; the marquee in white.
*/
import { motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { Marquee } from "@/components/shared/page-kit";
import { Icon } from "@/components/ui/icons";
import { goodToKnow, londonDayPhotos, londonDayPlan, routes } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
const up: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.8, ease } }),
};

const lunch = londonDayPlan.find((p) => p.icon === "plate")!;
const hhmm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, "0") : "00"}`;
const photo = londonDayPhotos.plate ?? "/images/photos/DSC05161.jpg";

const FACTS: [string, string][] = [
  ["Date", "Saturday 3 July 2027"],
  ["Time", `Lunchtime, ${hhmm(lunch.from)} to ${hhmm(lunch.to)}`],
  ["Venue", "Gateway House, Woolwich"],
  ["Tickets", "An add-on to a day ticket · limited places"],
];

const COURSES = [
  { n: "I", region: "Southern Africa" },
  { n: "II", region: "East Africa" },
  { n: "III", region: "West Africa" },
];

const HOW = [
  { icon: "book" as const, t: "From the page", d: "Each dish starts as a passage in a novel. You hear the passage, then you taste it." },
  { icon: "plate" as const, t: "Three regions", d: "Chefs from Southern, East and West Africa, each cooking from a different book." },
  { icon: "cal" as const, t: "Book early", d: "Seats are limited. Chefs and books are announced with the line-up." },
];

const NOTES = goodToKnow.filter(([t]) => t !== "Age guidance");

export function EatPage() {
  const reduce = useReducedMotion();
  const anim = reduce ? {} : ({ initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.25 } } as const);

  return (
    <div className="lg pg blue eb">
      {/* ---------- head ---------- */}
      <header className="eb-head">
        <nav className="eb-trail" aria-label="Breadcrumb">
          <Link href={routes.london}>Aké London</Link>
          <i aria-hidden="true">/</i>
          <span aria-current="page">Eat the Book</span>
        </nav>
        <motion.p className="eb-kicker" variants={up} custom={0} {...anim}>
          Aké London · at lunchtime
        </motion.p>
        <h1 className="eb-title">
          <motion.span variants={up} custom={0.06} {...anim}>
            Eat the Book
          </motion.span>
        </h1>
        <motion.p className="eb-lede" variants={up} custom={0.14} {...anim}>
          Chefs from Southern, East and West Africa cook dishes described in African novels. Lunch is served with readings from the books the food comes from.
        </motion.p>

        <motion.figure
          className="eb-photo"
          initial={reduce ? false : { clipPath: "inset(0 0 100% 0 round 6px)" }}
          animate={{ clipPath: "inset(0 0 0% 0 round 6px)" }}
          transition={{ delay: 0.2, duration: 1.2, ease }}
        >
          <Image src={photo} alt="Lunch at the Aké Festival" fill priority sizes="(min-width: 1340px) 1240px, 92vw" />
          <figcaption>“You hear the passage, then you taste it.”</figcaption>
        </motion.figure>

        <motion.div className="eb-facts" variants={up} custom={0.1} {...anim}>
          <dl>
            {FACTS.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
          <Link className="eb-btn" href={routes.londonTickets}>
            Add Eat the Book
            <Arrow />
          </Link>
        </motion.div>
      </header>

      {/* ---------- about ---------- */}
      <Row id="eb-about" label="About" anim={anim}>
        <p className="eb-big">Each dish starts as a passage in a novel. You hear the passage, then you taste it.</p>
        <p>
          Chefs from Southern, East and West Africa, each cooking from a different book. Lunch is served with readings from the books the food comes from, at Gateway House in the
          middle of the Aké London day, between the morning and afternoon book chats.
        </p>
      </Row>

      {/* ---------- menu ---------- */}
      <Row id="eb-menu" label="The menu" note="Three courses, three regions." anim={anim}>
        <ol className="eb-menu">
          {COURSES.map((c, i) => (
            <motion.li key={c.n} variants={up} custom={0.08 * i} {...anim}>
              <span className="eb-course">Course {c.n}</span>
              <span className="eb-dish">
                <b>{c.region}</b>
                <i aria-hidden="true" />
                <em>A dish from a novel, read at the table</em>
              </span>
              <small>Chef and book announced with the line-up</small>
            </motion.li>
          ))}
        </ol>
      </Row>

      {/* ---------- how it works ---------- */}
      <Row id="eb-how" label="How it works" anim={anim}>
        <div className="eb-how">
          {HOW.map((h, i) => (
            <motion.article key={h.t} variants={up} custom={0.1 * i} {...anim}>
              <span className="eb-ic" aria-hidden="true">
                <Icon name={h.icon} />
              </span>
              <span className="eb-n">0{i + 1}</span>
              <h3>{h.t}</h3>
              <p>{h.d}</p>
            </motion.article>
          ))}
        </div>
      </Row>

      {/* ---------- know before you go ---------- */}
      <Row id="eb-know" label="Know before you go" anim={anim}>
        <div className="eb-know">
          <div className="eb-block">
            <h3>The day around lunch</h3>
            <ol className="eb-agenda">
              {londonDayPlan
                .filter((p) => p.icon !== "shop")
                .map((p) => (
                  <li key={`${p.from}-${p.t}`} className={p.icon === "plate" ? "on" : undefined}>
                    <time>{hhmm(p.from)}</time>
                    <span>
                      <b>{p.t}</b>
                      <small>{p.d}</small>
                    </span>
                  </li>
                ))}
            </ol>
          </div>
          {NOTES.map(([t, d]) => (
            <div className="eb-block" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </Row>

      {/* ---------- book: the page's one colour band ---------- */}
      <section className="eb-band" aria-labelledby="eb-band-t">
        <div className="eb-band-in">
          <div>
            <p className="eb-band-eye">Limited places</p>
            <h2 id="eb-band-t">Add it to a day ticket</h2>
            <p>Seats are limited. Chefs and books are announced with the line-up.</p>
          </div>
          <div className="eb-band-cta">
            <Link className="eb-btn light" href={routes.londonTickets}>
              Add Eat the Book
              <Arrow />
            </Link>
            <span>Saturday 3 July 2027 · Gateway House, Woolwich</span>
          </div>
        </div>
        <Marquee words={["Eat the Book", "Southern Africa", "East Africa", "West Africa"]} />
      </section>
    </div>
  );
}

/** One editorial row: a rule, the label on the left, the content on the right. */
function Row({ id, label, note, anim, children }: { id: string; label: string; note?: string; anim: object; children: React.ReactNode }) {
  return (
    <section className="eb-row" aria-labelledby={id}>
      <motion.div className="eb-label" variants={up} custom={0} {...anim}>
        <h2 id={id}>{label}</h2>
        {note && <p>{note}</p>}
      </motion.div>
      <motion.div className="eb-body" variants={up} custom={0.08} {...anim}>
        {children}
      </motion.div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
