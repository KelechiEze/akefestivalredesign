"use client";

/*
  Media › Gallery › a year: one event type's events. Each event opens its
  photos in a viewer on the page (not YouTube): a large frame, the strip of
  every photo beneath, previous / next with the arrow keys, and the
  neighbouring events a click away. Until Aké sends an event's photos
  (eventPhotos in archive.ts) the viewer shows numbered placeholder frames.
*/
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { EVENT_PLACEHOLDERS, eventPhotos, type Recording } from "@/lib/site";
import { useScrollLock } from "@/lib/use-scroll-lock";

const ease = [0.22, 1, 0.36, 1] as const;
const noop = () => () => {};

export function EventGallery({ events, label, year }: { events: Recording[]; label: string; year: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul>
        {events.map((r, i) => (
          <li key={r.id}>
            <button type="button" className="my-ev" onClick={() => setOpen(i)}>
              <span>{r.title}</span>
              <span className="my-ev-k">
                {(eventPhotos[r.id]?.length ?? 0) || "Photos"}
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <circle cx="9" cy="10" r="1.8" />
                  <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Viewer events={events} at={open} setAt={setOpen} label={label} year={year} />
    </>
  );
}

function Viewer({ events, at, setAt, label, year }: { events: Recording[]; at: number | null; setAt: (i: number | null) => void; label: string; year: string }) {
  const [pic, setPic] = useState(0);
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const ev = at === null ? null : events[at];
  const photos = ev ? (eventPhotos[ev.id] ?? []) : [];
  const count = photos.length || EVENT_PLACEHOLDERS;
  useScrollLock(at !== null, ".ev-strip");

  useEffect(() => {
    if (at === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAt(null);
      if (e.key === "ArrowRight") setPic((p) => (p + 1) % count);
      if (e.key === "ArrowLeft") setPic((p) => (p - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [at, count, setAt]);

  const go = (i: number) => {
    setPic(0);
    setAt(i);
  };
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {ev && at !== null && (
        <motion.div className="ev" role="dialog" aria-modal="true" aria-label={`${ev.title}: photos`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="ev-veil" onClick={() => setAt(null)} />
          <motion.div className="ev-box" initial={{ y: 30, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.45, ease }}>
            <header className="ev-head">
              <div>
                <small>
                  Aké Lagos {year} · {label}
                </small>
                <h2>{ev.title}</h2>
              </div>
              <span className="ev-count">
                {pic + 1} / {count}
              </span>
              <button type="button" className="ev-x" onClick={() => setAt(null)} aria-label="Close the photos" autoFocus>
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                  <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            <div className="ev-stage">
              <button type="button" className="ev-nav prev" onClick={() => setPic((pic - 1 + count) % count)} aria-label="Previous photo">
                ‹
              </button>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={`${ev.id}-${pic}`} className="ev-frame" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35, ease }}>
                  {photos[pic] ? (
                    <Image src={photos[pic]} alt={`${ev.title}, photo ${pic + 1}`} fill sizes="(max-width: 1400px) 92vw, 1280px" />
                  ) : (
                    <Placeholder n={pic + 1} title={ev.title} />
                  )}
                </motion.div>
              </AnimatePresence>
              <button type="button" className="ev-nav next" onClick={() => setPic((pic + 1) % count)} aria-label="Next photo">
                ›
              </button>
            </div>

            <ul className="ev-strip" aria-label="All photos">
              {Array.from({ length: count }, (_, i) => (
                <li key={i}>
                  <button type="button" className={i === pic ? "on" : undefined} onClick={() => setPic(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === pic}>
                    {photos[i] ? <Image src={photos[i]} alt="" fill sizes="96px" /> : <span className="ev-ph-mini">{i + 1}</span>}
                  </button>
                </li>
              ))}
            </ul>

            <footer className="ev-foot">
              {at > 0 ? (
                <button type="button" onClick={() => go(at - 1)}>
                  ‹ {events[at - 1].title}
                </button>
              ) : (
                <span />
              )}
              {at < events.length - 1 && (
                <button type="button" className="next" onClick={() => go(at + 1)}>
                  {events[at + 1].title} ›
                </button>
              )}
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** a frame waiting for its photo */
function Placeholder({ n, title }: { n: number; title: string }) {
  return (
    <div className="ev-ph">
      <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <circle cx="9" cy="10" r="1.8" />
        <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
      </svg>
      <b>Photo {n}</b>
      <small>{title} · photos coming soon</small>
    </div>
  );
}
