"use client";

/*
  Home hero: Aké Lagos | Aké London, after docs/reference/herosecitionlagos.mp4.

  Two halves side by side: Lagos on the left in Aké red, London on the right
  in logo blue. Each has a cut-out portrait (no background), its headline and
  a Discover button.

  - Hover a half (mouse only) and the divider slides toward the other: the
    half you point at grows. Pure CSS (:has), no JS.
  - Discover opens that half to (almost) the full width. The other folds into
    a thin strip with its name and an arrow; the portrait moves over and grows,
    the festival photos (tinted in the half's colour, baked into the files)
    fade in behind it, and the date, text, links and photo picker appear.
  - The strip opens the other festival the same way; "Both festivals", or
    Escape, brings the halves back.
  - Photos change by themselves: slowly on both halves at rest, on a timed
    bar (the thumbnails) when a half is open.

  Each half's content sits on a stage as wide as the hero, pinned to the half's
  outer edge, so a half changing width only shows more or less of it: nothing
  inside reflows and the photos never resize mid-move. Moves are CSS
  transitions on translate, scale and opacity; the portraits follow the
  pointer with no lag (usePointerDrift: one rAF writing transform). Styles: src/styles/pages/53-split-hero.css.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSides, type HeroSide } from "@/lib/site";
import { useApp } from "@/components/layout/providers";
import { usePointerDrift } from "@/lib/use-pointer-drift";

/** the portrait leans with the pointer; the photos drift the other way, less */
const SPLIT_DRIFT = [
  { sel: ".dh-cut-px", x: -16, y: -8 },
  { sel: ".dh-photos", x: 10, y: 6 },
];

type Mode = "split" | HeroSide["key"];

/** how long each photo shows on an open half; at rest they change more slowly */
const OPEN_MS = 5200;
const REST_MS = 6500;

export function SplitHero() {
  const [mode, setMode] = useState<Mode>("split");
  const [photo, setPhoto] = useState<Record<HeroSide["key"], number>>({
    lagos: 0,
    london: 0,
  });
  const [hidden, setHidden] = useState(false);
  const [inView, setInView] = useState(false);
  const { ready } = useApp();
  const root = useRef<HTMLElement>(null);

  // the halves arrive once the preloader has lifted (one frame later, so the
  // start position is painted first and the move is seen)
  useEffect(() => {
    if (!ready) return;
    const id = requestAnimationFrame(() => setInView(true));
    return () => cancelAnimationFrame(id);
  }, [ready]);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const step = useCallback((key: HeroSide["key"]) => {
    const n = heroSides.find((s) => s.key === key)!.photos.length;
    setPhoto((p) => ({ ...p, [key]: (p[key] + 1) % n }));
  }, []);

  // at rest both halves change photo now and then (an open half uses its timed bar)
  useEffect(() => {
    if (mode !== "split" || hidden || !inView) return;
    const id = window.setInterval(() => {
      step("lagos");
      window.setTimeout(() => step("london"), REST_MS / 2);
    }, REST_MS);
    return () => window.clearInterval(id);
  }, [mode, hidden, inView, step]);

  // the portraits lean with the pointer and the photos drift the other way (no lag: see usePointerDrift)
  usePointerDrift(root, SPLIT_DRIFT);

  // a keyboard user is taken to what just appeared (a mouse user's focus stays put)
  const focusIn = (selector: string) =>
    requestAnimationFrame(() =>
      root.current
        ?.querySelector<HTMLElement>(selector)
        ?.focus({ preventScroll: true }),
    );
  const open = (key: HeroSide["key"], keyboard: boolean) => {
    setMode(key);
    if (keyboard) focusIn(`[data-side="${key}"] .dh-more a`);
  };
  const close = (keyboard: boolean) => {
    const was = mode;
    setMode("split");
    if (keyboard && was !== "split") focusIn(`[data-side="${was}"] .dh-btn`);
  };

  return (
    <section
      ref={root}
      className={`dh${inView ? " is-in" : ""}`}
      data-mode={mode}
      aria-label="Aké Lagos and Aké London"
      onKeyDown={(e) => {
        if (e.key === "Escape" && mode !== "split") close(true);
      }}
    >
      <h1 className="sr-only">Aké Arts &amp; Book Festival</h1>

      {heroSides.map((s, i) => (
        <Side
          key={s.key}
          side={s}
          first={i === 0}
          mode={mode}
          photo={photo[s.key]}
          onPhoto={(n) => setPhoto((p) => ({ ...p, [s.key]: n }))}
          onStep={() => step(s.key)}
          paused={hidden || !inView}
          onOpen={(keyboard) => open(s.key, keyboard)}
          onClose={close}
        />
      ))}

      {/* the seal on the divider: both cities, turning slowly */}
      <div className="dh-seal" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs>
            <path
              id="dh-ring"
              d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"
            />
          </defs>
          <text>
            <textPath href="#dh-ring" textLength="285">
              AKÉ LAGOS · AKÉ LONDON · BOOKS · IDEAS ·
            </textPath>
          </text>
        </svg>
        <span>&amp;</span>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* One half                                                            */
/* ------------------------------------------------------------------ */
function Side({
  side,
  first,
  mode,
  photo,
  onPhoto,
  onStep,
  paused,
  onOpen,
  onClose,
}: {
  side: HeroSide;
  first: boolean;
  mode: Mode;
  photo: number;
  onPhoto: (n: number) => void;
  onStep: () => void;
  paused: boolean;
  onOpen: (keyboard: boolean) => void;
  onClose: (keyboard: boolean) => void;
}) {
  const isOpen = mode === side.key;
  const folded = mode !== "split" && !isOpen;
  const k = side.key;

  return (
    <div
      className={`dh-side dh-${k}`}
      data-side={k}
      role="group"
      aria-label={side.name}
    >
      {/* a folded half's content is out of reach; its strip (below) stays usable */}
      <div className="dh-stage" {...(folded ? { inert: true } : {})}>
        {/* the colour field */}
        <div className="dh-field" aria-hidden="true" />

        {/* festival photos in the half's colour */}
        <div className="dh-photos" aria-hidden="true">
          {side.photos.map((p, n) => (
            <div key={p.src} className={`dh-photo${n === photo ? " on" : ""}`}>
              <Image src={p.src} alt="" fill sizes="100vw" quality={75} />
            </div>
          ))}
        </div>
        <div className="dh-shade" aria-hidden="true" />

        {/* the city's name, very large and outlined, drifting behind */}
        <p className="dh-word" aria-hidden="true">
          <span>{k === "lagos" ? "Lagos" : "London"}</span>
          <span>{k === "lagos" ? "Lagos" : "London"}</span>
        </p>

        {/* the portrait */}
        <div className="dh-cut">
          <div className="dh-cut-px">
            <div className="dh-cut-in">
              <span className="dh-glow" aria-hidden="true" />
              <Image
                src={side.cut.src}
                alt={side.cut.alt}
                width={side.cut.w}
                height={side.cut.h}
                sizes="(max-width: 860px) 70vw, 60vw"
                quality={92}
                preload
              />
            </div>
          </div>
        </div>

        {/* words */}
        <div className="dh-copy">
          <p className="dh-eyebrow">
            <span>{side.eyebrow}</span>
          </p>
          <h2 className="dh-title">
            <span className="dh-ln">
              <span>{side.title[0]}</span>
            </span>{" "}
            <span className="dh-ln">
              <span>{side.title[1]}</span>
            </span>
          </h2>
          <p className="dh-line">{side.line}</p>

          {/* the Discover button and, in its place when open, the rest of the words */}
          <div className="dh-swap">
            <div className="dh-rest">
              <Press
                className="dh-btn"
                onClick={(e) => onOpen(e.detail === 0)}
                aria-expanded={isOpen}
                aria-label={`Discover ${side.name}`}
                tabIndex={isOpen ? -1 : 0}
              >
                <span className="dh-btn-t">Discover</span>
                <span className="dh-btn-i" aria-hidden="true">
                  <Arrow />
                  <Arrow />
                </span>
              </Press>
            </div>

            {/* shown when the half is open */}
            <div className="dh-more" {...(!isOpen ? { inert: true } : {})}>
              <p className="dh-text">{side.text}</p>
              <div className="dh-ctas">
                {side.ctas.map((c, n) => (
                  <Link
                    key={c.label}
                    href={c.href}
                    className={`dh-cta${n === 0 ? " solid" : ""}`}
                  >
                    <span>{c.label}</span>
                    <Arrow />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* photo picker, with the bar that times each photo */}
        <div className="dh-foot" {...(!isOpen ? { inert: true } : {})}>
          <div
            className="dh-thumbs"
            role="group"
            aria-label={`${side.name} photos`}
          >
            {side.photos.map((p, n) => (
              <button
                key={p.src}
                type="button"
                className={n === photo ? "on" : undefined}
                aria-label={`Show photo ${n + 1}: ${p.alt}`}
                aria-pressed={n === photo}
                onClick={() => onPhoto(n)}
              >
                <Image src={p.src} alt="" fill sizes="96px" quality={60} />
                {n === photo && isOpen && (
                  <i
                    key={`${p.src}-${photo}`}
                    style={{
                      animationDuration: `${OPEN_MS}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={onStep}
                  />
                )}
              </button>
            ))}
          </div>
          <p className="dh-count">
            <b>{String(photo + 1).padStart(2, "0")}</b> /{" "}
            {String(side.photos.length).padStart(2, "0")}
          </p>
          <Press className="dh-back" onClick={(e) => onClose(e.detail === 0)}>
            <span>Both festivals</span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </Press>
        </div>
      </div>

      {/* folded: the strip that opens this half */}
      <button
        type="button"
        className="dh-strip"
        onClick={(e) => onOpen(e.detail === 0)}
        tabIndex={folded ? 0 : -1}
        aria-hidden={!folded}
        aria-label={`Show ${side.name}`}
      >
        <span className="dh-strip-a" aria-hidden="true">
          <Arrow flip={!first} />
        </span>
        <span className="dh-strip-t">{side.name}</span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A button with a ripple from where it was pressed                    */
/* ------------------------------------------------------------------ */
function Press({
  className,
  children,
  onPointerDown,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const [ripples, setRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const n = useRef(0);
  return (
    <button
      type="button"
      className={className}
      onPointerDown={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const id = ++n.current;
        setRipples((list) => [
          ...list.slice(-2),
          { id, x: e.clientX - r.left, y: e.clientY - r.top },
        ]);
        onPointerDown?.(e);
      }}
      {...rest}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="dh-ripple"
          style={{ left: r.x, top: r.y }}
          aria-hidden="true"
          onAnimationEnd={() =>
            setRipples((list) => list.filter((x) => x.id !== r.id))
          }
        />
      ))}
    </button>
  );
}

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
