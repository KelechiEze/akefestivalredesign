"use client";

/*
  About Us: Book Buzz Foundation, the team, the collaborators, contact, our
  story, privacy. /london/about passes city="London": London's collaborators
  only, and Aké London's own contact section, in blue.

  Hero       a festival photo; the foundation's line, the facts.
  Aké Team, Aké London Collaborators, Collaborators: see about-people.tsx
             (portrait cards that open in colour on hover; the tiers slide
             Partners → Sponsors → Supporters).
  Contact    the colour section, horizontal shutter. The details beside the
             frosted form, the topic chosen from chips.
  Our story  white, near the foot. Fourteen years drawn as a line that grows
             as you scroll (a new infographic is to come).
  Privacy    white. The four things the policy will cover, as numbered cards.
*/
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { contactTopics, londonContactTopics, londonPhotos, PRIVACY_UPDATED, privacyPoints, sec, socials } from "@/lib/site";
import { Collaborators, LDN_COLLAB, LondonCollaborators, Team } from "./about-people";
import { FieldError, SiteForm } from "@/components/ui/site-form";
import { sendContact } from "@/server/actions/forms";
import { SectionDock } from "@/components/shared/section-dock";
import { Chips, Field, PageHero, Reveal, SectionHead, Shutter, Submit } from "@/components/shared/page-kit";

const S = sec.about;
const STORY = "our-story";
type City = "London";
const TIMELINE = [
  { y: "2013", t: "The first Aké", d: "The festival begins in Nigeria." },
  { y: "2025", t: "Reclaiming Truth", d: "The 13th edition." },
  { y: "2026", t: "Native Intelligence", d: "The 14th edition, in Lagos." },
  { y: "2027", t: "Aké London", d: "The festival adds a day in London." },
];

export function AboutPage({ city }: { city?: City }) {
  const ldn = city === "London";
  return (
    <div className="lg pg">
      <PageHero
        id={S.bbf}
        eyebrow="Book Buzz Foundation"
        title="About Us"
        photo={ldn ? londonPhotos.gateway.src : "/images/gallery/2026-panel-state-of-verse-2.jpg"}
        photoPos={ldn ? "50% 45%" : "50% 30%"}
        text={
          <p>
            The Aké Arts &amp; Book Festival is organised by Book Buzz Foundation, a Nigerian non-profit that has run Aké for fourteen years. In 2027 the
            festival adds a day in London.
          </p>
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
      <Team />
      <LondonCollaborators />
      <Collaborators city={city} />
      {ldn ? <LondonContact /> : <Contact />}
      <Story />
      <Privacy />
      <SectionDock
        items={[
          { id: S.team, label: "Aké Team" },
          { id: LDN_COLLAB, label: "London collaborators" },
          { id: S.partners, label: "Collaborators" },
          { id: S.contact, label: "Contact" },
          { id: STORY, label: "Our story" },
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

/* ---------- Aké London's contact: blue, with London's details and the topic set to Aké London ---------- */
const WHATSAPP = socials.find((x) => x.label === "WhatsApp")?.href;
function LondonContact() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-dark pg-colour ab-contact ab-contact-ldn" id={S.contact} aria-labelledby="ab-c-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-glow" aria-hidden="true" />
      <div className="lg-wrap ab-contact-grid">
        <div>
          <SectionHead id="ab-c-t" dark tone="blue" eyebrow="Aké London · Saturday 3 July 2027" title="Contact Aké London" size="lg" />
          <Reveal as="p" className="lg-reg-text">
            Tickets, partnerships, press and stands for Aké London.
          </Reveal>
          <Reveal delay={0.1} className="lg-venue-in ab-card">
            <span className="lg-venue-ic" aria-hidden="true">
              <Pin />
            </span>
            <h3>Gateway House, Woolwich</h3>
            <p>
              Email <a href="mailto:office@akefestival.org">office@akefestival.org</a>
              {WHATSAPP && (
                <>
                  {" "}
                  or{" "}
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    chat on WhatsApp
                  </a>
                </>
              )}
              .
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <SiteForm className="ft-form ab-form" action={sendContact}>
            <div className="ft-fields">
              <Field id="c-name" label="Name" required auto="name" placeholder="Your name" />
              <Field id="c-email" label="Email" type="email" required auto="email" placeholder="you@example.com" />
            </div>
            <Chips name="c-topic" legend="About" options={londonContactTopics} />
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
          eyebrow="Your details"
          title="Privacy policy"
          side={`How Aké uses the details you give us, under Nigeria's Data Protection Act and UK GDPR. Last updated ${PRIVACY_UPDATED}.`}
        >
          <span className="ab-draft">Draft: for Aké to check before launch.</span>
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
