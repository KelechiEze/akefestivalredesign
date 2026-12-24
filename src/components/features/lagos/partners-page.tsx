"use client";

/*
  Aké Lagos › Partners.

  Hero      a festival photo; what partnering with Aké Lagos reaches.
  Partners  white. Every Lagos partner as a logo tile (the colour wipes up
            on hover, as on the home page).
  Why       white. The festival in numbers, as cards.
  Become    red, the page's one colour section: write to the team.
*/
import { useRef } from "react";
import Link from "@/components/shared/site-link";
import { at, partners, routes, sec } from "@/lib/site";
import { Arrow, LogoTile, PageHero, Reveal, SectionHead, Shutter } from "@/components/shared/page-kit";

import { SwipeHint } from "@/components/shared/swipe-hint";
const CONTACT = at(routes.about, sec.about.contact);
const NUMBERS = [
  { n: "14", t: "Editions", d: "Every November since 2013, in Abeokuta and then Lagos." },
  { n: "3", t: "Days", d: "Book chats, panels, film, art, music and poetry." },
  { n: "24", t: "Events in 2026", d: "Including 11 book chats and six panels." },
  { n: "100s", t: "Writers and readers", d: "From across Africa and the diaspora, every year." },
];

export function LagosPartnersPage() {
  return (
    <div className="lg pg">
      <PageHero
        compact
        photo="/images/gallery/2026-panel-granta-2.jpg"
        photoPos="50% 35%"
        eyebrow="Aké Lagos · partners"
        title="Partners"
        text={<p>The organisations that make the Aké Arts &amp; Book Festival possible in Lagos, every November.</p>}
        ctas={[
          { label: "Become a partner", href: "#become" },
          { label: "Aké London partners", href: routes.londonPartners, kind: "ghost" },
        ]}
      />
      <section className="lg-sec ab-partners" aria-labelledby="lp-t">
        <div className="lg-wrap">
          <SectionHead id="lp-t" eyebrow="With thanks" title="Our Lagos partners" side="Banks, foundations, missions and the Lagos State Government." />
          <div className="pg-logos ab-logos">
            {partners.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.06}>
                <LogoTile name={p.name} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="lg-sec lpn" aria-labelledby="lpn-t">
        <div className="lg-wrap">
          <SectionHead id="lpn-t" eyebrow="Why Aké" title="The festival in numbers" />
          <ol className="ab-points m-swipe">
            {NUMBERS.map((x, i) => (
              <Reveal as="li" key={x.t} delay={i * 0.07}>
                <span className="ab-pn">{x.n}</span>
                <b>{x.t}</b>
                <small>{x.d}</small>
              </Reveal>
            ))}
          </ol>
          <SwipeHint />
        </div>
      </section>
      <Become />
    </div>
  );
}

function Become() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-dark pg-colour lpb" id="become" aria-labelledby="lpb-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-glow" aria-hidden="true" />
      <div className="lg-wrap lpb-in">
        <SectionHead id="lpb-t" dark eyebrow="Partner with Aké" title="Become a partner" size="lg" />
        <Reveal as="p" className="lg-reg-text">
          Sponsor a session, a strand or the whole festival. Write to the team and we will send the 2027 partnership packages.
        </Reveal>
        <Reveal delay={0.1}>
          <Link className="lgs-other lpb-go" href={CONTACT}>
            Write to us <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
