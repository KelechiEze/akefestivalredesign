"use client";

/*
  Home: the 2026 theme as a horizontal scroll reveal.

  The section pins to the screen while the page scrolls; that vertical
  scroll drives a row of panels sideways: the intro (eyebrow, title, theme
  text), the theme artwork (slowly zooming as it passes), the four pillars
  the theme names, and a closing question with the next steps. Behind them a
  giant outlined "Native Intelligence" drifts at a slower speed. Each card
  rises in as it enters the screen, and a bar at the foot tracks progress.

  On the way in, six white shutter columns cover the section as it rises
  out of the hero, then lift away upward, left to right with a stagger,
  tied to the scroll, uncovering the content beneath.

  The section is exactly as tall as the sideways distance plus one screen,
  measured from the row itself, so the pin releases as the last card lands.
  With reduced motion it becomes a plain swipeable row.
*/
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { at, photos, routes, sec, theme2026 } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function ThemeScroll() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dist = useMotionValue(0);
  const [height, setHeight] = useState<number | null>(null);

  // measure how far the row has to travel; the section's height follows
  useEffect(() => {
    if (reduce) return;
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      // to the last card’s right edge plus the row’s side padding (scrollWidth skips it)
      const last = track.lastElementChild as HTMLElement | null;
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const end = last ? last.offsetLeft + last.offsetWidth + pad : track.scrollWidth;
      const d = Math.max(0, end - window.innerWidth);
      dist.set(d);
      setHeight(d + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [dist, reduce]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * dist.get());
  const bgX = useTransform(scrollYProgress, [0, 1], ["4%", "-38%"]);
  const artScale = useTransform(scrollYProgress, [0, 0.5], [1.12, 1]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // shutter: progress of the section’s top edge travelling up the screen
  const { scrollYProgress: enter } = useScroll({ target: sectionRef, offset: ["start end", "start start"] });

  const t = theme2026;

  return (
    <section
      ref={sectionRef}
      className={`ni${reduce ? " still" : ""}`}
      aria-labelledby="ni-title"
      style={!reduce && height ? { height } : undefined}
    >
      <div className="ni-pin">
        {/* 6-column white shutter: covers the section as it arrives, then opens left to right */}
        {!reduce && (
          <div className="ni-shutters" aria-hidden="true">
            {Array.from({ length: SHUTTERS }, (_, i) => (
              <Shutter key={i} i={i} enter={enter} />
            ))}
          </div>
        )}
        <motion.p className="ni-giant" aria-hidden="true" style={reduce ? undefined : { x: bgX }}>
          Native Intelligence
        </motion.p>

        <motion.div ref={trackRef} className="ni-track" style={reduce ? undefined : { x }}>
          {/* 1. intro */}
          <div className="ni-intro">
            <Reveal>
              <p className="ni-eyebrow">
                <span>{t.edition}</span>
              </p>
            </Reveal>
            <h2 id="ni-title" className="ni-title">
              <Reveal delay={0.05}>
                <span className="ni-kicker">{t.eyebrow}</span>
              </Reveal>
              <Reveal delay={0.12}>
                {/* echo, as in the hero: two blurred copies grow from the word’s centre */}
                <span className="ni-name" style={{ "--e1": "#f38a32", "--e2": "#ad1f1f" } as React.CSSProperties}>
                  <span className="lv-echo e1" aria-hidden="true">
                    {t.title}
                  </span>
                  <span className="lv-echo e2" aria-hidden="true">
                    {t.title}
                  </span>
                  <span className="ni-crisp">{t.title}</span>
                </span>
              </Reveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="ni-text">{t.text}</p>
            </Reveal>
            <Reveal delay={0.28}>
              <div className="ni-ctas">
                <Link className="ni-btn fx solid" href={at(routes.lagos, sec.lagos.theme)}>
                  Read about the theme
                  <Arrow />
                </Link>
                <span className="ni-hint" aria-hidden="true">
                  Scroll
                  <Arrow />
                </span>
              </div>
            </Reveal>
          </div>

          {/* 2. artwork */}
          <Card className="ni-art">
            <motion.div className="ni-art-img" style={reduce ? undefined : { scale: artScale }}>
              <Image src={photos.themeArt} alt="Native Intelligence, the 2026 theme artwork" fill sizes="(min-width: 900px) 560px, 80vw" />
            </motion.div>
            <span className="ni-tag">Theme artwork · 2026</span>
          </Card>

          {/* 3. the four pillars */}
          {t.pillars.map((p, i) => (
            <Card key={p.n} className={`ni-pillar p${i + 1}`} delay={0.04 * i}>
              <span className="ni-n">{p.n}</span>
              <div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </Card>
          ))}

          {/* 4. close */}
          <Card className="ni-close">
            <p className="ni-q">{t.question}</p>
            <div className="ni-ctas">
              <Link className="ni-btn fx light" href={at(routes.lagos, sec.lagos.theme)}>
                The full theme
                <Arrow />
              </Link>
              <Link className="ni-btn fx ghost" href={routes.media}>
                Watch 2026 sessions
              </Link>
            </div>
          </Card>
        </motion.div>

        {!reduce && (
          <div className="ni-progress" aria-hidden="true">
            <motion.span style={{ scaleX: bar }} />
          </div>
        )}
      </div>
    </section>
  );
}

const SHUTTERS = 6;

/** One shutter column: lifts away upward, a beat after the one to its left. */
function Shutter({ i, enter }: { i: number; enter: MotionValue<number> }) {
  const start = 0.12 + i * 0.075;
  const scaleY = useTransform(enter, [start, start + 0.42], [1, 0], {
    clamp: true,
    ease: (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2),
  });
  return <motion.span style={{ scaleY }} />;
}

/** Fades and rises in once it is on screen. */
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span
      className="ni-reveal"
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay, duration: 0.9, ease }}
    >
      {children}
    </motion.span>
  );
}

/** A panel that rises and un-tilts as it slides onto the screen. */
function Card({ className, delay = 0, children }: { className: string; delay?: number; children: React.ReactNode }) {
  return (
    <motion.article
      className={`ni-card ${className}`}
      initial={{ opacity: 0, y: 60, rotate: 2.5, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay, duration: 1, ease }}
    >
      {children}
    </motion.article>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
