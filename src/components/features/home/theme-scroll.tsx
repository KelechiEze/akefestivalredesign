"use client";

/*
  Home: the 2026 theme, straight under the hero. A plain vertical section,
  no pinning and no sideways scroll.

  Top     the intro (edition, "2026 theme", Native Intelligence with the
          hero's echo, the theme text, a link to the theme page) beside the
          theme artwork, which settles from a slight zoom as it scrolls by.
  Grid    the four pillars, two to a row, each in a brand colour. They
          slide in from their own side (left column from the left, right
          column from the right), a beat apart. If the count is ever odd,
          the last pillar stretches across the row.
  Close   the theme's question as one full-width card, with the links.

  Behind it all a giant outlined "Native Intelligence" drifts slowly
  sideways as the section passes (a CSS scroll timeline, on the compositor).
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { photos, routes, theme2026 } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.85, ease } }),
};
/* pillars: in from their own side, a beat apart */
const pillar: Variants = {
  hidden: (i: number) => ({ opacity: 0, x: i % 2 ? 60 : -60, y: 24 }),
  show: (i: number) => ({ opacity: 1, x: 0, y: 0, transition: { delay: 0.08 * i, duration: 0.9, ease } }),
};

export function ThemeScroll() {
  const reduce = useReducedMotion();
  const t = theme2026;
  const view = { once: true, amount: 0.3 } as const;
  const anim = reduce ? {} : { initial: "hidden", whileInView: "show", viewport: view };

  return (
    <section className="ni" aria-labelledby="ni-title">
      <p className="ni-giant" aria-hidden="true">
        Native Intelligence
      </p>

      <div className="ni-wrap">
        {/* intro + artwork */}
        <div className="ni-top">
          <div className="ni-intro">
            <motion.p className="ni-eyebrow" variants={rise} custom={0} {...anim}>
              <span>{t.edition}</span>
            </motion.p>
            <h2 id="ni-title" className="ni-title">
              <motion.span className="ni-kicker" variants={rise} custom={0.06} {...anim}>
                {t.eyebrow}
              </motion.span>
              <motion.span variants={rise} custom={0.12} {...anim} className="ni-name" style={{ "--e1": "#f38a32", "--e2": "#ad1f1f" } as React.CSSProperties}>
                {/* echo, as in the hero: two blurred copies grow from the word’s centre */}
                <span className="lv-echo e1" aria-hidden="true">
                  {t.title}
                </span>
                <span className="lv-echo e2" aria-hidden="true">
                  {t.title}
                </span>
                <span className="ni-crisp">{t.title}</span>
              </motion.span>
            </h2>
            <motion.p className="ni-text" variants={rise} custom={0.2} {...anim}>
              {t.text}
            </motion.p>
            <motion.div className="ni-ctas" variants={rise} custom={0.28} {...anim}>
              <Link className="ni-btn fx solid" href={routes.lagosTheme}>
                Read about the theme
                <Arrow />
              </Link>
            </motion.div>
          </div>

          <motion.figure
            className="ni-art"
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={view}
            transition={{ duration: 1.1, ease }}
          >
            <span className="ni-art-img">
              <Image src={photos.themeArt} alt="Native Intelligence, the 2026 theme artwork" fill sizes="(min-width: 900px) 520px, 90vw" />
            </span>
          </motion.figure>
        </div>

        {/* the four pillars, two to a row */}
        <div className="ni-grid">
          {t.pillars.map((p, i) => (
            <motion.article key={p.n} className={`ni-pillar p${(i % 4) + 1}`} variants={pillar} custom={i} {...(reduce ? {} : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.35 } })}>
              <span className="ni-n">{p.n}</span>
              <div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* the question, across the full width */}
        <motion.article className="ni-close" variants={rise} custom={0} {...anim}>
          <p className="ni-q">{t.question}</p>
          <div className="ni-ctas">
            <Link className="ni-btn fx light" href={routes.lagosTheme}>
              The full theme
              <Arrow />
            </Link>
            <Link className="ni-btn fx ghost" href={routes.media}>
              Watch 2026 sessions
            </Link>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
