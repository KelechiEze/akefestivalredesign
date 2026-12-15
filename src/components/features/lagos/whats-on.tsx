"use client";

/*
  Aké Lagos › What's On: every strand as its own section, brought to life as
  you scroll. Each section plays once as it comes into view:

  photo      revealed in one of four ways, taking turns down the page (a wipe
             from the left, a wipe from the right, a circle opening from the
             centre, a curtain lifting), while the picture inside drifts
             with the scroll (a CSS view timeline, so it costs no script)
  number     the big 01, 02… rises from behind the photo
  icon       bounces in with a spin
  title      rises word by word out of a mask
  rule       a red line draws itself under the title
  text       the summary slides in from the side, the paragraphs fade up one
             after another, and the programme link slides in last

  A reading bar runs along the top of the page, and the topic chips pop in
  one by one. Reduced motion keeps the fades and drops the movement (the
  site's MotionConfig).
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { motion, type Variants } from "motion/react";
import { Icon } from "@/components/ui/icons";
import { SectionDock } from "@/components/shared/section-dock";
import { Arrow } from "@/components/shared/motion-kit";
import { routes, strands } from "@/lib/site";
import { LagosSubHead } from "./subpages";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: true, amount: 0.3 } as const;

/* four ways for a photo to arrive, taking turns down the page */
const REVEALS: Variants[] = [
  { hidden: { clipPath: "inset(0% 100% 0% 0% round 5px)" }, show: { clipPath: "inset(0% 0% 0% 0% round 5px)", transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } } },
  { hidden: { clipPath: "inset(0% 0% 0% 100% round 5px)" }, show: { clipPath: "inset(0% 0% 0% 0% round 5px)", transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } } },
  { hidden: { clipPath: "circle(0% at 50% 50%)" }, show: { clipPath: "circle(75% at 50% 50%)", transition: { duration: 1.1, ease: EASE } } },
  { hidden: { clipPath: "inset(100% 0% 0% 0% round 5px)" }, show: { clipPath: "inset(0% 0% 0% 0% round 5px)", transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } } },
];

const text: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } } };
const up: Variants = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };
const side = (from: number): Variants => ({ hidden: { opacity: 0, x: 40 * from }, show: { opacity: 1, x: 0, transition: { duration: 0.75, ease: EASE } } });
const bounce: Variants = {
  hidden: { opacity: 0, scale: 0.2, rotate: -60 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 420, damping: 11 } },
};
const words: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const word: Variants = { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.75, ease: EASE } } };
const rule: Variants = { hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: 0.35 } } };
const chip: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.8 },
  show: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 16, delay: 0.25 + i * 0.06 } }),
};

export function WhatsOnPage() {
  return (
    <>
      {/* reading bar: grows with the scroll (CSS scroll timeline) */}
      <span className="wo-progress" aria-hidden="true" />

      <LagosSubHead title="What's On" lead="Eight ways into the festival.">
        <ul className="lgs-chips" aria-label="On this page">
          {strands.map((s, i) => (
            <motion.li key={s.slug} custom={i} variants={chip} initial="hidden" animate="show">
              <a href={`#${s.slug}`}>{s.title}</a>
            </motion.li>
          ))}
        </ul>
      </LagosSubHead>

      {strands.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <motion.section
            key={s.slug}
            className={`lg-sec lgs-strand wo-strand${flip ? " flip" : ""}`}
            id={s.slug}
            aria-labelledby={`${s.slug}-t`}
            initial="hidden"
            whileInView="show"
            viewport={VIEW}
          >
            <div className="lg-wrap lgs-strand-grid">
              <div className="wo-art-wrap">
                <motion.span className="wo-n" aria-hidden="true" variants={up}>
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <motion.div className={`lgs-strand-art wo-art${s.photo ? "" : " noimg"}`} variants={REVEALS[i % REVEALS.length]}>
                  {s.photo ? (
                    <span className="wo-parallax">
                      <Image src={s.photo} alt="" fill sizes="(max-width: 900px) 90vw, 46vw" />
                    </span>
                  ) : (
                    <span className="lgs-bigic" aria-hidden="true">
                      <Icon name={s.icon} />
                    </span>
                  )}
                </motion.div>
              </div>

              <motion.div className="lgs-strand-text" variants={text}>
                <motion.span className="lgs-strand-ic" aria-hidden="true" variants={bounce}>
                  <Icon name={s.icon} />
                </motion.span>
                <motion.h2 id={`${s.slug}-t`} className="wo-title" variants={words}>
                  {s.title.split(" ").map((w, k) => (
                    <span key={k} className="wo-mask">
                      <motion.span className="wo-word" variants={word}>
                        {w}
                      </motion.span>{" "}
                    </span>
                  ))}
                </motion.h2>
                <motion.span className="wo-rule" aria-hidden="true" variants={rule} />
                <motion.p className="lgs-strand-short" variants={side(flip ? -1 : 1)}>
                  {s.short}
                </motion.p>
                {s.text.map((t) => (
                  <motion.p key={t.slice(0, 24)} variants={up}>
                    {t}
                  </motion.p>
                ))}
                <motion.div variants={side(-1)}>
                  <Link className="lgs-other wo-link" href={routes.lagosProgramme}>
                    See it in the programme <Arrow />
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>
        );
      })}

      <SectionDock items={strands.map((s) => ({ id: s.slug, label: s.title }))} />
    </>
  );
}
