"use client";

/*
  The "check your email" modals, one per form, opened after a form really
  sends. A native <dialog> (top layer, focus trapped, Esc / backdrop / Done
  close it, focus goes back to the page), in the page's colour: red on Lagos
  pages, blue on London pages (the dialog inherits --acc).

    the stage     the one colour section: an illustration for the form that
                  draws itself (contact: a letter into its envelope; stands:
                  a market stall going up; waitlist: a ticket for 3 July),
                  then a tick, with a few dots bursting out
    the title     "Thank you, Ada. Now check your email." + the address
    the receipt   what they sent, on a dashed slip
    next steps    three short lines
    the buttons   one that suits the form, and Done

  Motion: transform, opacity and SVG stroke drawing only, all over in about
  1.3s; nothing moves for visitors who ask for reduced motion.
  Styles: src/styles/pages/48-form-modal.css.
*/
import { motion, useReducedMotion, type Transition } from "motion/react";
import { useEffect, useRef } from "react";
import Link from "@/components/shared/site-link";
import { calendarHref, routes } from "@/lib/site";

export type Sent = { first: string; email: string; details: { label: string; value: string }[] };
export type SentVariant = "contact" | "stand" | "waitlist";

const ease = [0.22, 1, 0.36, 1] as const;

type Copy = {
  eyebrow: string;
  title: (first: string) => string;
  receipt: string;
  steps: { title: string; text: string }[];
  cta: { label: string; href: string; external?: boolean };
};

const COPY: Record<SentVariant, Copy> = {
  contact: {
    eyebrow: "Message sent",
    title: (first) => `Thank you${first ? `, ${first}` : ""}. Now check your email.`,
    receipt: "Your message",
    steps: [
      { title: "Look for our email", text: "A copy of your message is on its way. Not there in a few minutes? Check spam or promotions and mark us as safe." },
      { title: "We'll reply to that address", text: "Someone from the Aké team reads every message, usually within a few working days." },
      { title: "Anything urgent?", text: "Write to office@akefestival.org and mention the website form." },
    ],
    cta: { label: "Explore the festival", href: routes.lagos },
  },
  stand: {
    eyebrow: "Stand application sent",
    title: (name) => `Thank you${name ? `, ${name}` : ""}. Now check your email.`,
    receipt: "Your application",
    steps: [
      { title: "Look for our email", text: "A confirmation with your application is on its way. Not there in a few minutes? Check spam or promotions." },
      { title: "What happens next", text: "The Aké London team will send the stand price, size and set-up times, and confirm your place." },
      { title: "Questions before then?", text: "Write to office@akefestival.org with your business name." },
    ],
    cta: { label: "Explore Aké London", href: routes.london },
  },
  waitlist: {
    eyebrow: "You're on the waitlist",
    title: (first) => `You're on the list${first ? `, ${first}` : ""}. Now check your email.`,
    receipt: "Your sign-up",
    steps: [
      { title: "Look for our email", text: "Your confirmation is on its way. Not there in a few minutes? Check spam or promotions, so the line-up news finds you." },
      { title: "What you'll hear about", text: "The line-up as soon as it's announced, and a reminder before early bird prices end." },
      { title: "Leave whenever you like", text: "Every email we send has an unsubscribe link at the bottom: one click and you're off the list." },
    ],
    cta: { label: "Add 3 July to calendar", href: calendarHref, external: true },
  },
};

export function FormSentModal({ sent, variant, onClose }: { sent: Sent | null; variant: SentVariant; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion() ?? false;
  const copy = COPY[variant];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (sent && !d.open) d.showModal();
    if (!sent && d.open) d.close();
  }, [sent]);

  const close = () => ref.current?.close();
  const rise = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.35 + i * 0.07, duration: 0.5, ease } };

  return (
    <dialog
      ref={ref}
      className={`nl-modal fs-modal fs-${variant}`}
      aria-labelledby="fs-modal-t"
      aria-describedby="fs-modal-d"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {sent && (
        <div className="fs-card">
          <div className="fs-stage" aria-hidden="true">
            <span className="fs-ring a" />
            <span className="fs-ring b" />
            <Burst reduce={reduce} />
            <div className="fs-art">
              {variant === "contact" && <Envelope reduce={reduce} />}
              {variant === "stand" && <Stall reduce={reduce} />}
              {variant === "waitlist" && <Ticket reduce={reduce} />}
              <Tick reduce={reduce} />
            </div>
          </div>
          <button type="button" className="fs-x" onClick={close} aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          <div className="fs-body">
            <motion.p className="nl-eyebrow" {...rise(0)}>
              {copy.eyebrow}
            </motion.p>
            <motion.h2 id="fs-modal-t" {...rise(1)}>
              {copy.title(sent.first)}
            </motion.h2>
            <motion.p id="fs-modal-d" className="fs-lede" {...rise(2)}>
              We&rsquo;ve sent a confirmation to <b className="nl-email">{sent.email}</b>.
            </motion.p>

            {sent.details.length > 0 && (
              <motion.dl className="fs-receipt" {...rise(3)}>
                <span className="fs-receipt-t">{copy.receipt}</span>
                {sent.details.map((d) => (
                  <div key={d.label}>
                    <dt>{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </motion.dl>
            )}

            <ol className="fs-steps">
              {copy.steps.map((s, i) => (
                <motion.li key={s.title} {...rise(4 + i)}>
                  <span className="nl-n">{i + 1}</span>
                  <div>
                    <b>{s.title}</b>
                    <p>{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <motion.div className="nl-btns" {...rise(7)}>
              {copy.cta.external ? (
                <a className="nl-btn" href={copy.cta.href} target="_blank" rel="noopener noreferrer" onClick={close}>
                  {copy.cta.label}
                  <Arrow />
                </a>
              ) : (
                <Link className="nl-btn" href={copy.cta.href} onClick={close}>
                  {copy.cta.label}
                  <Arrow />
                </Link>
              )}
              <button type="button" className="nl-btn ghost" onClick={close} autoFocus>
                Done
              </button>
            </motion.div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- the illustrations (white line drawings on the colour stage) ---------- */

type Art = { reduce: boolean };
const W = { fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** draw a line from nothing, at a moment */
function draw(reduce: boolean, delay: number, duration = 0.5) {
  return reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay, duration, ease } as Transition };
}
function pop(reduce: boolean, delay: number, from: Record<string, number> = { opacity: 0, scale: 0.6 }) {
  return reduce ? {} : { initial: from, animate: { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, scaleY: 1 }, transition: { delay, duration: 0.5, ease } as Transition };
}

/** a letter slides down into its envelope, and the flap closes */
function Envelope({ reduce }: Art) {
  return (
    <svg viewBox="0 0 160 120" width="160" height="120">
      <defs>
        <clipPath id="fs-env-clip">
          <rect x="0" y="0" width="160" height="88" />
        </clipPath>
      </defs>
      {/* the letter */}
      <g clipPath="url(#fs-env-clip)">
        <motion.g {...(reduce ? {} : { initial: { y: -46 }, animate: { y: 0 }, transition: { delay: 0.15, duration: 0.6, ease } })}>
          <rect x="44" y="34" width="72" height="56" rx="3" fill="rgba(255,255,255,0.16)" stroke="#fff" strokeWidth="2.4" />
          <path d="M54 48h40M54 58h52M54 68h30" {...W} strokeWidth={2.4} opacity={0.85} />
        </motion.g>
      </g>
      {/* the envelope */}
      <motion.path d="M28 50h104v56H28z" {...W} {...draw(reduce, 0, 0.55)} />
      <motion.path d="M28 106l38-30M132 106L94 76" {...W} strokeWidth={2.4} opacity={0.7} {...draw(reduce, 0.35, 0.4)} />
      {/* the flap, folding down over the letter */}
      <motion.path
        d="M28 50l52 36 52-36"
        {...W}
        style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
        {...(reduce ? {} : { initial: { scaleY: -1, opacity: 0 }, animate: { scaleY: 1, opacity: 1 }, transition: { delay: 0.7, duration: 0.45, ease } })}
      />
      {/* speed lines */}
      <motion.path d="M8 62h12M4 74h16M10 86h10" {...W} strokeWidth={2.4} opacity={0.6} {...draw(reduce, 0.85, 0.35)} />
    </svg>
  );
}

/** a market stall goes up: poles, the striped awning drops, goods on the counter */
function Stall({ reduce }: Art) {
  const scallops = "M30 52q8.33 12 16.67 0q8.33 12 16.67 0q8.33 12 16.66 0q8.33 12 16.67 0q8.33 12 16.67 0q8.33 12 16.66 0";
  return (
    <svg viewBox="0 0 160 120" width="160" height="120">
      {/* poles and counter */}
      <motion.path d="M36 52v58M124 52v58" {...W} {...draw(reduce, 0, 0.45)} />
      <motion.path d="M26 82h108v12H26z" {...W} {...draw(reduce, 0.2, 0.5)} />
      <motion.path d="M20 110h120" {...W} strokeWidth={2.4} opacity={0.6} {...draw(reduce, 0.1, 0.5)} />
      {/* the awning: drops from the top bar */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
        {...(reduce ? {} : { initial: { scaleY: 0, opacity: 0 }, animate: { scaleY: 1, opacity: 1 }, transition: { delay: 0.35, duration: 0.5, ease } })}
      >
        <path d="M24 30h112l-6 22H30z" fill="rgba(255,255,255,0.14)" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        <path d="M46.7 30l-1 22M63.3 30v22M80 30v22M96.7 30v22M113.3 30l1 22" stroke="#fff" strokeWidth="2.4" opacity="0.75" />
        <path d={scallops} {...W} />
      </motion.g>
      {/* goods on the counter */}
      <motion.circle cx="52" cy="74" r="7" style={{ fill: "var(--orange, #f38a32)" }} {...pop(reduce, 0.8, { opacity: 0, y: -14 })} />
      <motion.rect x="70" y="64" width="14" height="18" rx="2" fill="#fff" {...pop(reduce, 0.88, { opacity: 0, y: -14 })} />
      <motion.path d="M94 82l9-16 9 16z" fill="rgba(255,255,255,0.75)" {...pop(reduce, 0.96, { opacity: 0, y: -14 })} />
    </svg>
  );
}

/** a ticket for 3 July swings in, the perforation draws, the stub's date lands */
function Ticket({ reduce }: Art) {
  return (
    <motion.svg
      viewBox="0 0 160 120"
      width="160"
      height="120"
      style={{ transformOrigin: "50% 50%" }}
      {...(reduce ? {} : { initial: { rotate: -14, y: 10, opacity: 0 }, animate: { rotate: -6, y: 0, opacity: 1 }, transition: { duration: 0.65, ease } })}
    >
      <path
        d="M18 34h124v18a8 8 0 0 0 0 16v18H18V68a8 8 0 0 0 0-16z"
        fill="rgba(255,255,255,0.14)"
        stroke="#fff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <motion.path d="M108 38v44" stroke="#fff" strokeWidth="2.4" strokeDasharray="4 5" opacity={0.8} {...draw(reduce, 0.35, 0.4)} />
      <motion.g {...(reduce ? {} : { initial: { opacity: 0, x: -8 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.45, duration: 0.45, ease } })}>
        <text x="30" y="56" fill="#fff" fontSize="15" fontWeight="800" letterSpacing="1">
          AKÉ
        </text>
        <text x="30" y="72" fill="#fff" fontSize="9" fontWeight="700" letterSpacing="1.6" opacity="0.85">
          LONDON
        </text>
      </motion.g>
      <motion.g {...pop(reduce, 0.7, { opacity: 0, scale: 1.6 })} style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
        <text x="125" y="58" fill="#fff" fontSize="16" fontWeight="900" textAnchor="middle">
          3
        </text>
        <text x="125" y="70" fill="#fff" fontSize="7.5" fontWeight="700" letterSpacing="1" textAnchor="middle">
          JULY
        </text>
      </motion.g>
    </motion.svg>
  );
}

/** the tick badge, last */
function Tick({ reduce }: Art) {
  return (
    <motion.span
      className="fs-tick"
      {...(reduce ? {} : { initial: { scale: 0, rotate: -40 }, animate: { scale: 1, rotate: 0 }, transition: { type: "spring", stiffness: 420, damping: 14, delay: 1 } })}
    >
      <svg viewBox="0 0 20 20" width="22" height="22">
        <motion.path
          d="M5 10.5l3.2 3.2L15 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw(reduce, 1.15, 0.3)}
        />
      </svg>
    </motion.span>
  );
}

/** a few dots burst out from behind the drawing as the tick lands */
const DOTS = [
  { x: -92, y: -38, s: 8, c: "o" },
  { x: 96, y: -44, s: 6, c: "w" },
  { x: -70, y: 46, s: 5, c: "w" },
  { x: 84, y: 40, s: 9, c: "o" },
  { x: -112, y: 6, s: 4, c: "w" },
  { x: 116, y: -4, s: 5, c: "w" },
  { x: 30, y: -64, s: 4, c: "o" },
  { x: -36, y: -60, s: 5, c: "w" },
];
function Burst({ reduce }: Art) {
  if (reduce) return null;
  return (
    <span className="fs-burst">
      {DOTS.map((d, i) => (
        <motion.i
          key={i}
          className={d.c === "o" ? "o" : undefined}
          style={{ width: d.s, height: d.s }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
          animate={{ x: d.x, y: d.y, opacity: [0, 1, 1, 0.85], scale: 1 }}
          transition={{ delay: 1 + i * 0.02, duration: 0.7, ease }}
        />
      ))}
    </span>
  );
}
