"use client";

/*
  Aké Lagos sub-pages: Theme, Programme (with the venue), Guests, Apply,
  Volunteering, Vendors and What's On each get their own page. They reuse the
  sections of the Lagos page (sections.tsx) and add:

  LagosSubHead   a compact page head with a trail back to Aké Lagos, in place
                 of a full hero.
  ApplyPage      Volunteering / Vendors: what it is, where applications stand,
                 and a form to hear when the next round opens.
*/
import Link from "@/components/shared/site-link";
import { SiteForm } from "@/components/ui/site-form";
import { Arrow, EchoTitle, Eyebrow } from "@/components/shared/motion-kit";
import { applyPages, marketplace, routes } from "@/lib/site";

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

/* ---------- Volunteering / Vendors ---------- */
export function ApplyPage({ kind }: { kind: "volunteering" | "vendors" }) {
  const p = applyPages[kind];
  return (
    <>
      <LagosSubHead trail={[{ label: "Apply", href: routes.lagosApply }]} title={p.title} lead={p.lead} />
      <section className="lg-sec pg-light lgs-apply" aria-labelledby="lgs-apply-t">
        <div className="lg-wrap lgs-apply-grid">
          <div>
            <p className="lgs-status">
              <i aria-hidden="true" /> {p.status}
            </p>
            <h2 id="lgs-apply-t">Hear when applications open for 2027</h2>
            <p className="lgs-apply-note">
              Leave your details and we will write to you when the {kind === "vendors" ? "vendor" : "volunteer"} application form opens for the next festival.
            </p>
            <Link className="lgs-other" href={kind === "vendors" ? routes.lagosVolunteer : routes.lagosVendors}>
              {kind === "vendors" ? "Looking to volunteer instead?" : "Want a stand at the festival?"} <Arrow />
            </Link>
          </div>
          <SiteForm className="ft-form lgs-form">
            <div className="ft-field">
              <label htmlFor="a-name">Full name</label>
              <input id="a-name" type="text" autoComplete="name" placeholder="Your full name" required />
            </div>
            {kind === "vendors" && (
              <div className="ft-field">
                <label htmlFor="a-biz">Business name</label>
                <input id="a-biz" type="text" autoComplete="organization" placeholder="Your business or brand" required />
              </div>
            )}
            <div className="ft-field">
              <label htmlFor="a-email">Email</label>
              <input id="a-email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </div>
            <div className="ft-field">
              <label htmlFor="a-phone">Phone</label>
              <input id="a-phone" type="tel" autoComplete="tel" placeholder="+234…" />
            </div>
            {kind === "vendors" && (
              <fieldset className="ft-chips">
                <legend>What you sell</legend>
                {marketplace.kinds.map((k, i) => (
                  <label key={k}>
                    <input type="radio" name="a-kind" defaultChecked={i === 0} />
                    <span>{k}</span>
                  </label>
                ))}
              </fieldset>
            )}
            <button className="ft-submit fx" type="submit">
              Notify me <Arrow />
            </button>
          </SiteForm>
        </div>
      </section>
    </>
  );
}

