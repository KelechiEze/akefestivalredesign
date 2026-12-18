"use client";

/*
  Home: festival books as two rows of covers drifting past in opposite
  directions (it replaces the 3D shelf, kept commented out in app/page.tsx).

  Hover a row and it stops. The wheel always scrolls the page, so a row never
  traps it: to move a row by hand, press on any cover and drag it sideways
  (or swipe on a phone); let go and it glides on and slows to rest. A cover
  lifts under the pointer; click it and it grows into a card with the book's
  details and the book chat where it was discussed. Esc, the close button or
  a click outside folds the card back into its cover; the arrows step to the
  next book.

  Each row's position is one motion value moved in an animation frame, so
  nothing re-renders as the rows drift, and they rest while off screen.
*/
import Image from "next/image";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { festivalBooks, type FestivalBook } from "@/lib/site";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { Arrow, SectionHead } from "@/components/shared/page-kit";

const SPEED = 38; // px per second
const half = Math.ceil(festivalBooks.length / 2);
const ROWS = [festivalBooks.slice(0, half), festivalBooks.slice(half)];
const noop = () => () => {};
const spring = { type: "spring", stiffness: 260, damping: 30 } as const;

type Open = { book: FestivalBook; key: string };

export function BookCovers() {
  const [open, setOpen] = useState<Open | null>(null);
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const all = festivalBooks;
  const step = (d: number) => {
    if (!open) return;
    const i = all.findIndex((b) => b.id === open.book.id);
    const book = all[(i + d + all.length) % all.length];
    setOpen({ book, key: `step-${book.id}` });
  };

  return (
    <section className="bc" aria-labelledby="bc-title">
      <div className="lg-wrap">
        <SectionHead
          id="bc-title"
          eyebrow="Festival books"
          title="Featured books from Aké festivals"
          side="New writing from Africa and its diaspora, read, argued over and signed at Aké. Drag a row to browse, and open any cover."
        />
      </div>
      <div className="bc-rows">
        {ROWS.map((list, r) => (
          <Row key={r} list={list} r={r} dir={r === 0 ? -1 : 1} paused={!!open} onOpen={setOpen} openKey={open?.key} />
        ))}
      </div>
      {mounted && createPortal(<Card open={open} onClose={() => setOpen(null)} onStep={step} />, document.body)}
    </section>
  );
}

/* ---------- one drifting row ---------- */
function Row({
  list,
  r,
  dir,
  paused,
  onOpen,
  openKey,
}: {
  list: FestivalBook[];
  r: number;
  dir: 1 | -1;
  paused: boolean;
  onOpen: (o: Open) => void;
  openKey?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const hover = useRef(false);
  /** a press on the row: where it began, and whether it has turned into a drag */
  const drag = useRef<{ id: number; x: number; start: number; moved: boolean; lastX: number; lastT: number; v: number } | null>(null);
  /** after a drag, the row glides on at this speed (px per second) and slows */
  const glide = useRef(0);
  const [grabbing, setGrabbing] = useState(false);
  const inView = useInView(ref, { margin: "100px" });
  const reduce = useReducedMotion();

  /** keep x inside one copy of the list, so the loop never shows an edge */
  const wrap = (v: number) => {
    const w = (track.current?.scrollWidth ?? 0) / 2;
    if (!w) return v;
    let n = v % w;
    if (n > 0) n -= w;
    return n;
  };

  useAnimationFrame((_, delta) => {
    if (paused || !inView || drag.current?.moved) return;
    const dt = Math.min(delta, 50) / 1000;
    if (Math.abs(glide.current) > 4) {
      // the throw: carry on and ease out
      x.set(wrap(x.get() + glide.current * dt));
      glide.current *= Math.pow(0.04, dt);
      return;
    }
    glide.current = 0;
    if (hover.current || reduce) return;
    x.set(wrap(x.get() + dir * SPEED * dt));
  });

  // start a row part-way, so the two rows never line up
  useEffect(() => {
    if (r === 1) x.set(wrap(-160));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const release = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (d.moved) glide.current = Math.max(-2400, Math.min(2400, d.v));
    setGrabbing(false);
    // let the click that follows a drag see `moved`, then forget the press
    window.setTimeout(() => (drag.current = null), 0);
  };

  const items = [...list, ...list];
  return (
    <div
      ref={ref}
      className={`bc-row${grabbing ? " grabbing" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        glide.current = 0;
        drag.current = { id: e.pointerId, x: e.clientX, start: x.get(), moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX - d.x;
        if (!d.moved) {
          if (Math.abs(dx) < 6) return;
          // it is a drag now: keep the pointer, even off the row
          d.moved = true;
          setGrabbing(true);
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        const dt = Math.max(1, e.timeStamp - d.lastT);
        d.v = d.v * 0.6 + ((e.clientX - d.lastX) / dt) * 1000 * 0.4;
        d.lastX = e.clientX;
        d.lastT = e.timeStamp;
        x.set(wrap(d.start + dx));
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onClickCapture={(e) => {
        // a drag that ends on a cover must not open it
        if (drag.current?.moved) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onDragStart={(e) => e.preventDefault()}
    >
      <motion.div ref={track} className="bc-track" style={{ x }}>
        {items.map((b, k) => {
          const key = `${r}-${k}-${b.id}`;
          return (
            <Cover
              key={key}
              b={b}
              layoutKey={key}
              hidden={openKey === key}
              copy={k >= list.length}
              onOpen={() => onOpen({ book: b, key })}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

function Cover({ b, layoutKey, hidden, copy, onOpen }: { b: FestivalBook; layoutKey: string; hidden: boolean; copy: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      className="bc-book"
      onClick={onOpen}
      aria-label={`${b.title} by ${b.author}`}
      tabIndex={copy ? -1 : 0}
      aria-hidden={copy || undefined}
    >
      <motion.span className="bc-cover" layoutId={layoutKey} style={{ opacity: hidden ? 0 : 1 }} transition={spring}>
        <Image src={b.cover} alt="" fill sizes="190px" draggable={false} />
      </motion.span>
      <span className="bc-cap">
        <b>{b.title}</b>
        <small>{b.author}</small>
      </span>
    </button>
  );
}

/* ---------- the open book ---------- */
function Card({ open, onClose, onStep }: { open: Open | null; onClose: () => void; onStep: (d: number) => void }) {
  useScrollLock(!!open, ".bc-card");
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onStep]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="bc-modal" role="dialog" aria-modal="true" aria-label={open.book.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="bc-veil" onClick={onClose} />
          <div className="bc-card">
            <motion.div className="bc-card-cover" layoutId={open.key} transition={spring}>
              <Image src={open.book.cover} alt={`${open.book.title} cover`} fill sizes="(max-width: 760px) 60vw, 320px" />
            </motion.div>
            <AnimatePresence mode="wait">
              <motion.div
                key={open.book.id}
                className="bc-card-text"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0, transition: { delay: 0.15, duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
              >
                <p className="bc-card-k">Aké {open.book.year} · Festival book</p>
                <h3>{open.book.title}</h3>
                <p className="bc-card-by">by {open.book.author}</p>
                <p className="bc-card-about">{open.book.about}</p>
                <div className="bc-card-session">
                  <small>Discussed at</small>
                  <b>{open.book.session}</b>
                  {open.book.host && <span>Hosted by {open.book.host}</span>}
                </div>
                <a className="lg-btn dark fx" href={`https://www.youtube.com/watch?v=${open.book.yt}`} target="_blank" rel="noopener noreferrer">
                  Watch the book chat <Arrow out />
                </a>
              </motion.div>
            </AnimatePresence>
            <div className="bc-card-nav">
              <button type="button" className="bc-nb" onClick={() => onStep(-1)} aria-label="Previous book">
                <Arrow back />
              </button>
              <button type="button" className="bc-nb" onClick={() => onStep(1)} aria-label="Next book">
                <Arrow />
              </button>
            </div>
            <button type="button" className="bc-close" onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

