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
  Past festivals white. The editions, in colour, each picture easing in on hover.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useScrollLock } from "@/lib/use-scroll-lock";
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
  strands,
  theme2026,
  whatsOn,
  whatsOnPhotos,
  youtubeChannel,
  type Session,
} from "@/lib/site";
import { Arrow, EchoTitle, Eyebrow, Reveal, Shutter, ease } from "@/components/shared/motion-kit";

const S = sec.lagos;
const noopSub = () => () => {};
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
            <Image src="/images/theme/2026-theme.png" alt="The 2026 theme artwork, Native Intelligence" fill sizes="(max-width: 900px) 90vw, 44vw" />
            <motion.span className="lg-art-glare" style={{ background: glare }} aria-hidden="true" />
          </motion.div>
          <span className="lg-art-tag">Aké 2026 · Theme artwork</span>
        </Reveal>

        <div>
          <Eyebrow>The theme</Eyebrow>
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
    <section ref={ref} className="lg-sec pg-light lg-prog" id={S.programme} aria-labelledby="lg-prog-t">
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow>19 to 21 November 2026</Eyebrow>
            <EchoTitle id="lg-prog-t">
              Programme
            </EchoTitle>
          </div>
          <div className="lg-headside">
            <p>Three days of book chats, panels, film, poetry and music. Open a session for its people and its recording.</p>
            <button type="button" className="lg-btn dark fx" aria-disabled="true" title="The 2026 programme PDF is coming soon">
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
  const mounted = useSyncExternalStore(noopSub, () => true, () => false);
  const step = (d: number) => setCur((c) => (c === null ? c : (c + d + guests2026.length) % guests2026.length));

  return (
    <section className="lg-sec lg-guests" id={S.guests} aria-labelledby="lg-guests-t">
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow>Who came in 2026</Eyebrow>
            <EchoTitle id="lg-guests-t">Guests</EchoTitle>
          </div>
          <div className="lg-headside">
            <p>Writers, panellists, performers and hosts from the 2026 programme. Open a guest to meet them and their session.</p>
            <Link className="lg-btn dark fx" href={at(routes.media, sec.media.onDemand)}>
              Watch their sessions <Arrow />
            </Link>
          </div>
        </div>

        <ul className="lg-ggrid">
          {guests2026.map((gu, i) => (
            <Reveal as="li" key={gu.name} delay={(i % 3) * 0.07}>
              <button type="button" className="lg-gcard" onClick={() => setCur(i)} aria-haspopup="dialog">
                <span className="lg-gcard-photo">
                  <Image src={gu.photo} alt="" fill sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw" />
                  <span className="lg-gcard-role">{gu.role}</span>
                  <span className="lg-gcard-more" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="16" height="16">
                      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
                <span className="lg-gcard-name">{gu.name}</span>
                {gu.book && <span className="lg-gcard-book">{gu.book}</span>}
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
      {mounted && createPortal(<GuestPanel i={cur} onClose={() => setCur(null)} onStep={step} />, document.body)}
    </section>
  );
}

/* ---------- one guest, opened ---------- */
function GuestPanel({ i, onClose, onStep }: { i: number | null; onClose: () => void; onStep: (d: number) => void }) {
  useScrollLock(i !== null, ".lg-gpanel");
  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, onClose, onStep]);
  const g = i === null ? null : guests2026[i];
  const s = g ? byId(g.session) : null;

  return (
    <AnimatePresence>
      {g && s && (
        <motion.div className="lg-gmodal" role="dialog" aria-modal="true" aria-label={g.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="lg-gveil" onClick={onClose} />
          <motion.div
            className="lg-gpanel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={g.name} className="lg-gpanel-in" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <span className="lg-gpanel-photo">
                  <Image src={g.photo} alt={g.name} fill sizes="(max-width: 760px) 70vw, 340px" />
                  {g.credit && <small className="lg-gpanel-credit">{g.credit}</small>}
                </span>
                <div className="lg-gpanel-text">
                  <p className="lg-gpanel-k">
                    {g.role} · Aké 2026
                  </p>
                  <h3>{g.name}</h3>
                  {g.book && (
                    <p className="lg-gpanel-book">
                      <small>Book</small> <em>{g.book}</em>
                    </p>
                  )}
                  <p className="lg-gpanel-bio">{g.bio ?? `${g.name} joined the 2026 festival as ${g.role === "Host" ? "the host of" : g.role === "Performer" ? "the performer in" : "a guest in"} the session below.`}</p>
                  <div className="lg-gpanel-session">
                    <small>{s.kind}</small>
                    <b>{s.title}</b>
                    <span>{s.when}</span>
                  </div>
                  <a className="lg-btn dark fx" href={ytUrl(s)} target="_blank" rel="noopener noreferrer">
                    {s.yt ? "Watch the session" : "On our YouTube channel"} <Arrow out />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="lg-gpanel-nav">
              <button type="button" onClick={() => onStep(-1)} aria-label="Previous guest">
                <Arrow back />
              </button>
              <button type="button" onClick={() => onStep(1)} aria-label="Next guest">
                <Arrow />
              </button>
            </div>
            <button type="button" className="lg-gpanel-close" onClick={onClose} aria-label="Close" autoFocus>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================= What's On ================= */
export function WhatsOnBlock() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light lg-on" id={S.whatsOn} aria-labelledby="lg-on-t">
      <div className="lg-wrap">
        <div className="lg-head">
          <div>
            <Eyebrow>Eight ways in</Eyebrow>
            <EchoTitle id="lg-on-t">
              {"What's On"}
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
                <a className={`lg-oncard${photo ? "" : " nophoto"}`} href={`${routes.lagosWhatsOn}#${strands.find((x) => x.title === title)?.slug ?? ""}`}>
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
          <div className="lg-venue-in">
            <span className="lg-venue-ic" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            </span>
            <h3>Festival venue and where to stay</h3>
            <p>Venue, map and nearby hotels for 2027 go here with the dates. One page per year, so old venue details never linger.</p>
            <span className="lg-venue-tag">Announced with the 2027 dates</span>
            <Link className="lg-venue-go" href={`${routes.lagosProgramme}#${S.venue}`}>
              See the 2026 venue and hotels <Arrow />
            </Link>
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
  { icon: "panel" as const, t: "Volunteer", d: "Help run three days of sessions, signings and shows.", cta: "Apply to volunteer", href: routes.lagosVolunteer },
  { icon: "shop" as const, t: "Vendors", d: "Food, books, crafts and fashion stands at the festival.", cta: "Apply for a stand", href: routes.lagosVendors },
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
                    {p.note && <small>{p.note}</small>}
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
