"use client";

/*
  Aké London · About the day, in logo blue and white.

  Hero         after the londonfirstsections.jpg reference: one big rounded
               card under the floating header. The London photo fills its
               top, a white wave sweeps across it, two white cards float on
               the wave (the early bird price, the days to go), and in the
               white below sit the title, the date line, the buttons and
               three quick facts.
  The day      a huge headline beside a tall photo and an angled photo slice.
  About the day every part of the day in its own box, in a row; clicking a
               box opens what it is, what it includes and which tickets
               include it (Eat the Book lives here, not on a page of its own).
  Waitlist     blue band, the sign-up on a frosted card.
  Questions    the London FAQ, and a link to the London contact.
*/
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/shared/site-link";
import { at, LONDON_DATE, londonActivities, londonFaq, londonPhotos, routes, sec } from "@/lib/site";
import { Icon } from "@/components/ui/icons";
import { SiteForm } from "@/components/ui/site-form";
import { sendWaitlist } from "@/server/actions/forms";
import { SectionDock } from "@/components/shared/section-dock";
import { Accordion, Arrow, Chips, DaysToGo, Field, Marquee, PillBtn, Reveal, SectionHead, Shutter, Submit } from "@/components/shared/page-kit";

import { SwipeHint } from "@/components/shared/swipe-hint";
const S = sec.london;
const DAY = "the-day";
const FAQ = "faq";

export function LondonPage() {
  return (
    <div className="lg pg blue">
      <Hero />
      <TheDay />
      <AboutTheDay />
      <Waitlist />
      <Questions />
      <SectionDock
        items={[
          { id: DAY, label: "The day" },
          { id: S.day, label: "About the day" },
          { id: S.waitlist, label: "Waitlist" },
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
          <Image src="/images/hero/london-2027.jpg" alt="" fill priority sizes="100vw" />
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
            <b>Early Bird · £50</b>
            <small>On sale until Sunday 31 January 2027</small>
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
              <Link className="lh-btn" href={routes.londonTickets}>
                Buy tickets
              </Link>
              <a className="lh-btn ghost" href={`#${S.waitlist}`}>
                Join the waitlist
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
              <Link className="sa-btn" href={routes.londonTickets}>
                Buy tickets <Arrow />
              </Link>
              <a className="sa-link" href={`#${S.day}`}>
                About the day <Arrow />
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
            <Image src={londonPhotos.gateway.src} alt={londonPhotos.gateway.alt} fill sizes="(max-width: 900px) 90vw, 36vw" />
            <figcaption className="lg-art-tag ld-photo-tag">Gateway House, Woolwich</figcaption>
            <a className="pg-credit" href={londonPhotos.gateway.href} target="_blank" rel="noopener noreferrer">
              Photo: {londonPhotos.gateway.credit}
            </a>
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
              <Image src={londonPhotos.elizabethLine.src} alt="" fill sizes="220px" />
            </motion.span>
            <motion.p className="sa-note" variants={up} custom={0.3} {...inView}>
              Organised by Book Buzz Foundation.
            </motion.p>
            <a className="sa-credit" href={londonPhotos.elizabethLine.href} target="_blank" rel="noopener noreferrer">
              Woolwich station photo: {londonPhotos.elizabethLine.credit}
            </a>
            <a className="sa-scroll" href={`#${S.day}`} aria-label="About the day">
              <span>Scroll</span>
              <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true">
                <path d="M6 1v15M1 11l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ---------- about the day: one box per part of the day ----------
   The boxes sit edge to edge; one is always open and its details (with a
   photo) show underneath. The open box moves on by itself every 5 seconds,
   round and round, with a bar along its foot timing it. It pauses while the
   pointer or keyboard focus is in the section, while it is off screen, and
   while the tab is hidden; tapping a box opens it and restarts the count. */
const ATD_MS = 5000;

export function AboutTheDay() {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();
  const box = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const seen = useInView(box, { amount: 0.25 });
  const [hidden, setHidden] = useState(false);
  const a = londonActivities[on];
  const n = londonActivities.length;
  const running = seen && !held && !hidden;

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setOn((i) => (i + 1) % n), ATD_MS);
    return () => window.clearTimeout(id);
  }, [running, on, n]);

  // phones: the boxes swipe sideways, so bring the open one into view (sideways only)
  useEffect(() => {
    const ul = row.current;
    const li = ul?.children[on] as HTMLElement | undefined;
    if (!ul || !li || ul.scrollWidth <= ul.clientWidth + 2) return;
    ul.scrollTo({ left: li.offsetLeft - ul.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
  }, [on, reduce]);

  return (
    <section
      ref={box}
      className="lg-sec pg-light atd"
      id={S.day}
      aria-labelledby="atd-t"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      // only keyboard focus holds it (a tap also focuses the box, and shouldn't stop it)
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
    >
      <div className="lg-wrap">
        <SectionHead id="atd-t" tone="blue" eyebrow="What’s On · Saturday 3 July 2027" title="About the day" side="Each part of the day in turn, or tap a box to see it." />
        <ul ref={row} className="atd-row m-swipe">
          {londonActivities.map((x, i) => (
            <Reveal as="li" key={x.t} delay={0.06 * i}>
              <button
                type="button"
                className={`atd-box${i === on ? " on" : ""}`}
                onClick={() => setOn(i)}
                aria-pressed={i === on}
                aria-controls="atd-info"
              >
                <span className="atd-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="atd-ic" aria-hidden="true">
                  <Icon name={x.icon} />
                </span>
                <b>{x.t}</b>
                <small>{x.line}</small>
                <span className="atd-more" aria-hidden="true">
                  {i === on ? "Showing below" : "What is it?"}
                  <i>+</i>
                </span>
                {i === on && (
                  <span
                    key={`${on}-${running}`}
                    className="atd-timer"
                    aria-hidden="true"
                    style={{ animationDuration: `${ATD_MS}ms`, animationPlayState: running ? "running" : "paused" }}
                  />
                )}
              </button>
            </Reveal>
          ))}
        </ul>
        <SwipeHint />
        <div id="atd-info" className="atd-info-wrap" aria-live={running ? "off" : "polite"}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={a.t}
              className="atd-info"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
            >
              <div className="atd-info-photo">
                <Image src={a.photo.src} alt={a.photo.alt} fill sizes="(max-width: 760px) 92vw, 40vw" />
              </div>
              <div className="atd-info-body">
                <p className="atd-info-k">
                  {String(on + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  {a.when && <span>{a.when}</span>}
                  {a.price && <span>{a.price}</span>}
                </p>
                <h3>{a.t}</h3>
                <ul className="atd-points">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="atd-tix">
                  <em>Included with</em>
                  {a.tickets.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </p>
                <Link className="sa-btn" href={routes.londonTickets}>
                  Buy tickets <Arrow />
                </Link>
              </div>
            </motion.article>
          </AnimatePresence>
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
          <SiteForm className="ft-form ld-form" action={sendWaitlist} sentVariant="waitlist">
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

/* ---------- questions ---------- */
function Questions() {
  return (
    <section className="lg-sec ld-faq" id={FAQ} aria-labelledby="ld-faq-t">
      <div className="lg-wrap ld-faq-grid">
        <SectionHead id="ld-faq-t" tone="blue" eyebrow="Good to know" title="Questions" side="Still wondering? Write to us." >
          <PillBtn c={{ label: "Contact Aké London", href: at(routes.about, sec.about.contact), kind: "dark" }} />
        </SectionHead>
        <Accordion items={londonFaq.map(([q, a]) => ({ q, a }))} />
      </div>
    </section>
  );
}

