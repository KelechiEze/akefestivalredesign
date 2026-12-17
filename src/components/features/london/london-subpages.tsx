"use client";

/*
  Aké London's own pages under Festivals, in blue and white:

  LondonProgrammePage   the day from 09:00 to 21:00, then the four parts of
                        the day (What's On) and the waitlist.
  LondonGuestsPage      the line-up is not out yet: what kind of guests to
                        expect, and the waitlist to hear first.
  LondonApplyPage       Volunteering, Vendors and Partners as three cards.
  LondonStayTunedPage   Volunteering / Vendors: not taking applications, so
                        follow Aké's socials (the shared StayTuned block).
*/
import Link from "@/components/shared/site-link";
import { Icon } from "@/components/ui/icons";
import { StayTuned } from "@/components/shared/stay-tuned";
import { Arrow, PageHero, Reveal, SectionHead } from "@/components/shared/page-kit";
import { routes, type IconName } from "@/lib/site";
import { DayClock, Waitlist, WhatsOn } from "./london-page";

/* ---------- Programme ---------- */
export function LondonProgrammePage() {
  return (
    <div className="lg pg blue">
      <PageHero
        compact
        tone="blue"
        photo="/images/gallery/DSC04384.jpg"
        eyebrow="Aké London · Saturday 3 July 2027"
        title="Programme"
        text={<p>One day at Gateway House, Woolwich: book chats and panels, Eat the Book at lunch, the bookshop all day and Word and Song to close.</p>}
        ctas={[
          { label: "Get tickets", href: routes.londonTickets },
          { label: "Eat the Book", href: routes.londonEat, kind: "ghost" },
        ]}
        facts={[
          { dt: "Doors", dd: "09:00" },
          { dt: "Ends", dd: "21:00" },
          { dt: "Venue", dd: "Gateway House" },
        ]}
      />
      <section className="lg-sec ldp-day" aria-labelledby="ldp-day-t">
        <div className="lg-wrap">
          <SectionHead id="ldp-day-t" tone="blue" eyebrow="09:00 to 21:00" title="The day, hour by hour" side="Session times and speakers are added here as the line-up is announced." />
          <DayClock />
        </div>
      </section>
      <WhatsOn />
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
        photo="/images/gallery/IMG_8290.jpg"
        eyebrow="Aké London · Saturday 3 July 2027"
        title="Guests"
        text={<p>The Aké London line-up is announced soon. Join the waitlist to hear first.</p>}
        ctas={[
          { label: "Join the waitlist", href: "#waitlist" },
          { label: "Aké Lagos guests", href: routes.lagosGuests, kind: "ghost" },
        ]}
      />
      <section className="lg-sec ldg" aria-labelledby="ldg-t">
        <div className="lg-wrap">
          <SectionHead id="ldg-t" tone="blue" eyebrow="Who to expect" title="The kind of guests on the day" />
          <ul className="ldg-grid">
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
        </div>
      </section>
      <Waitlist />
    </div>
  );
}

/* ---------- Apply ---------- */
const ROLES: { icon: IconName; t: string; d: string; cta: string; href: string }[] = [
  { icon: "panel", t: "Volunteering", d: "Help run the day at Gateway House, from the doors to the bookshop.", cta: "Volunteering", href: routes.londonVolunteer },
  { icon: "shop", t: "Vendors", d: "Bring a stand: food and drink, books, fashion, crafts and beauty.", cta: "Vendors", href: routes.londonVendors },
  { icon: "book", t: "Partners", d: "Put your brand in front of 500 to 800 readers for a full day in London.", cta: "Partner packages", href: routes.londonPartners },
];

export function LondonApplyPage() {
  return (
    <div className="lg pg blue">
      <PageHero
        compact
        tone="blue"
        photo="/images/gallery/DSC_2830.jpg"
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
        photo={kind === "vendors" ? "/images/gallery/IMG_9125.jpg" : "/images/gallery/DSC04137.jpg"}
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
