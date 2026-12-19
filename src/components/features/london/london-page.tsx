"use client";

/*
  Aké London · About the day, in logo blue and white.

  Hero         after the londonfirstsections.jpg reference: one big rounded
               card under the floating header. The London photo fills its
               top, a white wave sweeps across it, two white cards float on
               the wave (the festival tag, the days to go), and in the white
               below sit the title, the date line, the buttons and three
               quick facts.
  Then after the Studio-A reference:
  The day      a huge headline beside a tall photo and an angled photo slice,
               a "trusted by" style partner strip, then the day drawn from
               09:00 to 21:00.
  What's On    the four parts of the day: one big feature panel (a blue tint
               block cut into a photo with an arrow notch) and the numbered
               list beside it; hovering or tapping a part brings it forward.
  Waitlist     blue band, the sign-up on a frosted card.
  Getting there a big headline beside a photo in a slowly morphing blob,
               then the Elizabeth line drawn as you scroll.
  Take part    stands and partnership banners. Questions.
*/
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { at, calendarHref, LONDON_DATE, londonDay, londonDayPhotos, londonDayPlan, londonFaq, londonPartnerNames, photos, routes, sec } from "@/lib/site";
import { Icon } from "@/components/ui/icons";
import { SiteForm } from "@/components/ui/site-form";
import { waitlistSentCopy } from "@/components/ui/form-sent-modal";
import { sendWaitlist } from "@/server/actions/forms";
import { SectionDock } from "@/components/shared/section-dock";
import { Accordion, Arrow, Chips, DaysToGo, Field, LogoTile, Marquee, PillBtn, Reveal, SectionHead, Shutter, Submit } from "@/components/shared/page-kit";
import { LineJourney } from "./elizabeth-line";

const S = sec.london;
const DAY = "the-day";
const GETTING = "getting-there";
const INVOLVED = "take-part";
const FAQ = "faq";

export function LondonPage() {
  return (
    <div className="lg pg blue">
      <Hero />
      <TheDay />
      <WhatsOn />
      <Waitlist />
      <Getting />
      <TakePart />
      <Questions />
      <SectionDock
        items={[
          { id: DAY, label: "The day" },
          { id: S.day, label: "What’s On" },
          { id: S.waitlist, label: "Waitlist" },
          { id: GETTING, label: "Getting there" },
          { id: INVOLVED, label: "Take part" },
          { id: FAQ, label: "Questions" },
        ]}
      />
    </div>
  );
}

/* ---------- hero: after londonfirstsections.jpg ---------- */
const ease = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const reduce = useReducedMotion();
  const rise = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.9, ease } });
  const pop = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { delay: d, type: "spring" as const, stiffness: 260, damping: 20 } };
  return (
    <section className="lh" aria-labelledby="lh-title">
      <div className="lh-card">
        <motion.div className="lh-photo" initial={reduce ? false : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease }}>
          <Image src="/images/hero/london.png" alt="" fill priority sizes="100vw" />
        </motion.div>

        {/* the white wave across the photo */}
        <svg className="lh-wave" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
          <motion.path
            d="M0 150 C 180 60, 330 70, 520 150 S 880 330, 1100 250 S 1360 80, 1440 60 L1440 420 L0 420 Z"
            fill="#fff"
            initial={reduce ? false : { d: "M0 330 C 180 300, 330 310, 520 330 S 880 380, 1100 350 S 1360 300, 1440 300 L1440 420 L0 420 Z" }}
            animate={{ d: "M0 150 C 180 60, 330 70, 520 150 S 880 330, 1100 250 S 1360 80, 1440 60 L1440 420 L0 420 Z" }}
            transition={{ delay: 0.25, duration: 1.3, ease }}
          />
        </svg>

        {/* floating cards */}
        <motion.div className="lh-float lh-float-a" {...pop(0.9)}>
          <span className="lh-float-ic" aria-hidden="true">
            <svg viewBox="0 0 300 270">
              <ellipse cx="120" cy="52" rx="58" ry="32" transform="rotate(22 120 52)" strokeWidth="22" stroke="#F38A32" fill="none" />
              <ellipse cx="150" cy="122" rx="96" ry="44" transform="rotate(-16 150 122)" strokeWidth="24" stroke="#fff" fill="none" />
              <ellipse cx="150" cy="205" rx="130" ry="52" strokeWidth="26" stroke="#b9c4ff" fill="none" />
            </svg>
          </span>
          <span>
            <b>New · Aké London</b>
            <small>Early bird price until a date to be set</small>
          </span>
          <i className="lh-plus" aria-hidden="true">
            +
          </i>
        </motion.div>
        <motion.div className="lh-float lh-float-b" {...pop(1.05)}>
          <span className="lh-dots" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>
            <DaysToGo iso={LONDON_DATE} className="lh-days" />
            <small>days to go</small>
          </span>
        </motion.div>

        {/* the words, on the white */}
        <div className="lh-body">
          <div className="lh-copy">
            <motion.h1 id="lh-title" className="lh-title" {...rise(0.45)}>
              Save the date: <span>Aké Festival comes to London</span>
            </motion.h1>
            <motion.p className="lh-line" {...rise(0.55)}>
              <span>Saturday 3 July 2027 · 09:00 to 21:00</span>
              <em>Gateway House, Woolwich · Elizabeth line</em>
            </motion.p>
            <motion.div className="lh-ctas" {...rise(0.65)}>
              <a className="lh-btn" href={routes.londonTickets}>
                Early bird tickets
              </a>
              <a className="lh-btn ghost" href={`#${S.waitlist}`}>
                Join the waitlist
              </a>
              <a className="lh-btn ghost" href={calendarHref} target="_blank" rel="noreferrer">
                Add to calendar
              </a>
            </motion.div>
          </div>
          <motion.dl className="lh-stats" {...rise(0.75)}>
            <div>
              <dt>3 July</dt>
              <dd>Saturday, 2027</dd>
            </div>
            <div>
              <dt>09:00</dt>
              <dd>to 21:00</dd>
            </div>
            <div>
              <dt>Woolwich</dt>
              <dd>Gateway House</dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- the day ---------- */
const H0 = 9;
const H1 = 21;
const pct = (h: number) => `${((h - H0) / (H1 - H0)) * 100}%`;
/** which lane each part of the day sits in, so overlapping parts don't collide */
const ROWS = [0, 1, 2, 1, 1];

function TheDay() {
  const reduce = useReducedMotion();
  const inView = reduce ? {} : ({ initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.25 } } as const);
  const up = {
    hidden: { opacity: 0, y: 30 },
    show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.85, ease } }),
  };
  return (
    <section className="lg-sec ld-day sa-day" id={DAY} aria-labelledby="ld-day-t">
      <div className="lg-wrap">
        <div className="sa-top">
          <motion.div className="sa-copy" {...inView}>
            <motion.p className="sa-eye" variants={up} custom={0}>
              Saturday 3 July 2027
            </motion.p>
            <motion.h2 id="ld-day-t" className="sa-title" variants={up} custom={0.06}>
              One day of African books in London
            </motion.h2>
            <motion.p className="sa-lede" variants={up} custom={0.14}>
              For fourteen years, the Aké Arts &amp; Book Festival has brought writers, readers and artists together in Nigeria. On 3 July 2027 it spends a day
              in London, with writers from Africa and the diaspora, food from the books, a bookshop full of titles you rarely find here, and music and poetry to
              close the night.
            </motion.p>
            <motion.div className="sa-ctas" variants={up} custom={0.22}>
              <a className="sa-btn" href={routes.londonTickets}>
                Early bird tickets <Arrow />
              </a>
              <a className="sa-link" href={`#${S.day}`}>
                What&rsquo;s On <Arrow />
              </a>
            </motion.div>
          </motion.div>

          <motion.figure
            className="sa-photo"
            initial={reduce ? false : { clipPath: "inset(30% 0 0 0 round 6px)", opacity: 0 }}
            whileInView={{ clipPath: "inset(0% 0 0 0 round 6px)", opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease }}
          >
            <Image src={photos.lagosForLondon} alt="Aké Festival, Lagos" fill sizes="(max-width: 900px) 90vw, 36vw" />
            <figcaption className="lg-art-tag ld-photo-tag">Aké Festival, Lagos</figcaption>
          </motion.figure>

          <div className="sa-side">
            <motion.span
              className="sa-slice"
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.25, duration: 1, ease }}
            >
              <Image src={londonDayPhotos.mic ?? photos.lagosForLondon} alt="" fill sizes="220px" />
            </motion.span>
            <motion.p className="sa-note" variants={up} custom={0.3} {...inView}>
              Organised by Book Buzz Foundation.
            </motion.p>
            <a className="sa-scroll" href={`#${S.day}`} aria-label="What's On">
              <span>Scroll</span>
              <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true">
                <path d="M6 1v15M1 11l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* "trusted by" strip: the London partners */}
        <motion.div className="sa-partners" {...inView} variants={up} custom={0}>
          <p className="sa-partners-k">
            With thanks
            <b>London partners</b>
          </p>
          <div className="sa-partners-row">
            {londonPartnerNames.map((n) => (
              <LogoTile key={n} name={n} />
            ))}
          </div>
          <a className="sa-link" href={routes.londonPartners}>
            Become a partner <Arrow />
          </a>
        </motion.div>

        <DayClock />
      </div>
    </section>
  );
}

/** The day drawn from 09:00 to 21:00 (About the day and the Programme page). */
export function DayClock() {
  return (
    <div className="ld-clock" aria-label="The day, from 09:00 to 21:00">
      <div className="ld-hours" aria-hidden="true">
        {Array.from({ length: H1 - H0 + 1 }, (_, i) => (
          <span key={i} style={{ left: pct(H0 + i) }}>
            {String(H0 + i).padStart(2, "0")}:00
          </span>
        ))}
      </div>
      {/* the list watches the viewport (a fully clipped lane would never count as "in view") */}
      <motion.ul initial="off" whileInView="on" viewport={{ once: true, amount: 0.5 }} variants={{ on: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}>
        {londonDayPlan.map((p, i) => (
          <motion.li
            key={`${p.t}-${i}`}
            style={{ left: pct(p.from), width: `calc(${pct(p.to)} - ${pct(p.from)})`, "--row": ROWS[i] } as React.CSSProperties}
            className={`r${i}`}
            variants={{
              off: { clipPath: "inset(0 100% 0 0 round 5px)", opacity: 0.4 },
              on: { clipPath: "inset(0 0% 0 0 round 5px)", opacity: 1, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } },
            }}
          >
            <span className="ld-clock-ic">
              <Icon name={p.icon} />
            </span>
            <span className="ld-clock-t">
              <b>{p.t}</b>
              <small>{p.d}</small>
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

/* ---------- what's on: after the "01 / Brand Identity" block ---------- */
export function WhatsOn() {
  const [on, setOn] = useState(0);
  const reduce = useReducedMotion();
  const [icon, title, body] = londonDay[on];
  const photo = londonDayPhotos[icon];
  const href = icon === "plate" ? routes.londonEat : routes.londonProgramme;
  return (
    <section className="lg-sec pg-light ld-on sa-on" id={S.day} aria-labelledby="ld-on-t">
      <div className="lg-wrap">
        <SectionHead id="ld-on-t" tone="blue" title="What's On: what the day includes" />
        <div className="sa-feature">
          <Reveal className="sa-panel-wrap">
            <div className="sa-panel">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={title}
                  className="sa-panel-text"
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease }}
                >
                  <span className="sa-panel-n">{String(on + 1).padStart(2, "0")} /</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <a className="sa-link" href={href}>
                    {icon === "plate" ? "Eat the Book" : "The programme"} <Arrow />
                  </a>
                </motion.div>
              </AnimatePresence>
              <div className="sa-panel-img">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={title}
                    className="sa-panel-photo"
                    initial={reduce ? false : { opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease }}
                  >
                    {photo ? (
                      <Image src={photo} alt="" fill sizes="(max-width: 900px) 90vw, 40vw" />
                    ) : (
                      <span className="sa-panel-ic">
                        <Icon name={icon} />
                      </span>
                    )}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
          <ol className="sa-list">
            {londonDay.map(([ic, t], i) => (
              <Reveal as="li" key={t} delay={0.08 * i}>
                <button type="button" className={i === on ? "on" : undefined} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-pressed={i === on}>
                  <span className="sa-list-n">{String(i + 1).padStart(2, "0")} /</span>
                  <span className="sa-list-t">{t}</span>
                  <span className="sa-list-ic" aria-hidden="true">
                    <Icon name={ic} />
                  </span>
                </button>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- waitlist ---------- */
export function Waitlist() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-reg ld-wait has-marquee" id={S.waitlist} aria-labelledby="ld-wait-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-wrap lg-reg-grid ld-wait-grid">
        <div>
          <SectionHead id="ld-wait-t" dark tone="blue" eyebrow="The waitlist" title="Line-up announced soon" size="lg" />
          <Reveal as="p" className="lg-reg-text">
            Be first to hear who is coming, and get a reminder before early bird prices end.
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <SiteForm className="ft-form ld-form" action={sendWaitlist} sentCopy={waitlistSentCopy}>
            <div className="ft-fields">
              <Field id="l-first" label="First name" required auto="given-name" placeholder="Your first name" />
              <Field id="l-email" label="Email" type="email" required auto="email" placeholder="you@example.com" />
            </div>
            <div className="ft-row">
              <Chips name="l-city" legend="I'm interested in" options={["London", "Lagos", "Both"]} />
              <Submit>Sign up</Submit>
            </div>
          </SiteForm>
        </Reveal>
      </div>
      <Marquee words={["Aké London", "3 July 2027", "Gateway House", "Woolwich"]} />
    </section>
  );
}

/* ---------- getting there ---------- */
function Getting() {
  const reduce = useReducedMotion();
  return (
    <section className="lg-sec ld-getting sa-get" id={GETTING} aria-labelledby="ld-get-t">
      <div className="lg-wrap">
        <div className="sa-get-top">
          <div>
            <Reveal as="p" className="sa-eye">
              Woolwich · south-east London
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="ld-get-t" className="sa-title">
                Getting there
              </h2>
            </Reveal>
            <Reveal as="p" className="sa-lede" delay={0.12}>
              Gateway House is in Woolwich, south-east London. Woolwich station is on the Elizabeth line, so central London is a direct ride away.
            </Reveal>
          </div>
          <motion.div
            className="sa-blob"
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease }}
          >
            <Image src="/images/photos/DSC04137.jpg" alt="Gateway House, Woolwich" fill sizes="(max-width: 900px) 90vw, 50vw" />
          </motion.div>
        </div>
        <LineJourney />
      </div>
    </section>
  );
}

/* ---------- take part ---------- */
function TakePart() {
  const cards = [
    { icon: "shop" as const, t: "Stands and vendors", d: "Twelve paid stands for food, skincare, crafts and more.", cta: "Apply for a stand", href: routes.londonPartners, photo: "/images/gallery/IMG_9128.jpg" },
    { icon: "panel" as const, t: "Partner with us", d: "Partner, Sponsor, Supporter and Friends of packages.", cta: "Partnership enquiries", href: routes.londonPartners, photo: "/images/gallery/DSC04149.jpg" },
  ];
  return (
    <section className="lg-sec ld-take" id={INVOLVED} aria-labelledby="ld-take-t">
      <div className="lg-wrap">
        <SectionHead id="ld-take-t" tone="blue" eyebrow="Take part" title="Stands and partners" />
        <div className="ld-banners">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.1}>
              <a className="ld-banner" href={c.href}>
                <span className="ld-banner-img" aria-hidden="true">
                  <Image src={c.photo} alt="" fill sizes="(max-width: 900px) 92vw, 46vw" />
                </span>
                <span className="ld-banner-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ld-banner-body">
                  <span className="ld-banner-ic" aria-hidden="true">
                    <Icon name={c.icon} />
                  </span>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                  <span className="ld-banner-cta">
                    {c.cta} <Arrow />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- questions ---------- */
function Questions() {
  return (
    <section className="lg-sec ld-faq" id={FAQ} aria-labelledby="ld-faq-t">
      <div className="lg-wrap ld-faq-grid">
        <SectionHead id="ld-faq-t" tone="blue" eyebrow="Good to know" title="Questions" side="Still wondering? Write to us." >
          <PillBtn c={{ label: "Contact", href: at(routes.about, sec.about.contact), kind: "dark" }} />
        </SectionHead>
        <Accordion items={londonFaq.map(([q, a]) => ({ q, a }))} />
      </div>
    </section>
  );
}

