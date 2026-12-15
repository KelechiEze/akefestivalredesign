"use client";

/*
  Home hero: an 8-panel 3D louver slider.

  The hero is cut into eight vertical slats. Each slat is a two-sided card
  (faces A and B). A change loads the next slide onto whichever face is
  hidden, then turns every card a further 180° about its own axis, left to
  right with a stagger, dipping back in depth and dimming as it turns, so the
  dark stage shows through the gaps mid-turn. The cards never snap back: the
  angle keeps accumulating and the faces take turns, so nothing re-renders
  when a turn ends and there is no flicker.

  The eyebrow and title are part of each strip, so they turn with the slats.
  Behind the title two blurred, coloured copies grow outward from the word's
  centre and fade, half a beat apart (the echo); they rest while the slats turn.
  The paragraph, buttons and controls sit on a flat layer that cross-fades.

  At rest the slats lean gently toward the pointer, easing out when a turn
  starts. Slides advance every five seconds (the progress bar), pausing only
  for a hidden tab or keyboard focus inside the hero; arrows, the numbered
  bars, the arrow keys and swipes move between slides.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides, socials, type HeroSlide } from "@/lib/site";
import { SocialIcon } from "@/components/ui/icons";
import { useApp } from "@/components/layout/providers";

const SLATS = 8;
const STAGGER = 0.07;
const TURN = 1.4;
const DWELL_MS = 5000;
const turnEase = [0.45, 0, 0.2, 1] as const;
const ease = [0.22, 1, 0.36, 1] as const;

type Dir = 1 | -1;

export function LouverHero() {
  const n = heroSlides.length;
  const [cur, setCur] = useState(0);
  /** which slide each face shows: [face A, face B] */
  const [faces, setFaces] = useState<[number, number]>([0, 1]);
  /** total card rotation in degrees; a multiple of 180 */
  const [angle, setAngle] = useState(0);
  const [dir, setDir] = useState<Dir>(1);
  const [turning, setTurning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  // the slides wait until the preloader has lifted
  const { ready } = useApp();
  const swipeX = useRef<number | null>(null);

  // pointer across the hero in slat units (-1 = away); lean = 0 while turning
  const px = useMotionValue(-1);
  const leanOn = useMotionValue(1);
  useEffect(() => {
    leanOn.set(turning ? 0 : 1);
  }, [turning, leanOn]);

  /** face showing at rest: A on even half-turns, B on odd */
  const showing: 0 | 1 = Math.round(angle / 180) % 2 === 0 ? 0 : 1;

  const go = useCallback(
    (to: number, d?: Dir) => {
      if (turning) return;
      const t = ((to % n) + n) % n;
      if (t === cur) return;
      const nd: Dir = d ?? (t > cur ? 1 : -1);
      const hiddenFace = showing === 0 ? 1 : 0;
      setFaces((f) => {
        const nf: [number, number] = [f[0], f[1]];
        nf[hiddenFace] = t;
        return nf;
      });
      setDir(nd);
      setTurning(true);
      setAngle((a) => a - nd * 180);
      setCur(t);
    },
    [cur, n, showing, turning],
  );
  const next = useCallback(() => go(cur + 1, 1), [cur, go]);
  const prev = useCallback(() => go(cur - 1, -1), [cur, go]);
  // when a turn ends, load the following slide onto the face now hidden
  const finish = useCallback(() => {
    setTurning(false);
    const hiddenFace = showing === 0 ? 1 : 0;
    setFaces((f) => {
      const want = (cur + 1) % n;
      if (f[hiddenFace] === want) return f;
      const nf: [number, number] = [f[0], f[1]];
      nf[hiddenFace] = want;
      return nf;
    });
  }, [cur, n, showing]);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const slide = heroSlides[cur];

  return (
    <section
      className={`lv${turning ? " turning" : ""}`}
      aria-roledescription="carousel"
      aria-label="Aké Festival highlights"
      onPointerLeave={() => px.set(-1)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * SLATS);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") swipeX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (swipeX.current === null) return;
        const dx = e.clientX - swipeX.current;
        swipeX.current = null;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
      }}
      onFocus={(e) => {
        // pause for keyboard users only, so a mouse click doesn't stop the slides
        if ((e.target as HTMLElement).matches(":focus-visible")) setPaused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      <h1 className="sr-only">Aké Arts &amp; Book Festival</h1>
      <p className="sr-only" aria-live="polite">
        {`Slide ${cur + 1} of ${n}: ${slide.eyebrow}. ${slide.title}.`}
      </p>

      {/* the slats */}
      <div className="lv-stage" aria-hidden="true">
        {Array.from({ length: SLATS }, (_, i) => (
          <Slat
            key={i}
            i={i}
            px={px}
            leanOn={leanOn}
            a={heroSlides[faces[0]]}
            b={heroSlides[faces[1]]}
            showing={showing}
            angle={angle}
            dir={dir}
            turning={turning}
            ready={ready}
            onDone={i === SLATS - 1 ? finish : undefined}
          />
        ))}
      </div>

      {/* preload every slide at the size the slats use */}
      <div className="lv-preload" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <Image key={s.key} src={s.img} alt="" fill sizes="100vw" preload={i === 0} />
        ))}
      </div>

      {/* flat layer: paragraph, buttons, counter */}
      <motion.div
        className="lv-ui"
        initial={false}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.8, delay: ready ? 0.75 : 0, ease }}
      >
        <div className="lv-copy">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: turning ? 0.5 : 0, duration: 0.8, ease },
              }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.35, ease } }}
            >
              {slide.line && <p className="lv-line">{slide.line}</p>}
              <p>{slide.text}</p>
              <div className="lv-ctas">
                {slide.ctas.map((c, i) => (
                  <Link key={c.label} href={c.href} className={i === 0 ? "lv-btn fx solid" : "lv-btn fx glass"}>
                    {c.label}
                    {i === 0 && <ArrowIcon />}
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lv-nav">
          <ul className="lv-social" aria-label="Aké on social media">
            {socials.map((x) => (
              <li key={x.label}>
                <a className="fx" href={x.href} target="_blank" rel="noopener noreferrer" aria-label={`Aké on ${x.label}`}>
                  <SocialIcon name={x.label} size={17} />
                </a>
              </li>
            ))}
          </ul>
          <span className="lv-count">
            <b>{String(cur + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}
          </span>
          <div className="lv-bars">
            {heroSlides.map((s, i) => (
              <button
                key={s.key}
                type="button"
                className={i === cur ? "on" : undefined}
                aria-label={`Show slide ${i + 1}: ${s.title}`}
                aria-current={i === cur ? "true" : undefined}
                onClick={() => go(i)}
              >
                {i === cur && !turning && (
                  <i
                    key={`${s.key}-${angle}`}
                    style={{
                      animationDuration: `${DWELL_MS}ms`,
                      animationPlayState: paused || hidden || !ready ? "paused" : "running",
                    }}
                    onAnimationEnd={next}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="lv-arrows">
            <button type="button" className="fx" aria-label="Previous slide" onClick={prev}>
              <ArrowIcon flip />
            </button>
            <button type="button" className="fx" aria-label="Next slide" onClick={next}>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* One slat                                                            */
/* ------------------------------------------------------------------ */
function Slat({
  i,
  px,
  leanOn,
  a,
  b,
  showing,
  angle,
  dir,
  turning,
  ready,
  onDone,
}: {
  i: number;
  px: MotionValue<number>;
  leanOn: MotionValue<number>;
  a: HeroSlide;
  b: HeroSlide;
  showing: 0 | 1;
  angle: number;
  dir: Dir;
  turning: boolean;
  /** the preloader has lifted: the slats arrive from the front, left to right */
  ready: boolean;
  onDone?: () => void;
}) {
  // lean toward the pointer: strongest beside it, fading with distance
  const lean = useTransform([px, leanOn], ([x, on]: number[]) => {
    if (x < 0 || !on) return 0;
    const d = x - (i + 0.5);
    return Math.max(-12, Math.min(12, -d * 8 * Math.exp(-(d * d) / 4)));
  });
  const rotateY = useSpring(lean, { stiffness: 90, damping: 20, mass: 0.7 });

  const delay = (dir === -1 ? SLATS - 1 - i : i) * STAGGER;
  const t = { duration: TURN, delay, ease: turnEase };

  return (
    <motion.div
      className="lv-slot"
      style={{ rotateY }}
      initial={false}
      animate={ready ? { scale: 1, opacity: 1 } : { scale: 1.28, opacity: 0 }}
      transition={{ duration: 1.15, delay: ready ? 0.1 + i * STAGGER : 0, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="lv-card"
        initial={false}
        animate={{ rotateY: angle, z: turning ? [0, -110, 0] : 0 }}
        transition={{ rotateY: t, z: t }}
        onAnimationComplete={() => {
          if (turning) onDone?.();
        }}
      >
        <Face slide={a} i={i} side="a" on={showing === 0} t={t} />
        <Face slide={b} i={i} side="b" on={showing === 1} t={t} />
      </motion.div>
    </motion.div>
  );
}

function Face({
  slide,
  i,
  side,
  on,
  t,
}: {
  slide: HeroSlide;
  i: number;
  side: "a" | "b";
  /** this face is the one showing (or, mid-turn, the one turning into view) */
  on: boolean;
  t: { duration: number; delay: number; ease: typeof turnEase };
}) {
  return (
    <div className={`lv-face ${side}${on ? " on" : ""}`}>
      <div className="lv-layer" style={{ width: `${SLATS * 100}%`, left: `${-i * 100}%` }}>
        <Image src={slide.img} alt="" fill sizes="100vw" loading="eager" style={{ objectPosition: slide.pos }} />
        <div className="lv-grad" />
        <div className="lv-text">
          <p className="lv-eyebrow">{slide.eyebrow}</p>
          {/* echo: two blurred copies grow from the word's centre behind the crisp title */}
          <p className="lv-title" style={{ "--e1": slide.echo[0], "--e2": slide.echo[1] } as React.CSSProperties}>
            <span className="lv-echo e1">{slide.title}</span>
            <span className="lv-echo e2">{slide.title}</span>
            <span className="lv-crisp">{slide.title}</span>
          </p>
        </div>
      </div>
      <div className="lv-sheen" />
      <motion.div className="lv-dim" initial={false} animate={{ opacity: on ? 0 : 0.6 }} transition={t} />
    </div>
  );
}

function ArrowIcon({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
