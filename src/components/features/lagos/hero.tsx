"use client";

/*
  Aké Lagos: the opening screen, and the floating section menu.

  Hero: a full-screen festival photo on a slow drift, darkened toward the
  words. When the page is ready (after the preloader on a first visit), six
  white columns cover it and lift away upward, left to right; then the
  eyebrow, the "Aké Lagos" headline with its echo, the theme line, the text
  and buttons rise in, and three facts settle along the foot. The photo eases
  toward the pointer and drifts upward as the page scrolls.

  Dock: once the hero has scrolled away, a glass pill rises at the foot of
  the screen with a link to each section; a highlight slides to whichever
  section is on screen. It steps aside while the footer is in view.
*/
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/layout/providers";
import { NEWSLETTER, routes } from "@/lib/site";
import { Arrow, EchoTitle, ease } from "./kit";

const COLS = 6;

export function LagosHero() {
  const { ready } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });

  const go = ready || !!reduce;
  // the words wait for the shutter
  const d = reduce ? 0 : 0.85;

  return (
    <section
      ref={ref}
      className="lg-hero"
      aria-labelledby="lg-title"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width - 0.5) * -24);
        py.set(((e.clientY - r.top) / r.height - 0.5) * -16);
      }}
    >
      <motion.div className="lg-hero-photo" style={reduce ? undefined : { y: photoY }}>
        <motion.div className="lg-hero-drift" style={reduce ? undefined : { x: sx, y: sy }}>
          <Image src="/images/DSC04137.jpg" alt="" fill priority sizes="100vw" quality={92} />
        </motion.div>
      </motion.div>
      <div className="lg-hero-shade" aria-hidden="true" />

      {!reduce && (
        <div className="lg-shutter v hero" aria-hidden="true">
          {Array.from({ length: COLS }, (_, i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 1 }}
              animate={go ? { scaleY: 0 } : { scaleY: 1 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            />
          ))}
        </div>
      )}

      <motion.div className="lg-hero-body" style={reduce ? undefined : { opacity: fade }}>
        <Rise go={go} delay={d}>
          <p className="lg-eyebrow inv">
            <span>14th edition · 19 to 21 November 2026</span>
          </p>
        </Rise>
        <Rise go={go} delay={d + 0.1}>
          <EchoTitle as="h1" id="lg-title" className="xl" e1="#f38a32" e2="#ffc79a">
            Aké Lagos
          </EchoTitle>
        </Rise>
        <Rise go={go} delay={d + 0.2}>
          <p className="lg-hero-theme">
            <span>2026 theme</span> <em>Native Intelligence</em>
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
      </motion.div>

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
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      animate={go ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(8px)" }}
      transition={{ delay, duration: 1, ease }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- the floating section menu ---------- */
export function SectionDock({ items }: { items: { id: string; label: string }[] }) {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((e): e is HTMLElement => !!e);
    const footer = document.querySelector("footer");
    const update = () => {
      const vh = window.innerHeight;
      // the section crossing the middle of the screen is the active one
      let cur: string | null = null;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.5) cur = el.id;
      }
      const footTop = footer ? footer.getBoundingClientRect().top : Infinity;
      setActive(cur);
      setShow(window.scrollY > vh * 0.8 && footTop > vh * 0.92);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  // keep the active link in view inside the dock on small screens
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const a = list?.querySelector<HTMLElement>("a.on");
    if (!list || !a) return;
    list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          className="lg-dock"
          aria-label="On this page"
          initial={{ opacity: 0, y: 30, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 30, x: "-50%" }}
          transition={{ duration: 0.5, ease }}
        >
          <ul ref={listRef}>
            {items.map((it) => (
              <li key={it.id}>
                <a href={`#${it.id}`} className={active === it.id ? "on" : undefined}>
                  {active === it.id && <motion.span layoutId="lg-dock-on" className="lg-dock-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="lg-dock-t">{it.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="lg-dock-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <Arrow up />
          </button>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
