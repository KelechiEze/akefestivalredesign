"use client";

/*
  Editorial sections modelled on the "Studio-A" reference layout, re-cut for Aké:
    Ticker     – the site's scrolling label strip
    Intro      – split hero: giant headline · tall photo · slanted photo
    PartnersRow– "Trusted by" logo row
    WhatsOn    – notched feature card + numbered list
    ThemeBlob  – big statement + blob-masked image
  Everything animates with transform / opacity / clip-path only.
*/

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { about, partners, theme, ticker, whatsOn } from "@/lib/content";
import { ArrowLink, EASE, MaskLines, Pill, Reveal } from "@/components/ui/motion-kit";
import { ArrowUpRight } from "@/components/ui/icons";
import { scrollState, useApp } from "@/components/layout/providers";

const BRAND = ["#B53A2F", "#F0782F", "#D68C37", "#505050"];
/** Names the section's view timeline for its .px-sec parallax layers. */
const SEC = { viewTimelineName: "--sec" } as React.CSSProperties;

/* ------------------------------------------------------------------ */
/* Ticker: two crossing bands with the site's strip labels.            */
/* ------------------------------------------------------------------ */
const TICKER_ROW = [...ticker, ...ticker];

function Band({ color, rev, rot }: { color: string; rev?: boolean; rot: string }) {
  return (
    <div
      className="marquee-host overflow-hidden py-3 sm:py-4"
      style={{ background: color, transform: `rotate(${rot})` }}
    >
      <div className={`marquee ${rev ? "marquee-rev" : ""}`} style={{ "--dur": "38s" } as React.CSSProperties}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {TICKER_ROW.map((t, i) => (
              <span
                key={i}
                className="font-display flex items-center gap-6 whitespace-nowrap px-6 pt-1.5 text-[clamp(1.5rem,3vw,2.4rem)] uppercase leading-none text-white"
              >
                {t}
                <span className="h-2.5 w-2.5 rotate-45 bg-white/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Ticker() {
  return (
    <div aria-label="Festival highlights" className="relative z-20 -mb-6 -mt-10 overflow-hidden py-6 sm:-mt-12">
      <div className="relative">
        <Band color="var(--ake-orange)" rot="1.6deg" rev />
        <div className="absolute inset-x-0 top-0">
          <Band color="var(--ake-red)" rot="-1.8deg" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Intro: the site's hero copy in the editorial split layout.          */
/* ------------------------------------------------------------------ */
export function Intro() {
  const { scrollTo } = useApp();
  const ref = useRef<HTMLElement>(null);
  // scroll parallax: pure CSS (px px-sec), no JS while scrolling

  // gentle pointer parallax, springs only update transforms
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const photoX = useTransform(sx, (v) => v * -10);
  const slantX = useTransform(sx, (v) => v * 22);
  const slantRY = useTransform(sy, (v) => v * 16);

  return (
    <section
      id="about"
      ref={ref}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      className="relative overflow-hidden bg-[var(--ake-bone)] pb-20 pt-24 text-[var(--ake-ink-night)] sm:pt-28"
      style={SEC}
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-[1.1fr_1fr_0.62fr] lg:gap-8 lg:px-8">
        {/* ---- copy ---- */}
        <div className="flex flex-col justify-center">
          <Reveal y={16}>
            <p className="mb-6 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--ake-red)]">
              <span className="h-2 w-2 rotate-45 bg-[var(--ake-orange)]" />
              {about.eyebrow}
            </p>
          </Reveal>
          <h2 className="font-grotesk text-[clamp(3.2rem,7.2vw,6.4rem)] font-medium leading-[0.9]">
            <MaskLines lines={about.headline} />
          </h2>
          <Reveal delay={0.25} y={20}>
            <p className="mt-7 max-w-[440px] text-[15px] leading-relaxed text-[var(--ake-ink)]">{about.body}</p>
          </Reveal>
          <Reveal delay={0.4} y={20} className="mt-8 flex flex-wrap items-center gap-6">
            <Pill href={about.href}>Read more</Pill>
            <ArrowLink onClick={() => scrollTo("#experiences")} className="text-[var(--ake-ink-night)]">
              Get tickets
            </ArrowLink>
          </Reveal>
        </div>

        {/* ---- tall photo ---- */}
        <motion.div
          className="relative isolate aspect-[4/5] w-full self-center overflow-hidden bg-[var(--ake-orange)] lg:aspect-auto lg:h-[min(78vh,640px)]"
          style={{ x: photoX }}
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div className="px px-sec absolute inset-[-8%_0]" style={{ animationName: "px-y", "--a": "-7%", "--b": "7%" } as React.CSSProperties}>
            <motion.div
              className="absolute inset-0"
              initial={{ transform: "scale(1.25)" }}
              whileInView={{ transform: "scale(1)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: EASE }}
            >
              <Image
                src="/images/gallery/IMG_8109.jpg"
                alt="The audience cheering at Aké Festival"
                fill
                sizes="(min-width:1024px) 34vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ake-red)]/30 via-transparent to-transparent" />
          <motion.span
            className="font-display absolute bottom-4 left-4 rounded-full bg-white/90 px-4 pb-1 pt-2 text-sm uppercase tracking-[0.2em] text-[var(--ake-red)]"
            initial={{ opacity: 0, transform: "translate(0px, 16px)" }}
            whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.6, ease: EASE }}
          >
            14th Edition
          </motion.span>
        </motion.div>

        {/* ---- slanted photo + side note ---- */}
        <div className="relative hidden flex-col justify-between lg:flex">
          <motion.div className="px px-sec relative mt-2 aspect-[3/4] w-[135%] -translate-x-[22%]" style={{ animationName: "px-y", "--a": "90px", "--b": "-90px" } as React.CSSProperties}>
          <motion.div className="absolute inset-0 isolate" style={{ x: slantX, y: slantRY }}>
            <motion.div
              className="shape-slant absolute inset-0 overflow-hidden bg-[var(--ake-red)]"
              initial={{ opacity: 0, transform: "rotate(-8deg) scale(0.85)" }}
              whileInView={{ opacity: 1, transform: "rotate(0deg) scale(1)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
            >
              <Image
                src="/images/gallery/IMG_9195.jpg"
                alt="An author signing a book at the festival"
                fill
                sizes="22vw"
                className="object-cover mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-[var(--ake-orange)] mix-blend-multiply opacity-60" />
            </motion.div>
          </motion.div>
          </motion.div>
          <Reveal delay={0.5} y={20} className="ml-auto mt-10 max-w-[190px] pb-2 text-[13px] leading-snug text-[var(--ake-ink)]">
            <p>{about.side}</p>
            <button
              onClick={() => scrollTo("#partners")}
              className="group mt-6 flex flex-col items-start gap-2 text-[13px] font-medium text-[var(--ake-ink-night)]"
            >
              Scroll
              <span className="relative h-8 w-px overflow-hidden bg-[var(--ake-ink)]/25">
                <span className="anim-sweep absolute inset-x-0 top-0 h-1/2 bg-[var(--ake-red)]" style={{ animation: "ake-scroll 1.6s ease-in-out infinite" }} />
              </span>
            </button>
          </Reveal>
        </div>
      </div>
      <style>{`@keyframes ake-scroll{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PartnersRow: "Trusted by visionaries" logo strip.                   */
/* ------------------------------------------------------------------ */
export function PartnersRow() {
  const names = Array.from(new Set(partners));
  const row = [...names, ...names, ...names];
  return (
    <section
      id="partners"
      aria-label="Partners"
      className="bg-[var(--ake-bone)] text-[var(--ake-ink-night)]"
    >
      <div className="mx-auto flex max-w-[1320px] items-stretch border-y border-[var(--ake-ink)]/15 px-6 lg:px-8">
        <p className="flex shrink-0 items-center py-7 pr-6 text-[13px] leading-tight text-[var(--ake-ink)] sm:pr-10">
          Supported by
          <br />
          our partners
        </p>
        <div className="marquee-host mask-fade-x relative min-w-0 flex-1 overflow-hidden border-l border-[var(--ake-ink)]/15">
          <div className="marquee marquee-hover-pause h-full items-center" style={{ "--dur": "32s" } as React.CSSProperties}>
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {row.map((p, i) => (
                  <span
                    key={i}
                    className="font-grotesk whitespace-nowrap px-8 text-[22px] font-semibold text-[var(--ake-ink)]/60 transition-colors duration-300 hover:text-[var(--ake-red)] sm:px-12"
                  >
                    {p}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* WhatsOn: notched feature card + numbered list (services layout).   */
/* ------------------------------------------------------------------ */
export function WhatsOn() {
  const [active, setActive] = useState(0);
  const item = whatsOn[active];
  const color = BRAND[active % BRAND.length];
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  // the nav's What's On dropdown selects a strand by title
  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      const i = whatsOn.findIndex((w) => w.title === t);
      if (i >= 0) setActive(i);
    };
    window.addEventListener("ake:whats-on", on);
    return () => window.removeEventListener("ake:whats-on", on);
  }, []);

  return (
    <section id="whats-on" className="relative bg-[var(--ake-bone)] py-24 text-[var(--ake-ink-night)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-grotesk text-[clamp(2.6rem,5.6vw,4.8rem)] font-medium leading-[0.92]">
            <MaskLines lines={["What’s on", "at Aké."]} />
          </h2>
          <Reveal y={16} className="max-w-[340px] text-[15px] leading-relaxed text-[var(--ake-ink)]">
            Panels, book chats, poetry and music — three days of programme across eight strands.
          </Reveal>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.9fr_1fr] lg:gap-14">
          {/* ---- feature card ---- */}
          <Reveal y={50}>
            <div className="relative grid min-h-[420px] overflow-hidden rounded-[4px] sm:grid-cols-[1fr_1.25fr] lg:h-[440px]">
              {/* image side with a curved right edge */}
              <div
                className="relative order-first h-[260px] overflow-hidden sm:order-last sm:h-auto"
                style={{ borderRadius: "0 46% 52% 0 / 0 24% 70% 0" }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={item.image}
                    className="absolute inset-0"
                    initial={{ clipPath: "inset(0 0 0 100%)", transform: "scale(1.15)" }}
                    animate={{ clipPath: "inset(0 0 0 0%)", transform: "scale(1)" }}
                    exit={{ opacity: 0.999 }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <Image src={item.image} alt={item.title} fill sizes="(min-width:1024px) 36vw, 100vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* notched colour panel overlapping the photo */}
              <motion.div
                className="shape-notch relative z-10 flex flex-col justify-between p-8 text-white sm:-mr-[18%] sm:pr-[24%]"
                animate={{ backgroundColor: color }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    className="flex h-full flex-col"
                    initial={{ opacity: 0, transform: "translate(0px, 24px)" }}
                    animate={{ opacity: 1, transform: "translate(0px, 0px)" }}
                    exit={{ opacity: 0, transform: "translate(0px, -16px)" }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <span className="font-grotesk text-lg font-medium">{pad(active)} /</span>
                    <h3 className="font-grotesk mt-auto pt-10 text-[clamp(2.2rem,3.6vw,3.2rem)] font-medium leading-[0.95]">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-[260px] text-[14px] leading-relaxed text-white/85">{item.body}</p>
                    <ArrowLink href={item.href} className="mt-8 text-white">
                      Explore {item.title.toLowerCase()}
                    </ArrowLink>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </Reveal>

          {/* ---- numbered list ---- */}
          <ul className="self-center border-t border-[var(--ake-ink)]/15">
            {whatsOn.map((w, i) => {
              const on = i === active;
              return (
                <motion.li
                  key={w.title}
                  initial={{ opacity: 0, transform: "translate(30px, 0px)" }}
                  whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                  className="border-b border-[var(--ake-ink)]/15"
                >
                  <button
                    onMouseEnter={() => !scrollState.active && setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group relative flex w-full items-center gap-5 overflow-hidden py-[14px] text-left"
                  >
                    <span
                      className="absolute inset-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        background: `color-mix(in srgb, ${BRAND[i % 4]} 9%, transparent)`,
                        transform: `scaleX(${on ? 1 : 0})`,
                      }}
                    />
                    <span className="relative w-12 shrink-0 whitespace-nowrap pl-2 text-[12px] text-[var(--ake-ink)]">{pad(i)} /</span>
                    <span
                      className="font-grotesk relative text-[17px] font-medium transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: on ? "translateX(6px)" : undefined, color: on ? BRAND[i % 4] : undefined }}
                    >
                      {w.title}
                    </span>
                    <span
                      className="relative ml-auto mr-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
                      style={{ color: on ? BRAND[i % 4] : undefined }}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ThemeBlob: "Culture drives creativity." — the 2026 theme.          */
/* ------------------------------------------------------------------ */
const BLOB_START =
  "M0.5,0.08 C0.74,0.08 0.92,0.26 0.92,0.5 C0.92,0.74 0.74,0.92 0.5,0.92 C0.26,0.92 0.08,0.74 0.08,0.5 C0.08,0.26 0.26,0.08 0.5,0.08 Z";
const BLOB_A =
  "M0.58,0.02 C0.84,0.0 1,0.2 0.99,0.44 C0.98,0.72 0.84,0.99 0.54,0.98 C0.26,0.97 0.0,0.86 0.02,0.56 C0.04,0.28 0.32,0.04 0.58,0.02 Z";
const BLOB_B =
  "M0.5,0.0 C0.8,0.03 1,0.28 0.97,0.54 C0.94,0.82 0.72,1 0.46,0.97 C0.18,0.94 0.02,0.74 0.03,0.47 C0.04,0.2 0.24,-0.02 0.5,0.0 Z";

export function ThemeBlob() {
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(false);
  const [shown, setShown] = useState(false);
  // scroll-linked motion here is pure CSS (px px-sec)

  return (
    <section ref={ref} id="theme-2026" style={SEC} className="relative overflow-hidden bg-[var(--ake-bone)] pb-28 pt-10 text-[var(--ake-ink-night)]">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-6 lg:grid-cols-[1fr_1.15fr] lg:px-8">
        <div>
          <Reveal y={16}>
            <p className="mb-6 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--ake-red)]">
              <span className="h-2 w-2 rotate-45 bg-[var(--ake-ochre)]" />
              {theme.label} | {theme.title}
            </p>
          </Reveal>
          <h2 className="font-grotesk text-[clamp(2.4rem,4.6vw,4.3rem)] font-medium leading-[0.95]">
            <MaskLines lines={theme.headline} />
          </h2>
          {theme.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.2 + i * 0.12} y={20}>
              <p className="mt-6 max-w-[470px] text-[15px] leading-relaxed text-[var(--ake-ink)]">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.45} y={16} className="mt-8">
            <ArrowLink href={theme.href} className="text-[var(--ake-ink-night)]">
              Read more about the theme
            </ArrowLink>
          </Reveal>
        </div>

        <motion.div
          className="relative mx-auto aspect-[1.08] w-full max-w-[640px]"
          onViewportEnter={() => setShown(true)}
          viewport={{ once: true, margin: "-120px" }}
          onHoverStart={() => setHover(true)}
          onHoverEnd={() => setHover(false)}
        >
          {/* rotating orange blob behind (transform only) */}
          <motion.div className="px px-sec absolute inset-[-6%]" style={{ animationName: "px-rot", "--a": "-25deg", "--b": "35deg" } as React.CSSProperties} aria-hidden>
            <svg viewBox="0 0 1 1" className="h-full w-full">
              <path d={BLOB_B} fill="var(--ake-orange)" opacity="0.9" />
            </svg>
          </motion.div>
          {/* ochre slab, like the reference's floating shape */}
          <motion.div
            className="px px-sec absolute -left-[6%] bottom-[6%] z-20 h-[34%] w-[30%]"
            style={{ animationName: "px-y", "--a": "80px", "--b": "-80px" } as React.CSSProperties}
          >
            <motion.div
              className="shape-slant h-full w-full bg-[var(--ake-ochre)]"
              initial={{ transform: "rotate(-30deg) scale(0)" }}
              whileInView={{ transform: "rotate(0deg) scale(1)" }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.6 }}
            />
          </motion.div>
          <svg width="0" height="0" className="absolute" aria-hidden>
            <defs>
              <clipPath id="ake-blob" clipPathUnits="objectBoundingBox">
                <motion.path
                  initial={{ d: BLOB_START }}
                  animate={{ d: shown ? (hover ? BLOB_B : BLOB_A) : BLOB_START }}
                  transition={{ duration: hover ? 0.9 : 1.4, ease: EASE }}
                />
              </clipPath>
            </defs>
          </svg>
          <div className="absolute inset-0 z-10 overflow-hidden" style={{ clipPath: "url(#ake-blob)" }}>
            <motion.div
              className="absolute inset-0"
              initial={{ transform: "scale(1.2)" }}
              whileInView={{ transform: "scale(1)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: EASE }}
            >
              <Image
                src="/images/gallery/IMG_8507.jpg"
                alt="An audience member speaks during a session at Aké Festival"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          {/* the 2026 theme artwork as a badge that turns with scroll */}
          <motion.div
            className="px px-sec absolute -bottom-[4%] right-[2%] z-20 aspect-square w-[34%]"
            style={{ animationName: "px-y", "--a": "60px", "--b": "-60px" } as React.CSSProperties}
          >
          <motion.div
            className="h-full w-full"
            initial={{ transform: "scale(0)" }}
            whileInView={{ transform: "scale(1)" }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 13, delay: 0.8 }}
          >
            <motion.div className="relative h-full w-full rounded-full shadow-[0_30px_60px_-25px_rgba(80,30,20,0.6)] px px-sec" style={{ animationName: "px-rot", "--a": "-90deg", "--b": "90deg" } as React.CSSProperties}>
              <Image
                src="/images/2026_theme.png"
                alt="Native Intelligence — the Aké Festival 2026 theme artwork"
                fill
                sizes="240px"
                className="rounded-full object-cover"
              />
            </motion.div>
          </motion.div>
          </motion.div>
          <motion.span
            className="font-display absolute right-[4%] top-[8%] z-20 rounded-full bg-[var(--ake-ink-night)] px-5 pb-1.5 pt-2.5 text-base uppercase tracking-[0.2em] text-white"
            initial={{ opacity: 0, transform: "scale(0.6)" }}
            whileInView={{ opacity: 1, transform: "scale(1)" }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.9 }}
          >
            {theme.title}
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
