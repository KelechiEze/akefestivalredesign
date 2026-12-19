"use client";

/*
  About Us: Book Buzz Foundation, the team, the partners, contact, privacy.

  Hero       a festival photo; the foundation's line, the address, the facts.
  Our story  white. Fourteen years drawn as a line that grows as you scroll,
             from the first Aké to the day in London, each year rising in.
  Team       white, after the team sections of Framer templates: a big
             "people behind Aké" headline whose words light up as it scrolls
             (a CSS view timeline, no script), the director as a large
             feature card, the team as portrait cards (the name and role
             slide up on hover), and the Board of Trustees as a row.
  Partners   warm white. Every partner as a tile: the logo rests in black and
             its colour wipes up on hover (as on the home page).
  Contact    dark, horizontal shutter. The address beside the frosted form,
             the topic chosen from chips.
  Privacy    white. The four things the policy will cover, as numbered cards.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { contactTopics, londonPartnerNames, partners, privacyPoints, sec, team, trustees } from "@/lib/site";
import { FieldError, SiteForm } from "@/components/ui/site-form";
import { sendContact } from "@/server/actions/forms";
import { SectionDock } from "@/components/shared/section-dock";
import { Arrow, Chips, Field, LogoTile, PageHero, Reveal, SectionHead, Shutter, Submit } from "@/components/shared/page-kit";

const S = sec.about;
const STORY = "our-story";
const allPartners = [...partners.map((p) => p.name), ...londonPartnerNames.filter((n) => !n.startsWith("Sterling"))];
const TIMELINE = [
  { y: "2013", t: "The first Aké", d: "The festival begins in Nigeria." },
  { y: "2025", t: "Reclaiming Truth", d: "The 13th edition." },
  { y: "2026", t: "Native Intelligence", d: "The 14th edition, in Lagos." },
  { y: "2027", t: "Aké London", d: "The festival adds a day in London." },
];

export function AboutPage() {
  return (
    <div className="lg pg">
      <PageHero
        id={S.bbf}
        eyebrow="Book Buzz Foundation"
        title="About Us"
        photo="/images/hero/about.png"
        photoPos="50% 30%"
        text={
          <>
            <p>
              The Aké Arts &amp; Book Festival is organised by Book Buzz Foundation, a Nigerian non-profit that has run Aké for fourteen years. In
              2027 the festival adds a day in London.
            </p>
            <p className="ab-addr">
              <Pin /> Book Buzz Foundation, 34 Ajanaku Street, Off Salvation Road, Awuse Estate, Opebi, Ikeja, Lagos.
            </p>
          </>
        }
        ctas={[
          { label: "Contact us", href: `#${S.contact}` },
          { label: "Meet the team", href: `#${S.team}`, kind: "ghost" },
        ]}
        facts={[
          { dt: "Years", dd: "14" },
          { dt: "Cities", dd: "Lagos · London" },
          { dt: "Since", dd: "2013" },
        ]}
      />
      <Story />
      <Team />
      <Partners />
      <Contact />
      <Privacy />
      <SectionDock
        items={[
          { id: STORY, label: "Our story" },
          { id: S.team, label: "Team" },
          { id: S.partners, label: "Partners" },
          { id: S.contact, label: "Contact" },
          { id: S.privacy, label: "Privacy" },
        ]}
      />
    </div>
  );
}

function Pin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

/* ---------- our story ---------- */
function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const grow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section ref={ref} className="lg-sec ab-story" id={STORY} aria-labelledby="ab-story-t">
      <div className="lg-wrap">
        <SectionHead id="ab-story-t" eyebrow="Our story" title="Fourteen years of Aké" side="Writers, readers and artists, brought together in Nigeria every year since 2013, and from 2027 for a day in London." />
        <div className="ab-line">
          <span className="ab-rail" aria-hidden="true">
            <motion.i style={reduce ? undefined : { scaleX: grow }} />
          </span>
          <ol>
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.y} delay={i * 0.12} className={i === TIMELINE.length - 1 ? "ldn" : undefined}>
                <span className="ab-dot" aria-hidden="true" />
                <span className="ab-y">{t.y}</span>
                <b>{t.t}</b>
                <small>{t.d}</small>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- team ---------- */
const LINE = "Fourteen years of Aké, run by a small team in Lagos who love books, readers and the people who write them.";
function Team() {
  const [lead, ...rest] = team;
  const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <section className="lg-sec ab-team" id={S.team} aria-labelledby="ab-tm-t">
      <div className="lg-wrap">
        <div className="abt-top">
          <Reveal as="p" className="abt-pill">
            <i aria-hidden="true" /> Book Buzz Foundation
          </Reveal>
          <Reveal as="p" className="abt-ed" delay={0.05}>
            {team.length} people · {trustees.length} trustees
          </Reveal>
        </div>
        <Reveal as="h2" id="ab-tm-t" className="abt-title" delay={0.08}>
          Meet the <em>team</em>
        </Reveal>

        {/* each word lights up as the line scrolls through the screen */}
        <p className="abt-statement">
          {LINE.split(" ").map((w, i) => (
            <span key={i} className="abt-w">
              {w}{" "}
            </span>
          ))}
        </p>

        <div className="atm-grid">
          <Reveal className="atm-lead">
            <span className="atm-photo">
              <Image src={lead.photo} alt={lead.name} fill sizes="(max-width: 900px) 92vw, 42vw" />
            </span>
            <span className="atm-lead-t">
              <small>{lead.role}</small>
              <b>{lead.name}</b>
              {lead.note && <span>{lead.note}</span>}
            </span>
          </Reveal>
          <ul className="atm-people">
            {rest.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 0.07}>
                <span className="atm-photo">
                  <Image src={m.photo} alt={m.name} fill sizes="(max-width: 560px) 46vw, (max-width: 900px) 44vw, 22vw" />
                </span>
                <span className="atm-card-t">
                  <b>{m.name}</b>
                  <small>{m.role}</small>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="atm-board">
          <p className="atm-board-k">Board of Trustees</p>
          <ul>
            {trustees.map((n) => (
              <li key={n}>
                <span aria-hidden="true">{initials(n)}</span>
                {n}
              </li>
            ))}
          </ul>
          <Link className="lgs-other" href={`#${S.contact}`}>
            Work with us <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- partners ---------- */
function Partners() {
  return (
    <section className="lg-sec ab-partners" id={S.partners} aria-labelledby="ab-p-t">
      <div className="lg-wrap">
        <SectionHead id="ab-p-t" eyebrow="With thanks" title="Partners" side="The organisations behind Aké Lagos and Aké London.">
          <Link className="pm-link" href={`#${S.contact}`}>
            Become a partner <Arrow />
          </Link>
        </SectionHead>
        <div className="pg-logos ab-logos">
          {allPartners.map((n, i) => (
            <Reveal key={n} delay={(i % 4) * 0.06}>
              <LogoTile name={n} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
function Contact() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-dark pg-colour ab-contact" id={S.contact} aria-labelledby="ab-c-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-glow" aria-hidden="true" />
      <div className="lg-wrap ab-contact-grid">
        <div>
          <SectionHead id="ab-c-t" dark eyebrow="Write to us" title="Contact us" size="lg" />
          <Reveal as="p" className="lg-reg-text">
            General questions, partnerships, press and stands.
          </Reveal>
          <Reveal delay={0.1} className="lg-venue-in ab-card">
            <span className="lg-venue-ic" aria-hidden="true">
              <Pin />
            </span>
            <h3>Book Buzz Foundation</h3>
            <p>34 Ajanaku Street, Off Salvation Road, Awuse Estate, Opebi, Ikeja, Lagos.</p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <SiteForm className="ft-form ab-form" action={sendContact}>
            <div className="ft-fields">
              <Field id="c-name" label="Name" required auto="name" placeholder="Your name" />
              <Field id="c-email" label="Email" type="email" required auto="email" placeholder="you@example.com" />
            </div>
            <Chips name="c-topic" legend="About" options={contactTopics} />
            <div className="ft-field">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="c-msg" required maxLength={5000} placeholder="How can we help?" />
              <FieldError name="c-msg" />
            </div>
            <div className="ft-row">
              <span />
              <Submit>Send message</Submit>
            </div>
          </SiteForm>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- privacy ---------- */
function Privacy() {
  return (
    <section className="lg-sec ab-privacy" id={S.privacy} aria-labelledby="ab-pr-t">
      <div className="lg-wrap">
        <SectionHead
          id="ab-pr-t"
          eyebrow="UK GDPR"
          title="Privacy policy"
          side="London visitors are covered by UK GDPR, so the site needs a real privacy page: what we collect (newsletter, tickets, contact), why, how long we keep it and how to ask for it to be deleted."
        >
          <span className="ab-draft">Text to be written and checked before launch.</span>
        </SectionHead>
        <ol className="ab-points">
          {privacyPoints.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 0.07}>
              <span className="ab-pn">{p.n}</span>
              <b>{p.t}</b>
              <small>{p.d}</small>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
