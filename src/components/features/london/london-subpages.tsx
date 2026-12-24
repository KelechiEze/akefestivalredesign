"use client";

/*
  Aké London's own pages under Festivals, in blue and white:

  LondonProgrammePage   hidden until the programme launches (PROGRAMME_LIVE):
                        the one-day programme as a simple table (time,
                        activity, details) and the PDF to download.
  LondonGuestsPage      the line-up is not out yet: what kind of guests to
                        expect, and the waitlist to hear first.
  LondonApplyPage       Volunteering, Vendors and Partners as three cards.
  LondonStayTunedPage   Volunteering: not taking applications, so
                        follow Aké's socials (the shared StayTuned block).
*/
import Link from "@/components/shared/site-link";
import { Icon } from "@/components/ui/icons";
import { StayTuned } from "@/components/shared/stay-tuned";
import { Arrow, PageHero, Reveal, SectionHead } from "@/components/shared/page-kit";
import { londonPhotos, londonProgramme, PROGRAMME_PDF, routes, type IconName } from "@/lib/site";
import { Waitlist } from "./london-page";

import { SwipeHint } from "@/components/shared/swipe-hint";
/* ---------- Programme ---------- */
export function LondonProgrammePage() {
  return (
    <div className="lg pg blue">
      <PageHero
        compact
        tone="blue"
        photo={londonPhotos.gatewaySide.src}
        eyebrow="Aké London · Saturday 3 July 2027"
        title="Programme"
        text={<p>One day at Gateway House, Woolwich. Download the programme, or read it below.</p>}
        ctas={[
          { label: "Download the programme (PDF)", href: PROGRAMME_PDF, out: true },
          { label: "Buy tickets", href: routes.londonTickets, kind: "ghost" },
        ]}
      />
      <section className="lg-sec ldp-day" aria-labelledby="ldp-day-t">
        <div className="lg-wrap">
          <SectionHead id="ldp-day-t" tone="blue" eyebrow="Saturday 3 July 2027" title="The programme" />
          <div className="ldp-table-wrap">
            <table className="ldp-table">
              <thead>
                <tr>
                  <th scope="col">Time</th>
                  <th scope="col">Activity</th>
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {londonProgramme.map((r) => (
                  <tr key={`${r.time}-${r.activity}`}>
                    <td>{r.time}</td>
                    <th scope="row">{r.activity}</th>
                    <td>{r.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Waitlist />
    </div>
  );
}

/* ---------- Guests ---------- */
const EXPECT: [IconName, string, string][] = [
  ["book", "Writers", "Novelists, poets and essayists from Africa and the diaspora, in book chats and readings."],
  ["panel", "Thinkers", "Panels on the ideas behind the books: language, memory, migration and the future of publishing."],
  ["mic", "Performers", "Musicians and spoken-word artists for Word and Song, the evening that closes the day."],
  ["plate", "Cooks", "The chefs behind Eat the Book, cooking dishes straight from the pages of African novels."],
];

export function LondonGuestsPage() {
  return (
    <div className="lg pg blue">
      <PageHero
        compact
        tone="blue"
        photo={londonPhotos.pier.src}
        eyebrow="Aké London · Saturday 3 July 2027"
        title="Guests"
        text={<p>The Aké London line-up is announced soon. Join the waitlist to hear first.</p>}
        ctas={[
          { label: "Join the waitlist", href: "#waitlist" },
          { label: "Buy tickets", href: routes.londonTickets, kind: "ghost" },
        ]}
      />
      <section className="lg-sec ldg" aria-labelledby="ldg-t">
        <div className="lg-wrap">
          <SectionHead id="ldg-t" tone="blue" eyebrow="Who to expect" title="The kind of guests on the day" />
          <ul className="ldg-grid m-swipe">
            {EXPECT.map(([ic, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.07}>
                <span className="ldg-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="ldg-ic" aria-hidden="true">
                  <Icon name={ic} />
                </span>
                <b>{t}</b>
                <small>{d}</small>
                <span className="ldg-soon">Names announced soon</span>
              </Reveal>
            ))}
          </ul>
          <SwipeHint />
        </div>
      </section>
      <Waitlist />
    </div>
  );
}

/* ---------- Apply ---------- */
const ROLES: { icon: IconName; t: string; d: string; cta: string; href: string }[] = [
  { icon: "panel", t: "Volunteering", d: "Help run the day at Gateway House, from the doors to the bookshop.", cta: "Volunteering", href: routes.londonVolunteer },
  { icon: "shop", t: "Vendors", d: "Bring a stand: food and drink, books, fashion, crafts and beauty.", cta: "Apply for a stand", href: routes.londonVendors },
  { icon: "book", t: "Partners", d: "Put your brand in front of 500 to 800 readers for a full day in London.", cta: "Partner packages", href: routes.londonPartners },
];

export function LondonApplyPage() {
  return (
    <div className="lg pg blue">
      <PageHero
        compact
        tone="blue"
        photo={londonPhotos.arsenal.src}
        eyebrow="Aké London · Saturday 3 July 2027"
        title="Apply"
        text={<p>Volunteer, bring a stand or partner with the first Aké London.</p>}
      />
      <section className="lg-sec lg-inv" aria-labelledby="lda-t">
        <div className="lg-wrap">
          <SectionHead id="lda-t" tone="blue" eyebrow="Take part" title="Get involved" side="Join the team, bring a stand, or partner with the day." />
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
    </div>
  );
}

/* ---------- Volunteering / Vendors ---------- */
export function LondonStayTunedPage({ kind }: { kind: "volunteering" | "vendors" }) {
  return (
    <div className="lg pg blue">
      <PageHero
        compact
        tone="blue"
        photo={kind === "vendors" ? londonPhotos.gatewayEntrance.src : londonPhotos.stationSquare.src}
        eyebrow="Aké London · Apply"
        title={kind === "vendors" ? "Vendors" : "Volunteering"}
        text={
          <p>
            {kind === "vendors"
              ? "Stands at Aké London: food and drink, books, fashion, crafts and beauty, for 500 to 800 readers."
              : "Volunteers keep Aké running. Help on the day at Gateway House, Woolwich."}
          </p>
        }
      />
      <StayTuned kind={kind} city="London" other={kind === "vendors" ? routes.londonVolunteer : routes.londonVendors} />
    </div>
  );
}
