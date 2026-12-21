"use client";

/*
  Aké Lagos sub-pages: Theme, Programme (with the venue), Guests, Apply,
  Volunteering, Vendors and What's On each get their own page. They reuse the
  sections of the Lagos page (sections.tsx) and add:

  LagosSubHead   a compact page head with a trail back to Aké Lagos, in place
                 of a full hero.
  ApplyPage      Volunteering / Vendors: what it is, two photos from the
                 festival (volunteers; the Marketplace), and (while Aké is
                 not taking applications) a call to follow Aké's socials.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { Reveal } from "@/components/shared/page-kit";
import { EchoTitle, Eyebrow } from "@/components/shared/motion-kit";
import { StayTuned } from "@/components/shared/stay-tuned";
import { applyPages, routes } from "@/lib/site";

/* ---------- the page head ---------- */
export function LagosSubHead({
  trail = [],
  title,
  lead,
  children,
  compact,
}: {
  trail?: { label: string; href: string }[];
  title: string;
  lead?: string;
  children?: React.ReactNode;
  /** only the trail: for pages whose first section already carries the big heading */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <section className="lg-sec lgs-head compact" aria-labelledby="lgs-title">
        <div className="lg-wrap">
          <Trail trail={trail} title={title} />
          <h1 id="lgs-title" className="sr-only">
            {title} · Aké Lagos
          </h1>
        </div>
      </section>
    );
  }
  return (
    <section className="lg-sec lgs-head" aria-labelledby="lgs-title">
      <div className="lg-wrap">
        <Trail trail={trail} title={title} />
        <div className="lgs-headrow">
          <div>
            <Eyebrow>14th Aké Festival · 19–21 November 2026</Eyebrow>
            <EchoTitle as="h1" id="lgs-title" className="lg">
              {title}
            </EchoTitle>
          </div>
          {lead && <p className="lgs-lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Trail({ trail, title }: { trail: { label: string; href: string }[]; title: string }) {
  return (
    <nav className="lgs-trail" aria-label="You are here">
      <Link href={routes.lagos}>Aké Lagos</Link>
      {trail.map((t) => (
        <span key={t.href}>
          <i aria-hidden="true">/</i>
          <Link href={t.href}>{t.label}</Link>
        </span>
      ))}
      <i aria-hidden="true">/</i>
      <b aria-current="page">{title}</b>
    </nav>
  );
}

/* ---------- Volunteering / Vendors: not taking applications, so follow us ---------- */
export function ApplyPage({ kind }: { kind: "volunteering" | "vendors" }) {
  const p = applyPages[kind];
  return (
    <>
      <LagosSubHead trail={[{ label: "Apply", href: routes.lagosApply }]} title={p.title} lead={p.lead} />
      <section className="lg-sec ap-photos" aria-label={`${p.title} at Aké 2026`}>
        <div className="lg-wrap my-pics">
          {p.photos.map((ph, k) => (
            <Reveal key={ph.src} delay={k * 0.08} className="my-pic">
              <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 900px) 90vw, 45vw" />
            </Reveal>
          ))}
        </div>
      </section>
      <StayTuned kind={kind} city="Lagos" other={kind === "vendors" ? routes.lagosVolunteer : routes.lagosVendors} />
    </>
  );
}
