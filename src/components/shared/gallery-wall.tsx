"use client";

/*
  Home: the gallery as an endless photo wall.

  The section is a window onto a field of festival photos, scattered in loose
  staggered columns at slightly different sizes, like prints pinned to a
  white wall. The field has no edges: it repeats in both directions, so it
  can drift and be dragged forever. It drifts slowly on its own; grab it and
  it follows the pointer, eases back a touch while held, and glides on with
  the throw's momentum when let go, settling back into its drift. On touch,
  sideways swipes move it and up-and-down swipes still scroll the page.

  In the middle, on a soft white light that fades the photos passing under
  it, sit the headline (with the hero's echo), a line of text and two buttons;
  the wall can be dragged through the words, only the buttons take a click. Over the wall a small round cursor reads
  "Drag", and "View" over a photo. Hovering a photo brings it forward with its
  caption; clicking or tapping it opens the full-screen viewer, which steps
  through all the 2026 photos. When the section first comes into view the
  photos bloom in from the middle outward.

  With reduced motion the wall does not drift or bloom, but can still be
  dragged.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { galleryPhotos, routes } from "@/lib/site";
import { useScrollLock } from "@/lib/use-scroll-lock";

const ease = [0.22, 1, 0.36, 1] as const;
const noop = () => () => {};
const subscribeMobile = (cb: () => void) => {
  const mq = window.matchMedia("(max-width: 760px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/* the field: C columns x R rows of cells, repeating in both directions */
const C = 8;
const R = 6;
type Dims = { W: number; H: number; tw: number; th: number };
const DESK: Dims = { W: 330, H: 290, tw: 280, th: 216 };
const MOB: Dims = { W: 196, H: 176, tw: 164, th: 126 };
// each column sits a little higher or lower; each cell has its own size and nudge
const SHIFT = [0, 0.42, 0.12, 0.62, 0.26, 0.52, 0.06, 0.72];
const SIZE = [1, 0.78, 0.9, 0.7, 0.96, 0.84, 0.74, 0.92, 0.82];
const NUDGE = [
  [0, 0],
  [0.08, 0.06],
  [-0.06, 0.1],
  [0.1, -0.04],
  [-0.08, -0.08],
  [0.04, 0.12],
];
// the drift, in px per millisecond
const DRIFT = { x: -0.026, y: -0.014 };

const wrap = (v: number, min: number, max: number) => {
  const span = max - min;
  return min + ((((v - min) % span) + span) % span);
};

export function GalleryWall() {
  const reduce = useReducedMotion();
  const mobile = useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia("(max-width: 760px)").matches,
    () => false,
  );
  const d = mobile ? MOB : DESK;

  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3, once: true });
  const visible = useInView(sectionRef);
  const [open, setOpen] = useState<number | null>(null);

  // the field's offset, and how fast it is moving
  const ox = useMotionValue(-d.W * 1.5);
  const oy = useMotionValue(-d.H * 1.2);
  const vel = useRef({ x: DRIFT.x, y: DRIFT.y });
  const drag = useRef<{ id: number; x: number; y: number; t: number; moved: number; tile: number | null } | null>(null);
  const [held, setHeld] = useState(false);
  const [over, setOver] = useState(false);
  const press = useSpring(1, { stiffness: 260, damping: 26 });
  const [label, setLabel] = useState<"Drag" | "View" | null>(null);

  useAnimationFrame((_, dt) => {
    if (drag.current || !visible) return;
    const step = Math.min(dt, 50);
    // it holds still under a photo, slows while the pointer is on the wall
    const f = reduce || label === "View" ? 0 : over ? 0.4 : 1;
    const target = { x: DRIFT.x * f, y: DRIFT.y * f };
    const k = Math.min(1, step / 700);
    vel.current.x += (target.x - vel.current.x) * k;
    vel.current.y += (target.y - vel.current.y) * k;
    if (Math.abs(vel.current.x) + Math.abs(vel.current.y) < 0.0005) return;
    ox.set(ox.get() + vel.current.x * step);
    oy.set(oy.get() + vel.current.y * step);
  });

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-photo]");
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, moved: 0, tile: el ? Number(el.dataset.photo) : null };
    vel.current = { x: 0, y: 0 };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    // on touch, the page keeps vertical swipes, so the wall only follows sideways
    const dy = e.pointerType === "touch" ? 0 : e.clientY - g.y;
    const dt = Math.max(1, e.timeStamp - g.t);
    g.moved += Math.abs(dx) + Math.abs(dy);
    if (g.moved > 6 && !held) {
      setHeld(true);
      press.set(0.95);
    }
    ox.set(ox.get() + dx);
    oy.set(oy.get() + dy);
    // smoothed velocity, for the throw
    vel.current = { x: vel.current.x * 0.6 + (dx / dt) * 0.4, y: vel.current.y * 0.6 + (dy / dt) * 0.4 };
    g.x = e.clientX;
    g.y = e.clientY;
    g.t = e.timeStamp;
  };
  const onUp = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = null;
    setHeld(false);
    press.set(1);
    const cap = 2.4;
    vel.current = {
      x: Math.max(-cap, Math.min(cap, vel.current.x)),
      y: Math.max(-cap, Math.min(cap, vel.current.y)),
    };
    // a press that barely moved is a click on the photo under it
    if (e.type === "pointerup" && g.moved <= 6 && g.tile !== null) setOpen(g.tile);
  };

  // the cursor: a small disc that follows the pointer over the wall
  const cx = useMotionValue(-200);
  const cy = useMotionValue(-200);
  const sx = useSpring(cx, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(cy, { stiffness: 500, damping: 40, mass: 0.5 });
  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
    const t = e.target as HTMLElement;
    const next = t.closest(".gw-actions") ? null : t.closest("[data-photo]") ? "View" : "Drag";
    if (next !== label) setLabel(next);
  };

  const cells: { c: number; r: number; pi: number }[] = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) cells.push({ c, r, pi: (r * C + c * 3) % galleryPhotos.length });

  return (
    <section
      ref={sectionRef}
      className={`gw${inView || reduce ? " in" : ""}${held ? " held" : ""}`}
      aria-labelledby="gw-title"
      onPointerMove={track}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)}
      onPointerLeave={() => {
        setOver(false);
        setLabel(null);
      }}
    >
      <div
        className="gw-wall"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <motion.div className="gw-field" style={{ scale: press }}>
          {cells.map(({ c, r, pi }, k) => (
            <Tile
              key={`${mobile ? "m" : "d"}-${k}`}
              c={c}
              r={r}
              k={k}
              pi={pi}
              d={d}
              ox={ox}
              oy={oy}
              onOpen={() => setOpen(pi)}
            />
          ))}
        </motion.div>
      </div>
      <div className="gw-fade" aria-hidden="true" />

      <div className="gw-center">
        <div className="gw-card">
          <p className="gz-eyebrow">
            <span>
              Aké <span className="pic-city lagos">Lagos</span> in pictures
            </span>
          </p>
          <h2 id="gw-title" className="wn-title gz-title" style={{ "--e1": "#f38a32", "--e2": "#ad1f1f" } as React.CSSProperties}>
            <span className="lv-echo" aria-hidden="true">
              Gallery
            </span>
            <span className="lv-echo e2" aria-hidden="true">
              Gallery
            </span>
            <span className="wn-crisp">Gallery</span>
          </h2>
          <p className="gw-text">
            {galleryPhotos.length} moments from four days in Lagos. Drag the wall to wander through them, and open any photo to see it full size.
          </p>
          <div className="gw-actions">
            <button type="button" className="gz-btn fx" onClick={() => setOpen(0)}>
              See the gallery
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1h4M1 1v4M13 1H9M13 1v4M1 13h4M1 13V9M13 13H9M13 13V9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <Link className="gw-link" href={routes.mediaGallery}>
              Full gallery
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <span className="gw-hint" aria-hidden="true">
            <i />
            Drag to explore
            <i />
          </span>
        </div>
      </div>

      <motion.div className={`gw-cursor${label ? " on" : ""}${held ? " held" : ""}`} style={{ x: sx, y: sy }} aria-hidden="true">
        <span>{held ? "Drag" : label ?? "Drag"}</span>
      </motion.div>

      <Viewer index={open} onClose={() => setOpen(null)} onStep={setOpen} />
    </section>
  );
}

/* ---------- one photo on the wall ---------- */
type TileProps = { c: number; r: number; k: number; pi: number; d: Dims; ox: MotionValue<number>; oy: MotionValue<number>; onOpen: () => void };
function Tile({ c, r, k, pi, d, ox, oy, onOpen }: TileProps) {
  const TW = C * d.W;
  const TH = R * d.H;
  const size = SIZE[(k * 5 + r) % SIZE.length];
  const [nx, ny] = NUDGE[(c + r * 2) % NUDGE.length];
  const w = Math.round(d.tw * size);
  const h = Math.round(d.th * size);
  // centred in its cell, nudged, and its column shifted
  const bx = c * d.W + (d.W - w) / 2 + nx * d.W;
  const by = r * d.H + (d.H - h) / 2 + ny * d.H + SHIFT[c] * d.H;
  const x = useTransform(ox, (v) => wrap(bx + v, -d.W, TW - d.W));
  const y = useTransform(oy, (v) => wrap(by + v, -d.H, TH - d.H));
  const ph = galleryPhotos[pi];
  // the bloom starts from the middle of the field
  const dist = Math.hypot(c - (C - 1) / 2, r - (R - 1) / 2);
  return (
    <motion.button
      type="button"
      className="gw-tile"
      data-photo={pi}
      style={{ x, y, width: w, height: h, "--delay": `${Math.round(dist * 90)}ms` } as React.ComponentProps<typeof motion.button>["style"]}
      // keyboard only: pointer presses are handled by the wall
      onClick={(e) => e.detail === 0 && onOpen()}
      aria-label={`Open photo: ${ph.cap}`}
    >
      <span className="gw-in">
        <span className="gw-img">
          <Image src={ph.src} alt="" fill sizes={`${w}px`} draggable={false} />
        </span>
        <span className="gw-cap">
          <b>{String(pi + 1).padStart(2, "0")}</b>
          {ph.cap}
        </span>
      </span>
    </motion.button>
  );
}

/* ---------- the full-screen viewer (also used by Media › Gallery) ---------- */
export function Viewer({ index, onClose, onStep }: { index: number | null; onClose: () => void; onStep: (i: number) => void }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const open = index !== null;
  const n = galleryPhotos.length;
  const [dir, setDir] = useState(1);
  const stripRef = useRef<HTMLDivElement>(null);
  useScrollLock(open, ".gz-strip");

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setDir(d);
      onStep((index + d + n) % n);
    },
    [index, n, onStep],
  );

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose, go]);

  // keep the current thumbnail in view
  useEffect(() => {
    if (index === null) return;
    const strip = stripRef.current;
    const t = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !t) return;
    strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.offsetWidth / 2, behavior: "smooth" });
  }, [index]);

  if (!mounted) return null;
  const ph = index !== null ? galleryPhotos[index] : null;
  return createPortal(
    <AnimatePresence>
      {ph && index !== null && (
        <motion.div
          key="gz-v"
          className="gz-v"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${index + 1} of ${n}: ${ph.cap}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          <div className="gz-v-top">
            <span className="gz-v-count">
              <b>{String(index + 1).padStart(2, "0")}</b> / {n}
            </span>
            <button type="button" className="gz-v-close" onClick={onClose} autoFocus aria-label="Close the gallery">
              <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="gz-v-main" onClick={onClose}>
            <button type="button" className="gz-v-nav prev" aria-label="Previous photo" onClick={(e) => (e.stopPropagation(), go(-1))}>
              <svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M13 7H2M6 3L2 7l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.figure
                key={ph.id}
                className="gz-v-fig"
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 80, scale: 0.96 }),
                  on: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.55, ease } },
                  exit: (d: number) => ({ opacity: 0, x: d * -80, scale: 0.96, transition: { duration: 0.35, ease } }),
                }}
                initial="enter"
                animate="on"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <span className="gz-v-img">
                  <Image src={ph.big ?? ph.src} alt={ph.cap} fill sizes="90vw" quality={92} draggable={false} />
                </span>
                <figcaption>{ph.cap}</figcaption>
              </motion.figure>
            </AnimatePresence>
            <button type="button" className="gz-v-nav next" aria-label="Next photo" onClick={(e) => (e.stopPropagation(), go(1))}>
              <svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div ref={stripRef} className="gz-strip">
            {galleryPhotos.map((t, i) => (
              <button
                key={t.id}
                type="button"
                className={i === index ? "on" : undefined}
                aria-label={`Photo ${i + 1}: ${t.cap}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  onStep(i);
                }}
              >
                <Image src={t.src} alt="" fill sizes="96px" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
