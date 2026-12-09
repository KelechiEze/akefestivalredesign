"use client";

/*
  Home: festival books as a 3D shelf in a display case.

  Every book is a real box in 3D (cover, spine, page block, top and back)
  standing on a glossy plinth that mirrors it. Every book is on show at once:
  the centre one swings round to face you, standing straight, and a band of
  light passes over its cover; the rest stand either side as spines. The shelf
  turns by itself, one book every few seconds, without end: a line beside
  the details fills as the next turn comes, and it waits while you hover,
  while the book is open, or while the shelf is off screen.

  Hover a spine and it lifts; click it (or use the arrows, the keyboard or a
  swipe) and the row slides while the old book turns back into a spine and
  the new one swings out. Click the cover (or "Open the book") and it flips
  to its blank back, then a paper sheet grows out of it to fill the screen
  with the book's page; closing folds the sheet back into the book.

  The shelf is drawn as a window of slots around the active book, keyed by
  an ever-growing position, so it loops forever. Books are sized from the
  case's width so that they all fit, on any screen.
*/
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { bookCover, books, bookSpine, type Book } from "@/lib/site";
import { useScrollLock } from "@/lib/use-scroll-lock";

type Filter = "all" | "lagos" | "london";
type Dims = { h: number; cw: number; sw: number; gap: number; lift: number; small: boolean };
/* where the shelf is, and where it was a moment ago (for slots arriving or leaving) */
type Nav = { a: number; from: number; f: Filter; fresh: boolean };

const MAX_SIDE = 5; // at most five spines either side of the open book
const AUTO_MS = 3000; // time on each book before the shelf turns
const FLIP_MS = 560;
const FILTERS: { k: Filter; label: string }[] = [
  { k: "all", label: "All" },
  { k: "lagos", label: "Lagos" },
  { k: "london", label: "London" },
];
/* the shelf moves slowly and settles softly */
const slide = { type: "spring", stiffness: 88, damping: 21, mass: 1.1 } as const;
const quick = { type: "spring", stiffness: 320, damping: 26 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

const noop = () => () => {};
const mod = (v: number, n: number) => ((v % n) + n) % n;
const pad = (v: number) => String(v).padStart(2, "0");
/** Book sizes from the case width, so every book on the shelf fits in it. */
const dimsFor = (w: number, side: number): Dims => {
  // the row is one cover plus 2 × side spines (each ~0.257 of a cover wide) plus the gaps round the cover
  const cw = Math.round(Math.min(196, (w * 0.9) / (1.16 + side * 2 * 0.257)));
  return { h: Math.round(cw * 1.5), cw, sw: Math.round(cw * 0.225), gap: Math.max(3, Math.round(cw * 0.032)), lift: Math.round(cw * 0.08), small: cw < 190 };
};
/** Centre of the slot `d` places from the open book. */
const xFor = (d: number, D: Dims) =>
  d === 0 ? 0 : Math.sign(d) * (D.cw / 2 + D.gap * 2.5 + D.sw / 2 + (Math.abs(d) - 1) * (D.sw + D.gap));
const edition = (b: Book) => (b.f === "lagos" ? "Aké Lagos" : "Aké London");

export function FestivalBooks() {
  const reduce = useReducedMotion();
  const [nav, setNav] = useState<Nav>({ a: 0, from: 0, f: "all", fresh: false });
  const list = useMemo(() => books.filter((b) => nav.f === "all" || b.f === nav.f), [nav.f]);
  const n = list.length;
  const cur = list[mod(nav.a, n)];

  const caseRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(900);
  const [flip, setFlip] = useState(false);
  const [open, setOpen] = useState<DOMRect | null>(null);
  const [hold, setHold] = useState(false); // pointer or focus on the shelf
  const [stopped, setStopped] = useState(false); // the pause button
  const inView = useInView(caseRef, { amount: 0.4 });

  useEffect(() => {
    const el = caseRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // every book is on show: the spines split either side of the open one (one more on the right when even)
  const lo = -Math.min(MAX_SIDE, Math.floor((n - 1) / 2));
  const hi = Math.min(MAX_SIDE, Math.ceil((n - 1) / 2));
  const D = dimsFor(w, Math.max(-lo, hi));
  const busy = flip || open !== null;
  const paused = busy || hold || stopped || !inView || !!reduce;

  const go = useCallback((d: number) => {
    if (d === 0) return;
    setNav((s) => ({ ...s, a: s.a + d, from: s.a, fresh: false }));
  }, []);
  const pick = (f: Filter) => {
    if (f === nav.f || busy) return;
    setNav({ a: 0, from: 0, f, fresh: true });
  };

  // autoplay: a progress value runs to 1, then the shelf turns; a pause keeps its place
  const prog = useMotionValue(0);
  const turnKey = `${nav.f}:${nav.a}`;
  const lastKey = useRef(turnKey);
  useEffect(() => {
    if (lastKey.current !== turnKey) {
      lastKey.current = turnKey;
      prog.set(0);
    }
    if (paused) return;
    const left = Math.max(0.05, 1 - prog.get()) * AUTO_MS;
    const run = animate(prog, 1, { duration: left / 1000, ease: "linear", onComplete: () => go(1) });
    return () => run.stop();
  }, [turnKey, paused, prog, go]);

  // open: the cover flips to its back, then the sheet grows out of it
  const openBook = () => {
    if (busy) return;
    setFlip(true);
    window.setTimeout(
      () => {
        const r = coverRef.current?.getBoundingClientRect();
        if (r) setOpen(r);
      },
      reduce ? 0 : FLIP_MS,
    );
  };

  const slots = [];
  for (let v = nav.a + lo - 1; v <= nav.a + hi + 1; v++) slots.push(v);

  return (
    <section className="fb" aria-labelledby="fb-title">
      <div className="fb-head">
        <div>
          <p className="fb-eyebrow">
            <span>Festival books</span>
          </p>
          <h2 id="fb-title" className="fb-title">
            Books from the festival
          </h2>
        </div>
        <div className="fb-headside">
          <p className="fb-lede">
            New writing from Africa and its diaspora, read, argued over and signed at Aké. Pull a book from the shelf
            to look closer.
          </p>
          <div className="fb-tabs" role="group" aria-label="Filter books">
            {FILTERS.map(({ k, label }) => {
              const count = k === "all" ? books.length : books.filter((b) => b.f === k).length;
              return (
                <button key={k} type="button" aria-pressed={nav.f === k} onClick={() => pick(k)}>
                  {nav.f === k && <motion.i layoutId="fbtab" className="fb-tabpill" transition={quick} />}
                  <span>{label}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="fb-body">
        {/* the display case */}
        <div
          ref={caseRef}
          className="fb-case"
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
        >
          <div className="fb-light" aria-hidden="true" />
          <motion.div
            className="fb-stage"
            style={{ height: Math.round(D.h * 1.42 + D.lift * 2) }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Festival books shelf"
            tabIndex={0}
            onKeyDown={(e) => {
              if (busy) return;
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "Enter" && e.target === e.currentTarget) openBook();
            }}
            onPanEnd={(_, info) => {
              if (busy || Math.abs(info.offset.x) < 40) return;
              go(info.offset.x < 0 ? 1 : -1);
            }}
          >
            <div className="fb-plinth" style={{ top: Math.round(D.h * 1.1 + D.lift * 2) }} aria-hidden="true" />
            <div className="fb-row" style={{ top: Math.round(D.h * 0.1 + D.lift * 2) }}>
              <AnimatePresence custom={nav} initial={false}>
                {slots.map((v) => (
                  <Slot
                    key={`${nav.f}:${v}`}
                    v={v}
                    nav={nav}
                    f={nav.f}
                    book={list[mod(v, n)]}
                    D={D}
                    lo={lo}
                    hi={hi}
                    flip={flip}
                    coverRef={v === nav.a ? coverRef : undefined}
                    onPick={() => (v === nav.a ? openBook() : !busy && go(v - nav.a))}
                  />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* the open book's details */}
        <div className="fb-side">
          <div className="fb-index" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b
                key={turnKey}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.6, ease }}
              >
                {pad(mod(nav.a, n) + 1)}
              </motion.b>
            </AnimatePresence>
            <span>/ {pad(n)}</span>
          </div>
          <div className="fb-info" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={turnKey}
                initial="in"
                animate="on"
                exit="out"
                variants={{ on: { transition: { staggerChildren: 0.06 } } }}
              >
                {[
                  <p key="m" className="fb-meta">
                    {cur.kind} <i /> {edition(cur)}
                  </p>,
                  <h3 key="t">{cur.t}</h3>,
                  <p key="a" className="fb-by">
                    {cur.a}
                  </p>,
                ].map((el) => (
                  <motion.div
                    key={el.key}
                    variants={{
                      in: { opacity: 0, y: 16, filter: "blur(6px)" },
                      on: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease } },
                      out: { opacity: 0, y: -10, filter: "blur(6px)", transition: { duration: 0.22 } },
                    }}
                  >
                    {el}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          <button type="button" className="fb-open fx" onClick={openBook}>
            Open the book <Arrow dir={1} />
          </button>
          <div className="fb-controls">
            <button type="button" className="fb-arrow fx" aria-label="Previous book" onClick={() => !busy && go(-1)}>
              <Arrow dir={-1} />
            </button>
            <button
              type="button"
              className="fb-play"
              aria-label={stopped ? "Play the shelf" : "Pause the shelf"}
              aria-pressed={stopped}
              onClick={() => setStopped((s) => !s)}
            >
              <span className="fb-progress">
                <motion.i style={{ scaleX: prog }} />
              </span>
              {stopped ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button type="button" className="fb-arrow fx" aria-label="Next book" onClick={() => !busy && go(1)}>
              <Arrow dir={1} />
            </button>
          </div>
        </div>
      </div>

      <BookSheet
        book={open ? cur : null}
        rect={open}
        onClose={() => setOpen(null)}
        onClosed={() => setFlip(false)}
        onStep={(d) => go(d)}
      />
    </section>
  );
}

/* ---------- one place on the shelf ---------- */
function Slot({
  v,
  nav,
  f,
  book,
  D,
  lo,
  hi,
  flip,
  coverRef,
  onPick,
}: {
  v: number;
  nav: Nav;
  f: Filter;
  book: Book;
  D: Dims;
  lo: number;
  hi: number;
  flip: boolean;
  coverRef?: React.Ref<HTMLDivElement>;
  onPick: () => void;
}) {
  const d = v - nav.a;
  const on = d === 0;
  const shown = d >= lo && d <= hi;
  const [hover, setHover] = useState(false);

  // leaving: slide on to where it now belongs (fading past the ends), or sink away on a new filter
  const variants = {
    gone: (c: Nav) =>
      c.f !== f
        ? { opacity: 0, y: 40, transition: { duration: 0.3, ease } }
        : { x: xFor(v - c.a, D), opacity: 0, transition: { ...slide, opacity: { duration: 0.5 } } },
  };
  const was = v - nav.from;
  const initial = nav.fresh
    ? { x: xFor(d, D), y: 60, opacity: 0 }
    : { x: xFor(was, D), y: 0, opacity: was >= lo && was <= hi ? 1 : 0 };

  const rotateY = on ? (flip ? -180 : 0) : 90;
  const size = book.t.length > 30 ? 0.032 : book.t.length > 22 ? 0.038 : book.t.length > 14 ? 0.045 : 0.056;

  return (
    <motion.div
      className="fb-slot"
      style={{ width: D.cw, height: D.h, marginLeft: -D.cw / 2, zIndex: 100 - Math.abs(d) }}
      custom={nav}
      variants={variants}
      initial={initial}
      animate={{
        x: xFor(d, D),
        y: !on && hover ? -D.lift : 0,
        opacity: shown ? 1 : 0,
        transition: nav.fresh
          ? { ...slide, delay: Math.abs(d) * 0.05, opacity: { duration: 0.45, delay: Math.abs(d) * 0.05 } }
          : { x: slide, y: quick, opacity: { duration: 0.5 } },
      }}
      exit="gone"
    >
      <motion.div
        className={`fb-floor${on ? " on" : ""}`}
        aria-hidden="true"
        initial={false}
        animate={{ width: on ? D.cw * 0.96 : D.sw * 1.15, opacity: !on && hover ? 0.4 : 1 }}
        transition={slide}
      />
      {shown && (
        <button
          type="button"
          className="fb-hit"
          style={{ width: on ? D.cw : D.sw + D.gap, left: on ? 0 : (D.cw - D.sw - D.gap) / 2 }}
          aria-label={on ? `Open ${book.t} by ${book.a}` : `${book.t} by ${book.a}`}
          tabIndex={on ? 0 : -1}
          onClick={onPick}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
        />
      )}
      <motion.div
        className="fb-box"
        initial={false}
        animate={{ rotateY, z: on ? 24 : 0 }}
        transition={flip && on ? { duration: FLIP_MS / 1000, ease: [0.65, 0, 0.35, 1] } : slide}
        style={{ ["--d" as string]: `${D.sw}px`, ["--w" as string]: `${D.cw}px`, ["--h" as string]: `${D.h}px` }}
      >
        {/* cover, and its reflection in the plinth */}
        <div className="fb-face fb-front" ref={coverRef}>
          <Image src={bookCover(book)} alt="" fill sizes={`${D.cw}px`} quality={92} draggable={false} />
          <span className="fb-hinge" />
          {on && !flip && (
            <motion.span
              className="fb-sweep"
              initial={{ x: "-130%" }}
              animate={{ x: "130%" }}
              transition={{ duration: 1.6, delay: 0.55, ease: [0.45, 0, 0.2, 1] }}
            />
          )}
          <motion.span className="fb-shade" initial={false} animate={{ opacity: on ? 0 : 0.7 }} transition={slide} />
        </div>
        <div className="fb-face fb-front fb-ref" style={{ backgroundImage: `url(${bookSpine(book)})` }} />
        {/* back: plain paper, seen as the cover flips */}
        <div className="fb-face fb-back">
          <span>Aké Arts &amp; Book Festival</span>
        </div>
        {/* spine, and its reflection */}
        <div className="fb-face fb-spine" style={{ background: book.bg, color: book.ink }}>
          <span className="fb-art" style={{ backgroundImage: `url(${bookSpine(book)})` }} />
          <span className="fb-st" style={{ fontSize: Math.max(8, Math.round(D.h * size)) }}>
            {book.t}
          </span>
          <span className="fb-mark">AKÉ</span>
          <motion.span className="fb-shade" initial={false} animate={{ opacity: on ? 0.6 : 0 }} transition={slide} />
        </div>
        <div className="fb-face fb-spine fb-ref" style={{ background: book.bg }} />
        {/* page block */}
        <div className="fb-face fb-pages" />
        <div className="fb-face fb-top" />
      </motion.div>
    </motion.div>
  );
}

/* ---------- the book's page: a sheet grown out of the cover ---------- */
function BookSheet({
  book,
  rect,
  onClose,
  onClosed,
  onStep,
}: {
  book: Book | null;
  rect: DOMRect | null;
  onClose: () => void;
  onClosed: () => void;
  onStep: (d: number) => void;
}) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const [from, setFrom] = useState<DOMRect | null>(null);
  // keep the last rect so the sheet folds back into it
  if (rect && rect !== from) setFrom(rect);

  // while a book is open the page does not scroll (only the sheet may, on short phones)
  const isOpen = book !== null;
  useScrollLock(isOpen, ".fb-sheet");

  useEffect(() => {
    if (!isOpen) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [isOpen, onClose, onStep]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence onExitComplete={onClosed}>
      {book && from && <Sheet key="sheet" book={book} from={from} onClose={onClose} onStep={onStep} />}
    </AnimatePresence>,
    document.body,
  );
}

function Sheet({ book, from, onClose, onStep }: { book: Book; from: DOMRect; onClose: () => void; onStep: (d: number) => void }) {
  const vw = typeof window === "undefined" ? 0 : window.innerWidth;
  const vh = typeof window === "undefined" ? 0 : window.innerHeight;
  const shut = `inset(${from.top}px ${vw - from.right}px ${vh - from.bottom}px ${from.left}px round 6px)`;
  const full = "inset(0px 0px 0px 0px round 0px)";

  return (
    <motion.div
      className="fb-sheet"
      role="dialog"
      aria-modal="true"
      aria-label={`${book.t} by ${book.a}`}
      initial={{ clipPath: shut }}
      animate={{ clipPath: full, transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
      exit={{ clipPath: shut, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.12 } }}
      style={{ ["--bk" as string]: book.bg }}
    >
      <div className="fb-sheet-wash" aria-hidden="true" />
      <motion.button
        type="button"
        className="fb-close fx"
        onClick={onClose}
        autoFocus
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.4, ease } }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
      >
        Close
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </motion.button>

      <AnimatePresence mode="wait" initial={true}>
        <motion.div
          key={book.id}
          className="fb-sheet-grid"
          initial="in"
          animate="on"
          exit="out"
          variants={{
            in: {},
            on: { transition: { staggerChildren: 0.07, delayChildren: 0.42 } },
            out: { transition: { staggerChildren: 0.03 } },
          }}
        >
          <div className="fb-sheet-copy">
            {[
              <p key="e" className="fb-sheet-eyebrow">
                {book.kind} · {edition(book)}
              </p>,
              <h2 key="t" className="fb-sheet-title">
                {book.t}
              </h2>,
              <p key="a" className="fb-sheet-by">
                {book.a}
              </p>,
              <p key="p" className="fb-sheet-text">
                The publisher’s description and the session this book featured in will sit here. Each book on the
                shelf will link to where it is on sale, including the festival bookshop.
              </p>,
              <div key="b" className="fb-sheet-btns">
                <button type="button" className="fb-pill fx" onClick={() => onStep(-1)}>
                  <Arrow dir={-1} /> Previous
                </button>
                <button type="button" className="fb-pill solid fx" onClick={() => onStep(1)}>
                  Next book <Arrow dir={1} />
                </button>
              </div>,
            ].map((el) => (
              <motion.div
                key={el.key}
                variants={{
                  in: { opacity: 0, y: 26, filter: "blur(8px)" },
                  on: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
                  out: { opacity: 0, y: -12, filter: "blur(6px)", transition: { duration: 0.2 } },
                }}
              >
                {el}
              </motion.div>
            ))}
          </div>

          <motion.div
            className="fb-sheet-art"
            variants={{
              in: { opacity: 0, y: 40, clipPath: "inset(100% 0% 0% 0% round 8px)" },
              on: {
                opacity: 1,
                y: 0,
                clipPath: "inset(0% 0% 0% 0% round 8px)",
                transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
              },
              out: { opacity: 0, y: 20, transition: { duration: 0.22 } },
            }}
          >
            <div className="fb-sheet-cover">
              <Image
                src={bookCover(book)}
                alt={`Cover of ${book.t}`}
                fill
                sizes="(min-width: 900px) 420px, 62vw"
                quality={92}
                priority
              />
              <span className="fb-sweep still" />
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
