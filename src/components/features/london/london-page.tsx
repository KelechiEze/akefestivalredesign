"use client";

/*
  Aké London · About the day. The London pages speak the Aké Lagos page's
  language in logo blue and navy, with orange still the spark.

  Hero         the London photo under the header; the save-the-date line, the
               day and place, and a glass ticket that leans to the pointer with
               the days to go rolling up.
  The day      white. One day of African books in London, and the day itself
               drawn from 09:00 to 21:00: each part slides in along its hours.
  What's On    navy, vertical shutter. The four parts of the day as cards that
               fill with a photo (or colour) on hover.
  Waitlist     blue band, horizontal shutter. The sign-up on a frosted card.
  Getting there white. The Elizabeth line drawn as you scroll.
  Take part    warm white. Stands and partnership cards that fill blue.
  Partners, Questions.
*/
import Image from "next/image";
import { motion } from "motion/react";
import { useRef } from "react";
import { at, calendarHref, LONDON_DATE, londonDay, londonDayPhotos, londonDayPlan, londonFaq, londonPartnerNames, photos, routes, sec } from "@/lib/site";
import { Icon } from "@/components/ui/icons";
import { SiteForm } from "@/components/ui/site-form";
import { SectionDock } from "@/components/shared/section-dock";
import { Accordion, Arrow, Chips, DaysToGo, Field, LogoTile, Marquee, PageHero, PillBtn, Reveal, SectionHead, Shutter, Submit, TiltCard } from "@/components/shared/page-kit";
import { LineJourney } from "./elizabeth-line";

const S = sec.london;
const DAY = "the-day";
const GETTING = "getting-there";
const INVOLVED = "take-part";
const FAQ = "faq";

export function LondonPage() {
  return (
    <div className="lg pg blue">
      <PageHero
        tone="blue"
        eyebrow="New · Aké London"
        title="Save the date:"
        titleTail="Aké Festival comes to London"
        size="lg"
        photo="/images/hero/london.png"
        photoPos="72% 30%"
        line={
          <>
            <span>Saturday 3 July 2027 · 09:00 to 21:00</span>
            <em>Gateway House, Woolwich · Elizabeth line</em>
          </>
        }
        ctas={[
          { label: "Early bird tickets", href: routes.londonTickets },
          { label: "Join the waitlist", href: `#${S.waitlist}`, kind: "ghost" },
          { label: "Add to calendar", href: calendarHref, kind: "ghost" },
        ]}
        art={<Ticket />}
      />
      <TheDay />
      <WhatsOn />
      <Waitlist />
      <Getting />
      <TakePart />
      <Partners />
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

/* ---------- the glass ticket ---------- */
function Ticket() {
  return (
    <TiltCard className="ld-ticket" max={9}>
      <svg className="ld-ticket-rings" viewBox="0 0 300 270" aria-hidden="true">
        <ellipse cx="120" cy="42" rx="58" ry="32" transform="rotate(22 120 42)" strokeWidth="9" stroke="#F38A32" fill="none" />
        <ellipse cx="150" cy="112" rx="96" ry="44" transform="rotate(-16 150 112)" strokeWidth="11" stroke="#7F93F0" fill="none" />
        <ellipse cx="150" cy="200" rx="142" ry="56" strokeWidth="15" stroke="#3A54D0" fill="none" />
      </svg>
      <span className="ld-ticket-k">Aké Festival London</span>
      <span className="ld-ticket-d">3</span>
      <span className="ld-ticket-m">July 2027</span>
      <span className="ld-ticket-rule" aria-hidden="true" />
      <span className="ld-ticket-count">
        <DaysToGo iso={LONDON_DATE} />
        <span>days to go</span>
      </span>
      <span className="ld-ticket-early">Early bird price until a date to be set</span>
    </TiltCard>
  );
}

/* ---------- the day ---------- */
const H0 = 9;
const H1 = 21;
const pct = (h: number) => `${((h - H0) / (H1 - H0)) * 100}%`;
/** which lane each part of the day sits in, so overlapping parts don't collide */
const ROWS = [0, 1, 2, 1, 1];

function TheDay() {
  return (
    <section className="lg-sec ld-day" id={DAY} aria-labelledby="ld-day-t">
      <div className="lg-wrap">
        <div className="ld-day-grid">
          <div>
            <SectionHead id="ld-day-t" tone="blue" eyebrow="Saturday 3 July 2027" title="One day of African books in London" />
            <Reveal as="p" className="lg-lede">
              For fourteen years, the Aké Arts &amp; Book Festival has brought writers, readers and artists together in Nigeria. On 3 July 2027 it
              spends a day in London, with writers from Africa and the diaspora, food from the books, a bookshop full of titles you rarely find
              here, and music and poetry to close the night.
            </Reveal>
            <Reveal as="p" className="ld-by" delay={0.1}>
              Organised by Book Buzz Foundation.
            </Reveal>
          </div>
          <Reveal delay={0.12} className="ld-day-photo">
            <TiltCard className="ld-photo" max={6}>
              <Image src={photos.lagosForLondon} alt="Aké Festival, Lagos" fill sizes="(max-width: 900px) 90vw, 44vw" />
              <span className="lg-art-tag ld-photo-tag">Aké Festival, Lagos</span>
            </TiltCard>
          </Reveal>
        </div>

        {/* the day, 09:00 to 21:00 */}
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
                  off: { clipPath: "inset(0 100% 0 0 round 16px)", opacity: 0.4 },
                  on: { clipPath: "inset(0 0% 0 0 round 16px)", opacity: 1, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } },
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
      </div>
    </section>
  );
}

/* ---------- what's on ---------- */
function WhatsOn() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light ld-on" id={S.day} aria-labelledby="ld-on-t">
      <div className="lg-wrap">
        <SectionHead id="ld-on-t" tone="blue" title="What's On: what the day includes" />
        {/* the day as a festival grid: photo first, the words beneath, the whole tile a link */}
        <ol className="ld-tiles">
          {londonDay.map(([icon, title, body], i) => {
            const photo = londonDayPhotos[icon];
            const href = icon === "plate" ? routes.londonEat : `#${DAY}`;
            return (
              <Reveal as="li" key={title} delay={i * 0.08}>
                <a className="ld-tile" href={href}>
                  <span className="ld-tile-img">
                    {photo && <Image src={photo} alt="" fill sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 22vw" />}
                    <span className="ld-tile-sweep" aria-hidden="true" />
                    <span className="ld-tile-ic" aria-hidden="true">
                      <Icon name={icon} />
                    </span>
                  </span>
                  <span className="ld-tile-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="ld-tile-t">
                    <span>{title}</span> <Arrow />
                  </h3>
                  <p className="ld-tile-b">{body}</p>
                </a>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------- waitlist ---------- */
function Waitlist() {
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
          <SiteForm className="ft-form ld-form">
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
  return (
    <section className="lg-sec ld-getting" id={GETTING} aria-labelledby="ld-get-t">
      <div className="lg-wrap">
        <SectionHead
          id="ld-get-t"
          tone="blue"
          eyebrow="Woolwich · south-east London"
          title="Getting there"
          side="Gateway House is in Woolwich, south-east London. Woolwich station is on the Elizabeth line, so central London is a direct ride away."
        >
          <PillBtn c={{ label: "Venue & Travel", href: routes.londonVenue, kind: "dark" }} />
        </SectionHead>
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

/* ---------- partners ---------- */
function Partners() {
  return (
    <section className="lg-sec ld-partners" aria-labelledby="ld-p-t">
      <div className="lg-wrap">
        <SectionHead id="ld-p-t" tone="blue" eyebrow="With thanks" title="London partners">
          <a className="pm-link" href={routes.londonPartners}>
            Become a partner <Arrow />
          </a>
        </SectionHead>
        <div className="pg-logos">
          {londonPartnerNames.map((n, i) => (
            <Reveal key={n} delay={i * 0.06}>
              <LogoTile name={n} />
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

