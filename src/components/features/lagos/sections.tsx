"use client";

/*
  Aké Lagos: the sections below the hero, light and dark in turn.

  Theme          white. The theme artwork tilts toward the pointer; the four
                 things the theme protects open one at a time.
  Programme      dark, horizontal shutter. Day tabs with a sliding highlight;
                 each session opens to its card, people and recording.
  Guests         white. An index of names; a card of their session follows
                 the pointer.
  What's On      dark, vertical shutter. Eight strands; a light follows the
                 pointer across the grid and each card fills with a photo.
  Register       red, horizontal shutter. The 2027 call to action, the venue
                 note, and a slow marquee.
  Get involved   white. Three ways to take part.
  Past festivals white. The editions, each revealing its picture on hover.
*/
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import {
  at,
  guests2026,
  NEWSLETTER,
  pastFestivals,
  programme2026,
  routes,
  sec,
  sessions,
  theme2026,
  whatsOn,
  whatsOnPhotos,
  youtubeChannel,
  type Session,
} from "@/lib/site";
import { Arrow, EchoTitle, Eyebrow, Reveal, Shutter, ease } from "./kit";

const S = sec.lagos;
const byId = (id: string) => sessions.find((s) => s.id === id) as Session;
const ytUrl = (s: Session) => (s.yt ? `https://www.youtube.com/watch?v=${s.yt}` : youtubeChannel);

/* ================= Theme ================= */
export function ThemeBlock() {
  const t = theme2026;
  const [open, setOpen] = useState(0);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 16 });
  const sry = useSpring(ry, { stiffness: 120, damping: 16 });
  const glareX = useTransform(sry, [-10, 10], ["20%", "80%"]);
  const glare = useTransform(glareX, (x) => `radial-gradient(60% 50% at ${x} 20%, rgba(255,255,255,0.45), transparent 60%)`);

  return (
    <section className="lg-sec lg-theme" id={S.theme} aria-labelledby="lg-theme-t">
      <div className="lg-wrap lg-theme-grid">
        <Reveal className="lg-art-wrap">
          <motion.div
            className="lg-art"
            style={{ rotateX: srx, rotateY: sry }}
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const r = e.currentTarget.getBoundingClientRect();
              ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
              rx.set(((e.clientY - r.top) / r.height - 0.5) * -12);
            }}
            onPointerLeave={() => {
              rx.set(0);
              ry.set(0);
            }}
          >
            <Image src="/images/2026_theme.png" alt="The 2026 theme artwork, Native Intelligence" fill sizes="(max-width: 900px) 90vw, 44vw" />
            <motion.span className="lg-art-glare" style={{ background: glare }} aria-hidden="true" />
          </motion.div>
          <span className="lg-art-tag">Aké 2026 · Theme artwork</span>
        </Reveal>

        <div>
          <Eyebrow>The 2026 theme</Eyebrow>
          <EchoTitle id="lg-theme-t">Native Intelligence</EchoTitle>
          <Reveal as="p" className="lg-lede">
            <em>Native Intelligence</em> argued for the lasting value of deep reading. Writers, artists and thinkers asked what we
            lose when machines do our thinking, and what African knowledge, memory and storytelling can still teach.
          </Reveal>
          <Reveal as="p" className="lg-question" delay={0.1}>
            “{t.question}”
          </Reveal>
          <ul className="lg-pillars">
            {t.pillars.map((p, i) => (
              <Reveal as="li" key={p.n} delay={0.05 * i} className={open === i ? "on" : undefined}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}>
                  <span className="n">{p.n}</span>
                  <span className="t">{p.t}</span>
                  <span className="plus" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.p
                      key="d"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease }}
                    >
                      <span>{p.d}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ================= Programme ================= */
export function ProgrammeBlock() {
  const ref = useRef<HTMLElement>(null);
  const [day, setDay] = useState(2);
  const [open, setOpen] = useState<string | null>("sat-09:50");
  const d = programme2026[day];

  return (
    <section ref={ref} className="lg-sec lg-dark lg-prog" id={S.programme} aria-labelledby="lg-prog-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-glow" aria-hidden="true" />
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow dark>19 to 21 November 2026</Eyebrow>
            <EchoTitle id="lg-prog-t" e2="#ffc79a">
              Programme
            </EchoTitle>
          </div>
          <div className="lg-headside">
            <p>Three days of book chats, panels, film, poetry and music. Open a session for its people and its recording.</p>
            <button type="button" className="lg-btn ghost fx" aria-disabled="true" title="The 2026 programme PDF is coming soon">
              Download PDF <span className="lg-soon">Soon</span>
            </button>
          </div>
        </div>

        <div className="lg-days" role="tablist" aria-label="Festival days">
          {programme2026.map((p, i) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={day === i}
              className={day === i ? "on" : undefined}
              onClick={() => {
                setDay(i);
                setOpen(null);
              }}
            >
              {day === i && <motion.span layoutId="lg-day" className="lg-day-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <b>{p.day}</b>
              <span>{p.date}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ol
            key={d.key}
            className="lg-rows"
            role="tabpanel"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease }}
          >
            {d.rows.map((row, i) => {
              const key = `${d.key}-${row.time}`;
              if ("tbc" in row) {
                return (
                  <li key={key} className="lg-row tbc" style={{ "--i": i } as React.CSSProperties}>
                    <span className="lg-time">{row.time}</span>
                    <span className="lg-row-main">
                      <span className="lg-kind">To be added</span>
                      <span className="lg-row-t">A session from the 2026 programme</span>
                    </span>
                  </li>
                );
              }
              const s = byId(row.session);
              const isOpen = open === key;
              return (
                <li key={key} className={`lg-row${isOpen ? " open" : ""}`}>
                  <button type="button" className="lg-row-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : key)}>
                    <span className="lg-time">{row.time}</span>
                    <span className="lg-row-main">
                      <span className="lg-kind">{s.kind}</span>
                      <span className="lg-row-t">{s.title}</span>
                    </span>
                    <span className="lg-row-x" aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="more"
                        className="lg-row-more"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                      >
                        <div className="lg-row-card">
                          <span className="lg-row-img">
                            <Image src={s.thumb} alt={`${s.title}, programme card`} fill sizes="(max-width: 760px) 90vw, 340px" />
                          </span>
                          <div>
                            <p className="lg-row-people">{s.people}</p>
                            <p className="lg-row-when">{s.when}</p>
                            <a className="lg-btn fx" href={ytUrl(s)} target="_blank" rel="noreferrer">
                              {s.yt ? "Watch the recording" : "On our YouTube channel"} <Arrow out />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </motion.ol>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ================= Guests ================= */
export function GuestsBlock() {
  const [cur, setCur] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const fx = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.6 });
  const fy = useSpring(my, { stiffness: 260, damping: 26, mass: 0.6 });
  const vx = useMotionValue(0);
  const tilt = useSpring(useTransform(vx, [-30, 30], [-8, 8], { clamp: true }), { stiffness: 200, damping: 20 });
  const g = cur !== null ? guests2026[cur] : null;
  const gs = g ? byId(g.session) : null;

  return (
    <section className="lg-sec lg-guests" id={S.guests} aria-labelledby="lg-guests-t">
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow>Who came in 2026</Eyebrow>
            <EchoTitle id="lg-guests-t">Guests</EchoTitle>
          </div>
          <div className="lg-headside">
            <p>Writers, panellists, performers and hosts from the 2026 programme. Each name opens their session.</p>
            <Link className="lg-btn dark fx" href={at(routes.media, sec.media.onDemand)}>
              Watch their sessions <Arrow />
            </Link>
          </div>
        </div>

        <div
          ref={listRef}
          className="lg-glist"
          onPointerMove={(e) => {
            const r = listRef.current?.getBoundingClientRect();
            if (!r) return;
            vx.set(e.clientX - r.left - mx.get());
            mx.set(e.clientX - r.left);
            my.set(e.clientY - r.top);
          }}
          onPointerLeave={() => setCur(null)}
        >
          {guests2026.map((gu, i) => {
            const s = byId(gu.session);
            return (
              <Reveal key={gu.name} delay={(i % 2) * 0.06}>
                <a
                  className={`lg-g${cur === i ? " on" : ""}`}
                  href={ytUrl(s)}
                  target="_blank"
                  rel="noreferrer"
                  onPointerEnter={(e) => e.pointerType === "mouse" && setCur(i)}
                  onFocus={() => setCur(i)}
                >
                  <span className="lg-g-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="lg-g-name">{gu.name}</span>
                  <span className="lg-g-meta">
                    <span className="lg-g-role">{gu.role}</span>
                    <span className="lg-g-s">{s.title}</span>
                  </span>
                  <span className="lg-g-arrow">
                    <Arrow out />
                  </span>
                </a>
              </Reveal>
            );
          })}

          <motion.div
            className="lg-gfloat"
            aria-hidden="true"
            style={{ x: fx, y: fy, rotate: tilt }}
            animate={{ opacity: g ? 1 : 0, scale: g ? 1 : 0.7 }}
            transition={{ duration: 0.3, ease }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {gs && (
                <motion.span
                  key={gs.id}
                  className="lg-gfloat-img"
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <Image src={gs.thumb} alt="" fill sizes="300px" />
                </motion.span>
              )}
            </AnimatePresence>
            {gs && <span className="lg-gfloat-cap">{gs.kind}</span>}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ================= What's On ================= */
export function WhatsOnBlock() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-dark lg-on" id={S.whatsOn} aria-labelledby="lg-on-t">
      <Shutter target={ref} dir="v" />
      <div className="lg-glow" aria-hidden="true" />
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow dark>Eight ways in</Eyebrow>
            <EchoTitle id="lg-on-t" e2="#ffc79a">
              What’s On
            </EchoTitle>
          </div>
          <div className="lg-headside">
            <p>Eight ways into the festival. Each opens the matching sessions in the programme.</p>
          </div>
        </div>
        <div
          className="lg-ongrid"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
          }}
        >
          {whatsOn.map(([icon, title, body], i) => {
            const photo = whatsOnPhotos[icon];
            return (
              <Reveal key={title} delay={(i % 4) * 0.07}>
                <a className={`lg-oncard${photo ? "" : " nophoto"}`} href={`#${S.programme}`}>
                  {photo && (
                    <span className="lg-onphoto" aria-hidden="true">
                      <Image src={photo} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" />
                    </span>
                  )}
                  <span className="lg-on-top">
                    <span className="lg-on-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="lg-on-ic">
                      <Icon name={icon} />
                    </span>
                  </span>
                  <span className="lg-on-t">{title}</span>
                  <span className="lg-on-b">{body}</span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================= Register and venue ================= */
export function RegisterBlock() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-reg" id={S.register} aria-labelledby="lg-reg-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-wrap lg-reg-grid">
        <div>
          <Eyebrow dark>Register</Eyebrow>
          <EchoTitle id="lg-reg-t" className="lg" e1="#f38a32" e2="#ffc79a">
            See you in 2027
          </EchoTitle>
          <Reveal as="p" className="lg-reg-text">
            Registration for 2026 is closed. Tickets for 2027 open when the dates are announced, still paid in naira through
            Paystack.
          </Reveal>
          <Reveal delay={0.1}>
            <Link className="lg-btn light fx" href={NEWSLETTER}>
              Tell me when 2027 opens <Arrow />
            </Link>
          </Reveal>
        </div>
        <Reveal className="lg-venue" delay={0.15}>
          <div id={S.venue} className="lg-venue-in">
            <span className="lg-venue-ic" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            </span>
            <h3>Festival venue and where to stay</h3>
            <p>Venue, map and nearby hotels for 2027 go here with the dates. One page per year, so old venue details never linger.</p>
            <span className="lg-venue-tag">Announced with the 2027 dates</span>
          </div>
        </Reveal>
      </div>
      <div className="lg-marquee" aria-hidden="true">
        <div>
          {Array.from({ length: 2 }, (_, k) => (
            <span key={k}>
              Aké Lagos <i>✦</i> 2027 <i>✦</i> Arts &amp; Book Festival <i>✦</i> Lagos <i>✦</i>&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Get involved ================= */
const ROLES = [
  { icon: "panel" as const, t: "Volunteer", d: "Help run three days of sessions, signings and shows.", cta: "Apply to volunteer", href: at(routes.about, sec.about.contact) },
  { icon: "shop" as const, t: "Vendors", d: "Food, books, crafts and fashion stands at the festival.", cta: "Apply for a stand", href: at(routes.about, sec.about.contact) },
  { icon: "mic" as const, t: "Press pass", d: "Accreditation for journalists and content creators.", cta: "Apply for a pass", href: at(routes.media, sec.media.press) },
];
export function InvolvedBlock() {
  return (
    <section className="lg-sec lg-inv" id={S.getInvolved} aria-labelledby="lg-inv-t">
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow>Take part</Eyebrow>
            <EchoTitle id="lg-inv-t">Get involved</EchoTitle>
          </div>
          <div className="lg-headside">
            <p>Join the team, bring a stand, or cover the festival.</p>
          </div>
        </div>
        <div className="lg-invgrid">
          {ROLES.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.08}>
              <Link className="lg-invcard" href={r.href}>
                <span className="lg-inv-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="lg-inv-ic">
                  <Icon name={r.icon} />
                </span>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
                <span className="lg-inv-cta">
                  {r.cta} <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Past festivals ================= */
export function PastBlock() {
  return (
    <section className="lg-sec lg-past" id={S.past} aria-labelledby="lg-past-t">
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow>Since 2013</Eyebrow>
            <EchoTitle id="lg-past-t">Past festivals</EchoTitle>
          </div>
          <div className="lg-headside">
            <p>Fourteen editions of Aké, each with its own theme, guests and recordings.</p>
          </div>
        </div>
        <div className="lg-pastgrid">
          {pastFestivals.map((p, i) => (
            <Reveal key={p.year} delay={i * 0.08}>
              <article className="lg-pastcard">
                <span className={`lg-past-img${p.contain ? " contain" : ""}`} aria-hidden="true">
                  <Image src={p.img} alt="" fill sizes="(max-width: 900px) 90vw, 33vw" />
                </span>
                <span className="lg-past-year">{p.year}</span>
                <span className="lg-past-foot">
                  <span>
                    <b>{p.title}</b>
                    <small>{p.note}</small>
                  </span>
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
