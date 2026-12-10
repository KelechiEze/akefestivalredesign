"use client";

/*
  The Aké Review: the festival's journal.

  Hero         a dark stage with three issue covers fanned in 3D; the fan leans
               toward the pointer and opens a little wider under it.
  Past issues  white. All thirteen issues as covers on a shelf: each lifts and
               catches a band of light on hover, and "Add to order" puts a copy
               straight into the back-copies order below and glides there.
  Back copies  dark, with the horizontal shutter. Issues with steppers on the
               left; on the right a frosted order slip (details, delivery chips,
               a live receipt) that hands off to Ouida Books in Lagos.
*/
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { issueColors, reviewIssues } from "@/lib/site";
import { RingEllipses } from "@/components/ui/wire";
import { Arrow, Chips, Field, Marquee, PageHero, Reveal, SectionHead, TiltCard, ease } from "@/components/shared/page-kit";

const BACK = "back-copies";
const SHIP = {
  "Nigeria": "Delivery in Nigeria",
  "United Kingdom": "Delivery to the UK",
  "Collect at Aké Lagos": "Collect at Aké Lagos",
  "Collect at Aké London": "Collect at Aké London",
} as const;
type Ship = keyof typeof SHIP;
const ink = (k: number) => (issueColors[k % issueColors.length] === "#F38A32" ? "#2b1300" : "#fff");

export function ReviewPage() {
  const [qty, setQty] = useState(() => reviewIssues.map(() => 0));
  const [flash, setFlash] = useState<number | null>(null);
  const bump = (k: number, d: number) => setQty((q) => q.map((v, i) => (i === k ? Math.max(0, Math.min(10, v + d)) : v)));
  const add = (k: number) => {
    bump(k, 1);
    setFlash(k);
    window.setTimeout(() => setFlash(null), 1400);
    document.getElementById(BACK)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="lg pg">
      <PageHero
        photo="/images/hero/review-portrait.png"
        photoPos="50% 40%"
        eyebrow="The festival's journal"
        title="The Aké Review"
        size="lg"
        text={<p>The festival&apos;s journal of new writing and art. Read past issues and see who has written for it.</p>}
        ctas={[
          { label: "Read the latest issue", soon: true },
          { label: "Buy back copies", href: `#${BACK}`, kind: "ghost" },
        ]}
        facts={[
          { dt: "Issues", dd: "13" },
          { dt: "Inside", dd: "Writing & art" },
          { dt: "Back copies", dd: "Ouida Books" },
        ]}
        art={<CoverFan />}
      />
      <Issues onAdd={add} qty={qty} />
      <BackCopies qty={qty} bump={bump} flash={flash} />
    </div>
  );
}

/* ---------- three covers, fanned ---------- */
function Cover({ k, label = "Issue cover", small }: { k: number; label?: string; small?: boolean }) {
  const bg = issueColors[k % issueColors.length];
  return (
    <span className={`rv-cover${small ? " small" : ""}`} style={{ background: bg, color: ink(k) }}>
      <svg className="rv-rings" viewBox="0 0 300 270" aria-hidden="true">
        <RingEllipses c={["rgba(255,255,255,.55)", "rgba(255,255,255,.28)", "rgba(255,255,255,.16)"]} />
      </svg>
      <small>The Aké Review</small>
      <b>{label}</b>
      <span className="rv-sheen" aria-hidden="true" />
    </span>
  );
}

function CoverFan() {
  return (
    <TiltCard className="rv-fan" max={9}>
      {[0, 1, 2].map((k) => (
        <span key={k} className={`rv-fan-c c${k}`}>
          <Cover k={k} />
        </span>
      ))}
    </TiltCard>
  );
}

/* ---------- past issues ---------- */
function Issues({ onAdd, qty }: { onAdd: (k: number) => void; qty: number[] }) {
  return (
    <section className="lg-sec rv-issues" id="past-issues" aria-labelledby="rv-issues-t">
      <div className="lg-wrap">
        <SectionHead
          id="rv-issues-t"
          eyebrow="The archive"
          title="Past issues"
          side="One card per issue: cover, year, contributors and a read or download link. Covers come from the current Aké Review pages."
        />
        <ol className="rv-grid">
          {reviewIssues.map((iss, k) => (
            <Reveal as="li" key={iss.name} delay={(k % 5) * 0.06}>
              <article className="rv-card">
                <span className="rv-card-n" aria-hidden="true">
                  {String(k + 1).padStart(2, "0")}
                </span>
                <span className="rv-card-cover">
                  <Cover k={k} label={iss.name} small />
                </span>
                <span className="rv-card-foot">
                  <span>
                    <b>{iss.name}</b>
                    <small>{iss.year}</small>
                  </span>
                  <button type="button" className="rv-add fx" onClick={() => onAdd(k)} aria-label={`Add ${iss.name} to your order`}>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={qty[k]}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                      >
                        {qty[k] ? `In order · ${qty[k]}` : "Add to order"}
                      </motion.span>
                    </AnimatePresence>
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </span>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- back copies ---------- */
function BackCopies({ qty, bump, flash }: { qty: number[]; bump: (k: number, d: number) => void; flash: number | null }) {
  const ref = useRef<HTMLElement>(null);
  const [del, setDel] = useState<Ship>("Nigeria");
  const [msg, setMsg] = useState("");
  const n = qty.reduce((a, b) => a + b, 0);
  const needsAddress = del === "Nigeria" || del === "United Kingdom";

  return (
    <section ref={ref} className="lg-sec pg-light rv-back" id={BACK} aria-labelledby="rv-back-t">
      <div className="lg-wrap">
        <SectionHead
          id="rv-back-t"
          eyebrow="Ouida Books · Lagos"
          title="Buy back copies"
          side="Choose the issues you want and we send you to Ouida Books in Lagos to pay. Ouida handles payment and delivery."
        />

        <form
          className="rv-order"
          onSubmit={(e) => {
            e.preventDefault();
            setMsg(
              n
                ? "On the live site you would now go to Ouida Books to pay. This order form isn't connected yet, so nothing was sent."
                : "Choose at least one issue first.",
            );
          }}
        >
          {/* 1. choose issues */}
          <div className="rv-pick">
            <p className="rv-step">
              <span>1</span> Choose issues
            </p>
            <ul className="rv-list">
              {reviewIssues.map((iss, k) => (
                <li key={iss.name} className={`${qty[k] ? "has" : ""}${flash === k ? " flash" : ""}`}>
                  <span className="rv-mini" aria-hidden="true">
                    {/* the past-issue cover, drawn full size and scaled down */}
                    <span className="rv-mini-in">
                      <Cover k={k} label={iss.name} small />
                    </span>
                  </span>
                  <span className="rv-li-t">
                    <b>{iss.name}</b>
                    <small>{iss.year}</small>
                  </span>
                  <span className="rv-step-ctl">
                    <button type="button" aria-label={`One fewer ${iss.name}`} disabled={!qty[k]} onClick={() => bump(k, -1)}>
                      −
                    </button>
                    <output aria-live="polite">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span key={qty[k]} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.28, ease }}>
                          {qty[k]}
                        </motion.span>
                      </AnimatePresence>
                    </output>
                    <button type="button" aria-label={`One more ${iss.name}`} disabled={qty[k] >= 10} onClick={() => bump(k, 1)}>
                      +
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <p className="rv-note">All 13 issues. Years and stock to be confirmed. Prices are set by Ouida Books.</p>
          </div>

          {/* 2. details + receipt */}
          <div className="rv-slip ft-form">
            <p className="rv-step">
              <span>2</span> Your details
            </p>
            <div className="ft-fields">
              <Field id="o-name" label="Full name" required auto="name" placeholder="Your full name" />
              <Field id="o-email" label="Email" type="email" required auto="email" placeholder="you@example.com" />
            </div>
            <Field id="o-phone" label="Phone (for the courier)" auto="tel" placeholder="+234 or +44" />
            <Chips name="o-del" legend="Delivery" options={Object.keys(SHIP)} value={del} onChange={(v) => setDel(v as Ship)} />
            <AnimatePresence initial={false}>
              {needsAddress && (
                <motion.div
                  key="addr"
                  className="ft-field rv-addr"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <label htmlFor="o-addr">Delivery address</label>
                  <textarea id="o-addr" placeholder="Street, city, postcode" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="rv-receipt" aria-live="polite">
              {n ? (
                <>
                  <ul>
                    <AnimatePresence initial={false}>
                      {reviewIssues.map((iss, k) =>
                        qty[k] ? (
                          <motion.li
                            key={iss.name}
                            layout
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ duration: 0.35, ease }}
                          >
                            <span>{iss.name}</span>
                            <b>× {qty[k]}</b>
                          </motion.li>
                        ) : null,
                      )}
                    </AnimatePresence>
                  </ul>
                  <p className="rv-tot">
                    <span>
                      {n} cop{n > 1 ? "ies" : "y"}
                    </span>
                    <span>{SHIP[del]}</span>
                  </p>
                  <p className="rv-fine">Price and delivery cost shown on the Ouida Books page.</p>
                </>
              ) : (
                <p className="rv-fine">Choose at least one issue.</p>
              )}
            </div>

            <button className="ft-submit fx rv-pay" type="submit">
              Continue to Ouida Books to pay <Arrow out />
            </button>
            <p className="rv-fine">Your choice of issues goes with you, so you do not have to pick them again.</p>
            {msg && (
              <div className="thanks" role="status">
                {msg}
              </div>
            )}
          </div>
        </form>
      </div>
      <Marquee words={["The Aké Review", "New writing", "Art", "Back copies", "Ouida Books"]} />
    </section>
  );
}
