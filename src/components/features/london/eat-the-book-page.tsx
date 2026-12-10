"use client";

/*
  Aké London · Eat the Book: chefs cook dishes described in African novels,
  served at lunch with readings from the books.

  Hero    navy. A plate made of the Aké rings turns slowly round the photo of
          the dish (a passage read aloud over it), leaning to the pointer.
  Menu    white. The three ideas set as a menu card: course numbers, dotted
          leaders, Georgia italic; each course warms on hover, and the line
          "you hear the passage, then you taste it" sits between them.
  Book    blue band: limited places, add it to a day ticket.
*/
import { useRef } from "react";
import { routes } from "@/lib/site";
import { Icon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/wire";
import { Marquee, PageHero, PillBtn, Reveal, SectionHead, TiltCard } from "@/components/shared/page-kit";

const COURSES = [
  { icon: "book" as const, t: "From the page", d: "Each dish starts as a passage in a novel. You hear the passage, then you taste it." },
  { icon: "plate" as const, t: "Three regions", d: "Chefs from Southern, East and West Africa, each cooking from a different book." },
  { icon: "cal" as const, t: "Book early", d: "Seats are limited. Chefs and books are announced with the line-up." },
];

export function EatPage() {
  return (
    <div className="lg pg blue">
      <PageHero
        photo="/images/photos/DSC05161.jpg"
        photoPos="50% 30%"
        tone="blue"
        eyebrow="Aké London · at lunchtime"
        title="Eat the Book"
        size="lg"
        text={
          <p>
            Chefs from Southern, East and West Africa cook dishes described in African novels. Lunch is served with readings from the books the food
            comes from.
          </p>
        }
        line={
          <>
            <span>Saturday 3 July 2027 · at lunchtime</span>
            <em>Limited places · add it to a day ticket</em>
          </>
        }
        ctas={[{ label: "Add Eat the Book", href: routes.londonTickets }]}
        facts={[
          { dt: "When", dd: "Lunchtime" },
          { dt: "Chefs from", dd: "3 regions" },
          { dt: "Places", dd: "Limited" },
        ]}
        art={<Plate />}
      />
      <Menu />
      <BookIt />
    </div>
  );
}

function Plate() {
  return (
    <TiltCard className="et-plate" max={8}>
      <svg className="et-rim" viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="192" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="2" strokeDasharray="2 10" />
        <ellipse cx="200" cy="200" rx="176" ry="176" fill="none" stroke="#F38A32" strokeWidth="10" strokeDasharray="300 820" strokeLinecap="round" />
        <ellipse cx="200" cy="200" rx="160" ry="160" fill="none" stroke="#7F93F0" strokeWidth="12" strokeDasharray="420 600" strokeDashoffset="-260" strokeLinecap="round" />
        <ellipse cx="200" cy="200" rx="144" ry="144" fill="none" stroke="#3A54D0" strokeWidth="14" strokeDasharray="520 400" strokeDashoffset="-520" strokeLinecap="round" />
      </svg>
      <span className="et-dish">
        <Photo london label="A plate from a novel, read aloud" />
      </span>
      <span className="et-quote">“You hear the passage, then you taste it.”</span>
    </TiltCard>
  );
}

function Menu() {
  return (
    <section className="lg-sec et-menu" aria-labelledby="et-m-t">
      <div className="lg-wrap">
        <SectionHead id="et-m-t" tone="blue" eyebrow="On the menu" title="Lunch, from the novels" side="Three courses of an idea: the page, the regions, and a seat at the table." />
        <div className="et-card">
          <p className="et-card-head">
            <span>Aké London</span>
            <em>Eat the Book</em>
            <span>3 July 2027</span>
          </p>
          <ol>
            {COURSES.map((c, i) => (
              <Reveal as="li" key={c.t} delay={i * 0.1}>
                <span className="et-n">{["I", "II", "III"][i]}</span>
                <span className="et-ic" aria-hidden="true">
                  <Icon name={c.icon} />
                </span>
                <span className="et-body">
                  <span className="et-line">
                    <b>{c.t}</b>
                    <i aria-hidden="true" />
                  </span>
                  <small>{c.d}</small>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function BookIt() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light et-book has-marquee" aria-labelledby="et-b-t">
      <div className="lg-wrap lg-reg-grid">
        <div>
          <SectionHead id="et-b-t" tone="blue" eyebrow="Limited places" title="Add it to a day ticket" size="lg" />
          <Reveal as="p" className="lg-reg-text">
            Seats are limited. Chefs and books are announced with the line-up.
          </Reveal>
          <Reveal delay={0.1}>
            <PillBtn c={{ label: "Add Eat the Book", href: routes.londonTickets }} />
          </Reveal>
        </div>
        <Reveal className="lg-venue-in et-when" delay={0.15}>
          <span className="lg-venue-ic" aria-hidden="true">
            <Icon name="plate" />
          </span>
          <h3>Saturday 3 July 2027 · at lunchtime</h3>
          <p>Lunch from three chefs, with readings. Add it to a day pass.</p>
          <span className="lg-venue-tag">Gateway House, Woolwich</span>
        </Reveal>
      </div>
      <Marquee words={["Eat the Book", "Southern Africa", "East Africa", "West Africa"]} />
    </section>
  );
}
