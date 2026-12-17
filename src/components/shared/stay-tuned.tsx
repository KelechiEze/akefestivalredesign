"use client";

/*
  Stay tuned: shown on Volunteering and Vendors (Lagos and London) while
  Aké is not taking applications. No form: a closed-for-now status, the
  line "stay on top of our news", and a bento of Aké's social accounts, each
  tile opening the account in a new tab. Instagram takes the big tile.

  Each tile fills with the platform's colour from the bottom on hover (a
  transform, so it costs nothing on scroll). Lagos pages use red accents,
  London pages blue (the page's `.ldn` wrapper).
*/
import Link from "@/components/shared/site-link";
import { SocialIcon } from "@/components/ui/icons";
import { Arrow, Reveal } from "@/components/shared/page-kit";
import { socialAccounts } from "@/lib/site";

const WHY: Record<"volunteering" | "vendors", { what: string; who: string; posts: string[] }> = {
  volunteering: {
    what: "volunteer",
    who: "volunteers",
    posts: ["The call for volunteers, the day it opens", "Roles, dates and how to apply", "Behind the scenes from the festival team"],
  },
  vendors: {
    what: "vendor",
    who: "vendors",
    posts: ["The call for stands, the day it opens", "Stand sizes, prices and deadlines", "The marketplace line-up, as it fills"],
  },
};

export function StayTuned({ kind, city, other }: { kind: "volunteering" | "vendors"; city: "Lagos" | "London"; other: string }) {
  const w = WHY[kind];
  const [big, ...rest] = socialAccounts;
  return (
    <section className="lg-sec st" aria-labelledby="st-t">
      <div className="lg-wrap st-grid">
        <div className="st-copy">
          <Reveal as="p" className="st-status">
            <i aria-hidden="true" /> Not taking {w.what} applications right now
          </Reveal>
          <Reveal as="h2" id="st-t" className="st-title" delay={0.05}>
            Stay on top of <em>our news</em>
          </Reveal>
          <Reveal as="p" className="st-lead" delay={0.1}>
            When Aké {city} opens its call for {w.who}, we post it on our socials first. Follow Aké so you hear the moment it goes live.
          </Reveal>
          <Reveal as="ul" className="st-list" delay={0.15}>
            {w.posts.map((p) => (
              <li key={p}>
                <span aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12">
                    <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {p}
              </li>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <Link className="lgs-other st-other" href={other}>
              {kind === "vendors" ? "Looking to volunteer instead?" : "Want a stand at the festival?"} <Arrow />
            </Link>
          </Reveal>
        </div>

        <ul className="st-bento" aria-label="Aké on social media">
          {[big, ...rest].map((a, i) => (
            <Reveal as="li" key={a.label} delay={0.08 * i} className={i === 0 ? "st-big" : undefined}>
              <a className={`st-tile ${a.label.toLowerCase()}`} href={a.href} target="_blank" rel="noopener noreferrer">
                <span className="st-fill" aria-hidden="true" />
                <span className="st-ic">
                  <SocialIcon name={a.label} size={i === 0 ? 28 : 22} />
                </span>
                <span className="st-t">
                  <b>{a.label}</b>
                  <small>{a.handle}</small>
                </span>
                <span className="st-go">
                  Follow <Arrow out />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
