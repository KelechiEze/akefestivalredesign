"use client";

/*
  Aké London · Partners.

  Hero      navy. The audience in numbers on a glass card (counting up to
            500 to 800 readers), with the London partners beneath.
  Packages  white. Four packages; each shows its places as dots that light up
            in turn, and fills with blue from the bottom on hover.
  Stands    blue band, horizontal shutter. Twelve stands lighting up one by
            one, allocated in order of application, beside the application.
*/
import Link from "@/components/shared/site-link";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { at, londonCategories, londonPartnerNames, partnerTierPlaces, partnerTiers, routes, sec, STANDS } from "@/lib/site";
import { SiteForm } from "@/components/ui/site-form";
import { standSentCopy } from "@/components/ui/form-sent-modal";
import { sendStand } from "@/server/actions/forms";
import { Arrow, Chips, Field, LogoTile, Marquee, PageHero, Reveal, SectionHead, Shutter, Submit, TiltCard, ease } from "@/components/shared/page-kit";

const CONTACT = at(routes.about, sec.about.contact);

export function LondonPartnersPage() {
  return (
    <div className="lg pg blue">
      <PageHero
        photo="/images/photos/DSC_2830.jpg"
        photoPos="50% 35%"
        tone="blue"
        eyebrow="Aké London · partners"
        title="Partners"
        text={<p>Put your brand in front of 500 to 800 readers for a full day in London.</p>}
        ctas={[
          { label: "See the packages", href: "#packages" },
          { label: "Apply for a stand", href: "#stands", kind: "ghost" },
        ]}
        art={<Audience />}
      />
      <Packages />
      <Stands />
    </div>
  );
}

/* ---------- the audience card ---------- */
function Audience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const lo = useMotionValue(0);
  const hi = useMotionValue(0);
  const loText = useTransform(lo, (v) => Math.round(v).toString());
  const hiText = useTransform(hi, (v) => Math.round(v).toString());
  useEffect(() => {
    if (!inView) return;
    const a = animate(lo, 500, { duration: 1.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] });
    const b = animate(hi, 800, { duration: 2, delay: 1.3, ease: [0.22, 1, 0.36, 1] });
    return () => {
      a.stop();
      b.stop();
    };
  }, [inView, lo, hi]);
  return (
    <div ref={ref}>
      <TiltCard className="lp-card" max={7}>
        <span className="lp-k">Readers on the day</span>
        <span className="lp-num">
          <motion.span>{loText}</motion.span>
          <i>–</i>
          <motion.span>{hiText}</motion.span>
        </span>
        <span className="lp-sub">for a full day in London</span>
        <span className="lp-logos">
          {londonPartnerNames.map((n) => (
            <LogoTile key={n} name={n} />
          ))}
        </span>
      </TiltCard>
    </div>
  );
}

/* ---------- packages ---------- */
function Packages() {
  return (
    <section className="lg-sec lp-pk" id="packages" aria-labelledby="lp-pk-t">
      <div className="lg-wrap">
        <SectionHead id="lp-pk-t" tone="blue" eyebrow="Four ways in" title="Partnership packages" side="Every package is named on the day. Write to us to talk it through." />
        <div className="lp-grid">
          {partnerTiers.map(([t, d], i) => {
            const places = partnerTierPlaces[t];
            return (
              <Reveal key={t} delay={i * 0.08}>
                <Link className="lg-invcard lp-tier" href={CONTACT}>
                  <span className="lg-inv-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="lp-places" aria-label={places ? `${places} places` : "For individuals and small businesses"}>
                    {places ? (
                      <motion.span
                        className="lp-dots"
                        initial="off"
                        whileInView="on"
                        viewport={{ once: true, amount: 0.6 }}
                        variants={{ on: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
                      >
                        {Array.from({ length: places }, (_, k) => (
                          <motion.i key={k} variants={{ off: { scale: 0, opacity: 0 }, on: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 400, damping: 18 } } }} />
                        ))}
                      </motion.span>
                    ) : (
                      <span className="lp-friend">♥</span>
                    )}
                    <b>{places ?? "Open"}</b>
                  </span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <span className="lg-inv-cta">
                    Enquire <Arrow />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- stands ---------- */
function Stands() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-reg lp-stands has-marquee" id="stands" aria-labelledby="lp-st-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-wrap lp-st-grid">
        <div>
          <SectionHead id="lp-st-t" dark tone="blue" eyebrow="Twelve paid stands" title="Stands and vendors" size="lg" />
          <Reveal as="p" className="lg-reg-text">
            Twelve paid stands for food, skincare, fashion, crafts and books. Stands are allocated in order of application.
          </Reveal>
          <motion.ol
            className="lp-slots"
            aria-label={`${STANDS} stands`}
            initial="off"
            whileInView="on"
            viewport={{ once: true, amount: 0.5 }}
            variants={{ on: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
          >
            {Array.from({ length: STANDS }, (_, k) => (
              <motion.li
                key={k}
                variants={{
                  off: { backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.45)" },
                  on: { backgroundColor: "rgba(243,138,50,1)", color: "rgba(255,255,255,1)", transition: { duration: 0.4, ease } },
                }}
              >
                {String(k + 1).padStart(2, "0")}
              </motion.li>
            ))}
          </motion.ol>
          <p className="lp-note">Stand price, size and set-up times go here.</p>
        </div>
        <Reveal delay={0.15}>
          <SiteForm className="ft-form lp-form" action={sendStand} sentCopy={standSentCopy}>
            <div className="ft-fields">
              <Field id="s-biz" label="Business name" required auto="organization" placeholder="Your business" />
              <Field id="s-email" label="Email" type="email" required auto="email" placeholder="you@example.com" />
            </div>
            <Chips name="s-type" legend="What do you sell?" options={londonCategories} />
            <div className="ft-row">
              <span />
              <Submit>Apply for a stand</Submit>
            </div>
          </SiteForm>
        </Reveal>
      </div>
      <Marquee words={["Aké London", "Stands", "Partners", "3 July 2027"]} />
    </section>
  );
}
