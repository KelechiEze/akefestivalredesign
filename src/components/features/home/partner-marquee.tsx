/*
  Home: the partners band, an endless marquee of partner logos on white.

  Every logo rests in black. On hover its colour version wipes up over the
  black one from the bottom on a curved edge, the logo lifts and grows a
  touch, and a soft glow in the partner's colour gathers beneath the card.

  Two rows glide in opposite directions. Each row draws its list twice and
  slides by exactly one copy, so the loop has no seam; the list is doubled
  inside each copy so a copy is always wider than the screen. Hovering a row
  pauses it, and the edges fade into the page. With reduced motion the logos
  sit still in one centred, wrapped row.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { at, partnerLogo, partners, routes, sec, type Partner } from "@/lib/site";

function Logo({ p, dup }: { p: Partner; dup?: boolean }) {
  const w = Math.round(p.h * p.r);
  return (
    <li
      className="pm-logo"
      aria-hidden={dup || undefined}
      style={{ "--brand": p.color, "--h": `${p.h}px` } as React.CSSProperties}
    >
      <span className="pm-art">
        <Image className="pm-ink" src={partnerLogo(p, true)} alt={dup ? "" : p.name} width={w} height={p.h} />
        <Image className="pm-col" src={partnerLogo(p)} alt="" aria-hidden="true" width={w} height={p.h} />
      </span>
    </li>
  );
}

function Row({ list, reverse, speed }: { list: Partner[]; reverse?: boolean; speed: number }) {
  // one copy = the list twice, so a copy always outruns a wide screen
  const copy = [...list, ...list];
  return (
    <div className={`pm-row${reverse ? " rev" : ""}`} style={{ "--speed": `${speed}s` } as React.CSSProperties}>
      <ul className="pm-track">
        {copy.map((p, i) => (
          <Logo key={`a${i}`} p={p} dup={i >= list.length} />
        ))}
        {/* the second copy closes the loop; screen readers skip it */}
        {copy.map((p, i) => (
          <Logo key={`b${i}`} p={p} dup />
        ))}
      </ul>
    </div>
  );
}

export function PartnerMarquee() {
  const half = Math.ceil(partners.length / 2);
  // the second row starts from a different partner
  const second = [...partners.slice(half), ...partners.slice(0, half)];
  return (
    <section className="pm" aria-labelledby="pm-title">
      <div className="pm-head">
        <p className="gz-eyebrow">
          <span>Our partners</span>
        </p>
        <h2 id="pm-title" className="pm-title">
          The partners who keep <em>Aké</em> on the page
        </h2>
        <Link className="pm-link" href={at(routes.about, sec.about.partners)}>
          Become a partner
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
      <div className="pm-rows">
        <Row list={partners} speed={50} />
        <Row list={second} reverse speed={58} />
      </div>
    </section>
  );
}
