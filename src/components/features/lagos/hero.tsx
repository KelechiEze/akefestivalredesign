"use client";

/*
  Aké Lagos: the opening screen.

  Hero: a full-screen festival photo on a slow drift, darkened toward the
  words. When the page is ready (after the preloader on a first visit), six
  white columns cover it and lift away upward, left to right; then the
  eyebrow, the "Aké Lagos" headline with its echo, the theme line, the text
  and buttons rise in, and three facts settle along the foot. The photo eases
  toward the pointer and drifts upward as the page scrolls.
*/

import Image from "next/image";
import Link from "@/components/shared/site-link";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { useApp } from "@/components/layout/providers";
import { usePointerDrift } from "@/lib/use-pointer-drift";
import { NEWSLETTER, routes } from "@/lib/site";
import { Arrow, EchoTitle, HeroShutter, ease } from "@/components/shared/motion-kit";

const DRIFT = [{ sel: ".lg-hero-drift", x: -12, y: -8 }];

export function LagosHero() {
  const { ready } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // the photo leans away from the pointer (no lag: see usePointerDrift)
  usePointerDrift(ref, DRIFT);

  const go = ready || !!reduce;
  // the words wait for the shutter
  const d = reduce ? 0 : 0.4;

  return (
    <section
      ref={ref}
      className="lg-hero"
      aria-labelledby="lg-title"
    >
      <div className="lg-hero-photo px-hero">
        <div className="lg-hero-drift">
          <Image src="/images/hero/festivals.png" alt="" fill priority sizes="100vw" quality={92} style={{ objectPosition: "60% 35%" }} />
        </div>
      </div>
      <div className="lg-hero-shade" aria-hidden="true" />

      {!reduce && <HeroShutter go={go} />}

      <div className="lg-hero-body px-fade">
        <Rise go={go} delay={d}>
          <p className="lg-eyebrow inv">
            <span>14th edition · Native Intelligence</span>
          </p>
        </Rise>
        <Rise go={go} delay={d + 0.1}>
          <EchoTitle as="h1" id="lg-title" className="lg" e1="#f38a32" e2="#ffc79a">
            Aké Arts &amp; Book Festival, Lagos
          </EchoTitle>
        </Rise>
        <Rise go={go} delay={d + 0.2}>
          <p className="lg-hero-theme">
            <em>19 to 21 November 2026 · Lagos</em>
          </p>
        </Rise>
        <Rise go={go} delay={d + 0.3}>
          <p className="lg-hero-text">Thank you for coming. Dates for 2027 will be announced here first.</p>
        </Rise>
        <Rise go={go} delay={d + 0.4}>
          <div className="lg-hero-btns">
            <Link className="lg-btn fx" href={NEWSLETTER}>
              Get the 2027 dates <Arrow />
            </Link>
            <Link className="lg-btn ghost fx" href={routes.media}>
              Watch 2026 sessions <Arrow />
            </Link>
          </div>
        </Rise>
      </div>

      <motion.dl
        className="lg-hero-facts"
        initial={{ opacity: 0, y: 20 }}
        animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ delay: d + 0.6, duration: 0.9, ease }}
      >
        <div>
          <dt>Days</dt>
          <dd>3</dd>
        </div>
        <div>
          <dt>Edition</dt>
          <dd>14th</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>Lagos</dd>
        </div>
      </motion.dl>

      <motion.span
        className="lg-hero-cue"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={go ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: d + 0.9, duration: 0.8 }}
      >
        <i />
      </motion.span>
    </section>
  );
}

function Rise({ go, delay, children }: { go: boolean; delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ delay, duration: 1, ease }}
    >
      {children}
    </motion.div>
  );
}
