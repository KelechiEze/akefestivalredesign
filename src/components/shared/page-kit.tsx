"use client";

/*
  The shared kit for the inner pages (Aké Review, Media, News, About Us and the
  five London pages). It builds on the Aké Lagos page's pieces, so every page
  speaks the same language:

  PageHero     the opening screen: a photo (or artwork) under the floating
               header, six white columns that lift away once the page is ready,
               then eyebrow, echo headline, line, text and buttons rising in,
               facts settling along the foot. The photo drifts with the pointer
               and slides up as the page scrolls. Red for Lagos, blue for London.
  SectionHead  eyebrow + echo headline on the left, a line and actions on the right.
  Accordion    numbered rows; the round "+" turns orange and rotates to "×".
  LogoTile     a partner logo resting in black; its colour wipes up on hover.
  Marquee      the giant faded words that slide along the foot of a band.
  TiltCard     a card that leans toward the pointer, with a moving glare.
  DaysToGo     days until a date, counted in the browser so it is never stale.
  Glass form   Field / Chips / Submit, the footer's frosted form pieces.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import { useApp } from "@/components/layout/providers";
import { FieldError, useFormFeedback } from "@/components/ui/site-form";
import { usePointerDrift } from "@/lib/use-pointer-drift";
import { partnerLogo, partners, photoCredit } from "@/lib/site";
import { Arrow, EchoTitle, Eyebrow, HeroShutter, Reveal, Shutter, ease } from "@/components/shared/motion-kit";

export { Arrow, EchoTitle, Eyebrow, Reveal, Shutter, ease };

export type Tone = "red" | "blue";
/** Echo colours: the hero's warm pair on red pages, a cool pair on London pages (theme variables, so London turns the warm pair blue too). */
export const echoFor = (tone: Tone, dark = true) =>
  tone === "blue" ? { e1: "#8FB8FF", e2: "#c9d3ff" } : dark ? { e1: "var(--orange)", e2: "var(--peach-2)" } : { e1: "var(--orange)", e2: "var(--red)" };

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */
export type Cta = { label: string; href?: string; kind?: "solid" | "ghost" | "light" | "dark"; soon?: boolean; out?: boolean };

/** An Aké pill button. `soon` marks one that has nowhere to go yet. */
export function PillBtn({ c, onClick }: { c: Cta; onClick?: () => void }) {
  const cls = `lg-btn fx${c.kind && c.kind !== "solid" ? ` ${c.kind}` : ""}`;
  if (c.soon || (!c.href && !onClick)) {
    return (
      <button type="button" className={cls} aria-disabled="true" title={`${c.label}: coming soon`}>
        {c.label} <span className="lg-soon">Soon</span>
      </button>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={cls} onClick={onClick}>
        {c.label} <Arrow />
      </button>
    );
  }
  const ext = c.out || c.href!.startsWith("http");
  if (ext) {
    return (
      <a className={cls} href={c.href} target="_blank" rel="noreferrer">
        {c.label} <Arrow out />
      </a>
    );
  }
  return (
    <Link className={cls} href={c.href!}>
      {c.label} <Arrow />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
type HeroProps = {
  id?: string;
  tone?: Tone;
  eyebrow: string;
  /** the echo headline (h1) */
  title: string;
  /** a second line of the h1, set in Georgia italic */
  titleTail?: string;
  /** a line under the title, e.g. "2026 theme · Native Intelligence" */
  line?: React.ReactNode;
  text?: React.ReactNode;
  ctas?: Cta[];
  facts?: { dt: string; dd: string }[];
  photo?: string;
  photoPos?: string;
  /** artwork on the right instead of (or as well as) a photo */
  art?: React.ReactNode;
  /** a shorter hero for pages that lead straight into their content */
  compact?: boolean;
  /** something pinned along the top of the hero (e.g. the tickets ticker) */
  top?: React.ReactNode;
  size?: "lg" | "xl";
};

const HERO_DRIFT = [{ sel: ".lg-hero-drift", x: -12, y: -8 }];

export function PageHero({
  id,
  tone = "red",
  eyebrow,
  title,
  titleTail,
  line,
  text,
  ctas = [],
  facts = [],
  photo,
  photoPos = "50% 40%",
  art,
  compact,
  top,
  size = "xl",
}: HeroProps) {
  const { ready } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // the photo leans away from the pointer (no lag: see usePointerDrift)
  usePointerDrift(ref, HERO_DRIFT);
  const go = ready || !!reduce;
  const d = reduce ? 0 : 0.4;
  const echo = echoFor(tone);
  const credit = photoCredit(photo);

  return (
    <section
      ref={ref}
      id={id}
      className={`lg-hero pg-hero ${tone}${compact ? " compact" : ""}${art ? " has-art" : ""}${photo ? "" : " no-photo"}`}
      aria-label={title}
    >
      {photo && (
        <div className="lg-hero-photo px-hero">
          <div className="lg-hero-drift">
            <Image src={photo} alt="" fill priority sizes="100vw" quality={92} style={{ objectPosition: photoPos }} />
          </div>
        </div>
      )}
      {credit && (
        <a className="pg-credit" href={credit.href} target="_blank" rel="noopener noreferrer">
          Photo: {credit.credit}
        </a>
      )}
      <div className="lg-hero-shade pg-shade" aria-hidden="true" />
      <div className="pg-hero-glow" aria-hidden="true" />
      {top}

      {!reduce && <HeroShutter go={go} />}

      <div className="pg-hero-grid">
        <div className="lg-hero-body px-fade">
          <Rise go={go} delay={d}>
            <Eyebrow dark>{eyebrow}</Eyebrow>
          </Rise>
          <Rise go={go} delay={d + 0.1}>
            <h1 className={`lg-title pg-h1 ${size}`} style={{ "--e1": echo.e1, "--e2": echo.e2 } as React.CSSProperties}>
              {/* the echo hugs the headline word only, so it grows from its centre */}
              <span className="pg-echoword">
                <span className="lv-echo" aria-hidden="true">
                  {title}
                </span>
                <span className="lv-echo e2" aria-hidden="true">
                  {title}
                </span>
                <span className="lg-crisp">{title}</span>
              </span>
              {titleTail && (
                <>
                  {" "}
                  <em className="pg-tail">{titleTail}</em>
                </>
              )}
            </h1>
          </Rise>
          {line && (
            <Rise go={go} delay={d + 0.2}>
              <div className="lg-hero-theme pg-line">{line}</div>
            </Rise>
          )}
          {text && (
            <Rise go={go} delay={d + 0.3}>
              <div className="lg-hero-text">{text}</div>
            </Rise>
          )}
          {ctas.length > 0 && (
            <Rise go={go} delay={d + 0.4}>
              <div className="lg-hero-btns">
                {ctas.map((c) => (
                  <PillBtn key={c.label} c={c} />
                ))}
              </div>
            </Rise>
          )}
        </div>

        {art && (
          <motion.div
            className="pg-hero-art"
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={go ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 60, scale: 0.94 }}
            transition={{ delay: d + 0.25, duration: 1.2, ease }}
          >
            <div className="px-art">{art}</div>
          </motion.div>
        )}
      </div>

      {facts.length > 0 && (
        <motion.dl
          className="lg-hero-facts pg-facts"
          initial={{ opacity: 0, y: 20 }}
          animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: d + 0.6, duration: 0.9, ease }}
        >
          {facts.map((f) => (
            <div key={f.dt}>
              <dt>{f.dt}</dt>
              <dd>{f.dd}</dd>
            </div>
          ))}
        </motion.dl>
      )}

      {!compact && (
        <motion.span
          className="lg-hero-cue"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={go ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: d + 0.9, duration: 0.8 }}
        >
          <i />
        </motion.span>
      )}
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

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */
export function SectionHead({
  id,
  eyebrow,
  title,
  dark,
  tone = "red",
  side,
  children,
  size,
}: {
  id: string;
  /** a small label above the title; leave out where the wireframe has none */
  eyebrow?: string;
  title: React.ReactNode;
  dark?: boolean;
  tone?: Tone;
  side?: React.ReactNode;
  children?: React.ReactNode;
  size?: "lg";
}) {
  const echo = echoFor(tone, !!dark);
  return (
    <div className="lg-head">
      <div>
        {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
        <EchoTitle id={id} className={size} e1={echo.e1} e2={echo.e2}>
          {title}
        </EchoTitle>
      </div>
      {(side || children) && (
        <div className="lg-headside">
          {side && <p>{side}</p>}
          {children}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Accordion                                                           */
/* ------------------------------------------------------------------ */
export function Accordion({
  items,
  dark,
  first = 0,
  numbered = true,
}: {
  items: { q: string; a: React.ReactNode }[];
  dark?: boolean;
  first?: number | null;
  numbered?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(first);
  return (
    <ul className={`lg-pillars pg-acc${dark ? " on-dark" : ""}`}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.q} delay={Math.min(i, 6) * 0.04} className={open === i ? "on" : undefined}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {numbered && <span className="n">{String(i + 1).padStart(2, "0")}</span>}
            <span className="t">{it.q}</span>
            <span className="plus" aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.p
                key="d"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease }}
              >
                <span>{it.a}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Partner logos                                                       */
/* ------------------------------------------------------------------ */
/** A partner tile: the real logo (black, its colour wiping up on hover) or the name set as a wordmark. */
export function LogoTile({ name }: { name: string }) {
  const p = partners.find((x) => x.name === name) ?? partners.find((x) => x.name.startsWith(name.split(" ")[0]) && name.split(" ")[0] !== "The");
  if (p) {
    const w = Math.round(p.h * p.r);
    return (
      <div className="pm-logo pg-logo" style={{ "--brand": p.color, "--h": `${p.h}px` } as React.CSSProperties}>
        <span className="pm-art">
          <Image className="pm-ink" src={partnerLogo(p, true)} alt={p.name} width={w} height={p.h} />
          <Image className="pm-col" src={partnerLogo(p)} alt="" aria-hidden="true" width={w} height={p.h} />
        </span>
      </div>
    );
  }
  return (
    <div className="pm-logo pg-logo pg-word">
      <span>{name}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */
export function Marquee({ words }: { words: string[] }) {
  return (
    <div className="lg-marquee" aria-hidden="true">
      <div>
        {Array.from({ length: 2 }, (_, k) => (
          <span key={k}>
            {words.map((w) => (
              <span key={w}>
                {w} <i>✦</i>{" "}
              </span>
            ))}
            &nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tilt card                                                           */
/* ------------------------------------------------------------------ */
export function TiltCard({ className, children, max = 10 }: { className?: string; children: React.ReactNode; max?: number }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 16 });
  const sry = useSpring(ry, { stiffness: 120, damping: 16 });
  const gx = useTransform(sry, [-max, max], ["15%", "85%"]);
  const glare = useTransform(gx, (x) => `radial-gradient(60% 50% at ${x} 15%, rgba(255,255,255,0.4), transparent 62%)`);
  return (
    <div className="pg-tilt-wrap">
      <motion.div
        className={`pg-tilt ${className ?? ""}`}
        style={{ rotateX: srx, rotateY: sry }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
          rx.set(((e.clientY - r.top) / r.height - 0.5) * -max * 1.5);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        {children}
        <motion.span className="pg-glare" style={{ background: glare }} aria-hidden="true" />
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Days to go                                                          */
/* ------------------------------------------------------------------ */
const noop = () => () => {};
export function useDaysTo(iso: string) {
  return useSyncExternalStore(
    noop,
    () => {
      const t = new Date();
      t.setHours(0, 0, 0, 0);
      const [y, m, d] = iso.split("-").map(Number);
      return Math.max(0, Math.round((new Date(y, m - 1, d).getTime() - t.getTime()) / 864e5));
    },
    () => null,
  );
}

/** The number rolls up digit by digit once it is known. */
export function DaysToGo({ iso, className }: { iso: string; className?: string }) {
  const days = useDaysTo(iso);
  const s = days === null ? "—" : String(days);
  return (
    <b className={`pg-days ${className ?? ""}`} aria-label={days === null ? undefined : `${days} days`}>
      {s.split("").map((ch, i) => (
        <span key={`${i}-${ch}`} className="pg-digit">
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.8, ease }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </b>
  );
}

/* ------------------------------------------------------------------ */
/* Glass form pieces (the footer's)                                    */
/* ------------------------------------------------------------------ */
export function Field({
  id,
  label,
  type = "text",
  required,
  placeholder,
  auto,
}: {
  id: string;
  label: string;
  type?: "text" | "email";
  required?: boolean;
  placeholder?: string;
  auto?: string;
}) {
  const { errors } = useFormFeedback();
  return (
    <div className="ft-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={auto}
        aria-invalid={errors[id] ? true : undefined}
        aria-describedby={errors[id] ? `${id}-err` : undefined}
      />
      <FieldError name={id} />
    </div>
  );
}

export function Chips({ name, legend, options, value, onChange }: { name: string; legend: string; options: string[]; value?: string; onChange?: (v: string) => void }) {
  return (
    <fieldset className="ft-chips">
      <legend>{legend}</legend>
      {options.map((o, i) => (
        <label key={o}>
          <input
            type="radio"
            name={name}
            value={o}
            {...(value !== undefined ? { checked: value === o, onChange: () => onChange?.(o) } : { defaultChecked: i === 0 })}
          />
          <span>{o}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function Submit({ children }: { children: React.ReactNode }) {
  const { pending } = useFormFeedback();
  return (
    <button className="ft-submit fx" type="submit" disabled={pending} aria-disabled={pending}>
      {pending ? "Sending…" : children}
      <Arrow />
    </button>
  );
}
