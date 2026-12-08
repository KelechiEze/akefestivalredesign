"use client";

/*
  Sections mirrored from akefestival.org, styled with the editorial system:
    FestivalBooks – book spotlight + two counter-running cover rails
    Watch         – on-demand video accordion + lightbox player
    Gallery       – "From last year": pinned horizontal scroll (desktop),
                    swipe rail (touch), lightbox on click
*/

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { books, gallery, galleryHref, spotlight, videos, watchMore } from "@/lib/content";
import { ArrowLink, EASE, MaskLines, Pill, Reveal } from "@/components/ui/motion-kit";
import { Chevron, Play } from "@/components/ui/icons";
import { Overlay } from "@/components/ui/overlay";
import { scrollState } from "@/components/layout/providers";

/* ------------------------------------------------------------------ */
/* 2026 Festival Books                                                  */
/* ------------------------------------------------------------------ */
export function FestivalBooks() {
  const [more, setMore] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 16 });
  const half = Math.ceil(books.length / 2);

  return (
    <section id="books" className="relative overflow-hidden bg-[var(--ake-ink-night)] pb-20 pt-28 text-white">
      {/* soft brand glows (static, no per-frame cost) */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[var(--ake-red)]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-40 h-[420px] w-[420px] rounded-full bg-[var(--ake-orange)]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-grotesk text-[clamp(2.6rem,5.6vw,4.8rem)] font-medium leading-[0.92]">
            <MaskLines lines={["2026 Festival", "Books."]} />
          </h2>
          <Reveal y={16}>
            <ArrowLink href={spotlight.more} className="text-white">
              More festival books
            </ArrowLink>
          </Reveal>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ---- book on a slanted orange plate, tilts with the pointer ---- */}
          <motion.div
            className="relative mx-auto aspect-square w-full max-w-[520px]"
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
          >
            <motion.div
              className="shape-slant absolute inset-[6%_0] bg-[var(--ake-orange)]"
              initial={{ clipPath: "polygon(38% 0, 38% 0, 0 100%, 0 100%)" }}
              whileInView={{ clipPath: "polygon(38% 0, 100% 0, 62% 100%, 0 100%)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
              className="absolute inset-[2%_10%]"
              style={{ translateZ: 60 }}
              initial={{ opacity: 0, y: 60, rotate: -6 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
            >
              <Image
                src={spotlight.image}
                alt="Whyteface by A. Igoni Barrett"
                fill
                sizes="(min-width:1024px) 34vw, 80vw"
                className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          </motion.div>

          {/* ---- copy ---- */}
          <div>
            <Reveal y={16}>
              <span className="font-display text-lg uppercase tracking-[0.35em] text-[var(--ake-orange)]">
                {spotlight.label}
              </span>
            </Reveal>
            <h3 className="font-mega mt-2 text-[clamp(3rem,7vw,5.8rem)] uppercase leading-[0.9]">
              <MaskLines lines={[spotlight.title]} />
            </h3>
            <Reveal delay={0.15} y={16}>
              <p className="font-grotesk mt-3 text-xl text-white/80">By {spotlight.author}</p>
            </Reveal>
            <Reveal delay={0.25} y={20}>
              <p className="mt-6 max-w-[560px] text-[15px] leading-relaxed text-white/75">{spotlight.paragraphs[0]}</p>
              <div className="expand" data-open={more}>
                <div>
                  {spotlight.paragraphs.slice(1).map((p, i) => (
                    <p key={i} className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-white/75">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setMore((v) => !v)}
                aria-expanded={more}
                className="mt-4 text-[14px] font-medium text-[var(--ake-ochre)] underline-offset-4 hover:underline"
              >
                {more ? "Show less" : "Read the full synopsis"}
              </button>
            </Reveal>
            <Reveal delay={0.35} y={16} className="mt-8">
              <Pill href={spotlight.href}>Discover this book</Pill>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ---- cover rails ---- */}
      <div className="relative mt-24 space-y-5">
        <CoverRail items={books.slice(0, half)} dur="70s" />
        <CoverRail items={books.slice(half)} dur="80s" rev />
      </div>
    </section>
  );
}

function CoverRail({ items, dur, rev }: { items: typeof books; dur: string; rev?: boolean }) {
  return (
    <div className="marquee-host mask-fade-x relative overflow-hidden">
      <div className={`marquee marquee-hover-pause py-4 ${rev ? "marquee-rev" : ""}`} style={{ "--dur": dur } as React.CSSProperties}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 gap-5 pr-5" aria-hidden={k === 1}>
            {items.map((b) => (
              <a
                key={b.file}
                href={spotlight.more}
                target="_blank"
                rel="noreferrer"
                tabIndex={k === 1 ? -1 : undefined}
                className="group/cover relative block w-[110px] shrink-0 sm:w-[140px]"
              >
                <div className="relative aspect-[400/581] overflow-hidden rounded-[3px] shadow-[0_18px_30px_-14px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cover:-translate-y-3 group-hover/cover:rotate-[-3deg]">
                  <Image src={b.file} alt={b.title} fill sizes="140px" className="object-cover" />
                </div>
                <span className="mt-2 block truncate text-[12px] text-white/0 transition-colors duration-300 group-hover/cover:text-white/80">
                  {b.title}
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Watch on-demand                                                      */
/* ------------------------------------------------------------------ */
export function Watch() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<string | null>(null);
  const close = useCallback(() => setPlaying(null), []);
  const current = videos.find((v) => v.id === playing);

  return (
    <section id="watch" className="relative bg-[var(--ake-bone)] py-24 text-[var(--ake-ink-night)]">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-grotesk text-[clamp(2.6rem,5.6vw,4.8rem)] font-medium leading-[0.92]">
            <MaskLines lines={["Watch", "on-demand."]} />
          </h2>
          <Reveal y={16}>
            <ArrowLink href={watchMore}>More events to watch on-demand</ArrowLink>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:h-[500px] lg:flex-row">
          {videos.map((v, i) => {
            const on = i === active;
            return (
              <motion.button
                key={v.id}
                onMouseEnter={() => !scrollState.active && setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setPlaying(v.id)}
                aria-label={`Play ${v.kind}: ${v.title}`}
                initial={{ opacity: 0, transform: "translate(0px, 50px)" }}
                whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
                className="group relative h-[260px] overflow-hidden rounded-[4px] text-left text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-auto lg:min-w-0"
                style={{ flexGrow: on ? 2.6 : 1, flexBasis: 0 }}
              >
                <Image
                  src={v.thumb}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ake-ink-night)]/90 via-[var(--ake-ink-night)]/25 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[var(--ake-ink-night)]/60 to-transparent" />
                <div
                  className="absolute inset-0 mix-blend-multiply transition-opacity duration-700"
                  style={{ background: ["#B53A2F", "#F0782F", "#D68C37", "#505050"][i], opacity: on ? 0 : 0.55 }}
                />
                <span className="absolute left-5 top-5 text-[12px] font-medium tracking-wide text-white/85">
                  {String(i + 1).padStart(2, "0")} / {v.kind}
                </span>
                <span
                  className="absolute right-5 top-5 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[var(--ake-red)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--ake-orange)] group-hover:text-white"
                >
                  <Play className="ml-0.5 h-5 w-5" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s]" style={{ opacity: on ? 1 : 0 }} />
                </span>
                <div className="absolute inset-x-5 bottom-5">
                  <span className="block whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-[var(--ake-ochre)]">From the 2026 Festival</span>
                  <h3
                    className="font-grotesk mt-2 max-w-[520px] text-[22px] font-medium leading-tight transition-opacity duration-500 lg:text-[26px]"
                    style={{ opacity: on ? 1 : 0.9 }}
                  >
                    <span className={on ? "" : "lg:line-clamp-3"}>{v.title}</span>
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <Overlay open={!!current} onClose={close} label={current ? current.title : "Video"}>
        {current && (
          <div>
            <div className="relative aspect-video w-full overflow-hidden rounded-[4px] bg-black shadow-2xl">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0`}
                title={current.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
            <p className="font-grotesk mt-4 text-lg text-white">
              <span className="text-[var(--ake-orange)]">{current.kind}</span> · {current.title}
            </p>
          </div>
        )}
      </Overlay>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery — "From last year"                                           */
/* ------------------------------------------------------------------ */
const FRAMES = [
  { w: 420, h: 0.78, shape: "rounded-[4px]" },
  { w: 300, h: 1.25, shape: "shape-slant" },
  { w: 460, h: 0.7, shape: "rounded-[999px_999px_4px_4px]" },
  { w: 340, h: 1.05, shape: "rounded-full" },
  { w: 380, h: 0.9, shape: "rounded-[4px_120px_4px_4px]" },
];

const noopSubscribe = () => () => {};

export function Gallery() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [desktop, setDesktop] = useState(false);
  // CSS scroll-driven animations run the slide entirely on the compositor
  const native = useSyncExternalStore(
    noopSubscribe,
    () => CSS.supports("animation-timeline: view()"),
    () => false,
  );
  const [open, setOpen] = useState<number | null>(null);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const measure = () => {
      const d = track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0;
      setDesktop(mq.matches);
      setDist(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);


  const step = useCallback(
    (d: number) => setOpen((v) => (v === null ? v : (v + d + gallery.length) % gallery.length)),
    [],
  );
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    },
    [step],
  );
  const close = useCallback(() => setOpen(null), []);

  return (
    <section
      id="gallery"
      ref={outer}
      className="relative bg-[var(--ake-bone)] text-[var(--ake-ink-night)]"
      style={
        desktop
          ? ({ height: `calc(100vh + ${dist}px)`, viewTimelineName: "--gal" } as React.CSSProperties)
          : undefined
      }
    >
      <div className={desktop ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        <div className="mx-auto mb-10 flex w-full max-w-[1320px] flex-wrap items-end justify-between gap-6 px-6 lg:px-8">
          <div>
            <Reveal y={16}>
              <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--ake-red)]">Gallery</p>
            </Reveal>
            <h2 className="font-grotesk text-[clamp(2.6rem,5.6vw,4.8rem)] font-medium leading-[0.92]">
              <MaskLines lines={["From", "last year."]} />
            </h2>
          </div>
          <Reveal y={16}>
            <Pill href={galleryHref} color="var(--ake-red)">
              Full gallery
            </Pill>
          </Reveal>
        </div>

        <Track
          native={native}
          desktop={desktop}
          outer={outer}
          trackRef={track}
          dist={dist}
          className={`flex items-center gap-6 px-6 lg:px-8 ${
            desktop ? `w-max ${native ? "gal-track" : ""}` : "no-scrollbar snap-x snap-mandatory overflow-x-auto"
          }`}
        >
          {gallery.map((src, i) => (
            <GalleryItem key={src} src={src} i={i} lift={desktop} onOpen={() => setOpen(i)} />
          ))}
          <a
            href={galleryHref}
            target="_blank"
            rel="noreferrer"
            className="group flex aspect-square w-[260px] shrink-0 snap-start flex-col items-center justify-center rounded-full bg-[var(--ake-orange)] text-white transition-transform duration-500 hover:scale-105"
          >
            <span className="font-grotesk text-3xl font-medium">Full gallery</span>
            <Chevron className="mt-2 h-6 w-6 transition-transform duration-500 group-hover:translate-x-2" />
          </a>
        </Track>

        {desktop && (
          <div className="mx-auto mt-10 w-full max-w-[1320px] px-8">
            <div className="h-[2px] w-full bg-[var(--ake-ink)]/15">
              <div className="px px-gal h-full origin-left bg-[var(--ake-red)]" style={{ animationName: "px-scale-x" }} />
            </div>
          </div>
        )}
      </div>

      <Overlay open={open !== null} onClose={close} onKey={onKey} label="Gallery photo">
        {open !== null && (
          <div className="relative">
            <div className="relative aspect-[840/646] max-h-[80vh] w-full overflow-hidden rounded-[4px]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={open}
                  className="absolute inset-0"
                  initial={{ opacity: 0, transform: "scale(1.04)" }}
                  animate={{ opacity: 1, transform: "scale(1)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <Image src={gallery[open]} alt={`Aké Festival photo ${open + 1}`} fill sizes="1100px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-4 flex items-center justify-between text-white">
              <span className="font-grotesk text-sm text-white/70">
                {String(open + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    onClick={() => step(d)}
                    aria-label={d < 0 ? "Previous photo" : "Next photo"}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-[var(--ake-red)]"
                  >
                    <Chevron className={`h-5 w-5 ${d < 0 ? "rotate-180" : ""}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Overlay>
    </section>
  );
}

function GalleryItem({
  src,
  i,
  lift: staggered,
  onOpen,
}: {
  src: string;
  i: number;
  lift: boolean;
  onOpen: () => void;
}) {
  const f = FRAMES[i % FRAMES.length];
  // inner counter-drift so each photo slides inside its frame
  // polygon clip-paths repaint if their content moves, so only drift inside rounded frames
  const drift = f.shape !== "shape-slant";

  const lift = i % 2 ? 40 : -30;
  return (
    <motion.button
      onClick={onOpen}
      aria-label={`Open photo ${i + 1}`}
      className={`group relative shrink-0 snap-start overflow-hidden ${f.shape}`}
      style={{ width: `min(${f.w}px, 78vw)`, aspectRatio: `${1 / f.h}`, marginTop: staggered ? lift : 0 }}
      initial={{ opacity: 0, transform: "scale(0.9)" }}
      whileInView={{ opacity: 1, transform: "scale(1)" }}
      viewport={{ once: true, margin: "0px -10% 0px 0px" }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div
        className={`absolute inset-[0_-10%] ${drift ? "px px-gal" : ""}`}
        style={drift ? ({ animationName: "px-x", "--a": "8%", "--b": "-8%" } as React.CSSProperties) : undefined}
      >
        <Image
          src={src}
          alt={`Aké Festival — from last year, photo ${i + 1}`}
          fill
          sizes="460px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
      </div>
      <span className="absolute inset-0 bg-[var(--ake-red)] opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-40" />
    </motion.button>
  );
}

/** Gallery track: CSS scroll-driven where supported; JS-driven fallback otherwise. */
function Track({
  native,
  desktop,
  outer,
  trackRef,
  dist,
  className,
  children,
}: {
  native: boolean;
  desktop: boolean;
  outer: React.RefObject<HTMLElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;
  dist: number;
  className: string;
  children: React.ReactNode;
}) {
  if (!desktop || native) {
    return (
      <div ref={trackRef} className={className}>
        {children}
      </div>
    );
  }
  return (
    <JsTrack outer={outer} trackRef={trackRef} dist={dist} className={className}>
      {children}
    </JsTrack>
  );
}

function JsTrack({
  outer,
  trackRef,
  dist,
  className,
  children,
}: {
  outer: React.RefObject<HTMLElement | null>;
  trackRef: React.RefObject<HTMLDivElement | null>;
  dist: number;
  className: string;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const d = useMotionValue(dist);
  useEffect(() => d.set(dist), [d, dist]);
  const x = useTransform(() => -scrollYProgress.get() * d.get());
  return (
    <motion.div ref={trackRef} style={{ x }} className={className}>
      {children}
    </motion.div>
  );
}
