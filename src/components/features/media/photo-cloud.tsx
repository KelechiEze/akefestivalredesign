"use client";

/*
  Media › Gallery: festival photos orbiting the title (after the gallery-page
  reference video).

  The cards sit on a ring around the title, each at its own height, and the
  ring turns about the vertical axis: a card passing in front is large, sharp
  and over the title; at the back it is small, soft and behind it. The ring
  drifts slowly, then every few seconds it spins up for about three seconds
  and eases back down to the drift. A card swaps its photo while it is at the
  back, so all the photos come round in turn. The pointer leans the ring.
  Click a photo and it lifts out to fill the view; click again (or Esc) and
  it settles back.

  One animation frame writes each card's transform, opacity and depth
  directly (no React renders); blur only changes when a card crosses a depth
  band. The ring rests while off screen, and stands still for reduced motion.
*/
import Image from "next/image";
import { AnimatePresence, motion, useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const PHOTOS = [
  "DSC04090", "DSC04137", "DSC04145", "DSC04149", "DSC04184", "DSC04191", "DSC04384", "DSC05161", "DSC_2830", "DSC_2969",
  "DSC_3162", "DSC_3197", "DSC_3198", "DSC_3206", "DSC_3212", "DSC_3228", "DSC_3230", "IMG_8109", "IMG_8157", "IMG_8164-2",
  "IMG_8290", "IMG_8507", "IMG_9125", "IMG_9128", "IMG_9143", "IMG_9144", "IMG_9164", "IMG_9195", "IMG_9196",
].map((n) => `/images/gallery/${n}.jpg`);

const N = 18;
/** the ring's speed in radians per second: a slow drift, and the peak of a spin */
const DRIFT = 0.1;
const SPIN = 2.1;
/** a spin every CYCLE seconds, lasting BURST seconds; the first comes soon after load */
const CYCLE = 7.5;
const BURST = 3.2;
const FIRST = 1.4;
type Card = { a: number; v: number; img: number; tall: boolean; band: number; back: boolean };

/** repeatable "random" in [0, 1) for a seed, the same on server and client */
const rnd = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
/** speed at time t: the drift, plus a smooth spin that swells and fades over BURST seconds */
function speed(t: number) {
  const u = (t - FIRST) % CYCLE;
  if (t < FIRST || u > BURST) return DRIFT;
  const e = Math.sin((Math.PI * u) / BURST);
  return DRIFT + (SPIN - DRIFT) * e * e;
}

export function PhotoCloud({ title, sub }: { title: [React.ReactNode, React.ReactNode]; sub: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const ptr = useRef({ x: 0, y: 0 });
  const reduce = useReducedMotion();
  const inView = useInView(stage, { margin: "120px" });
  const [open, setOpen] = useState<{ src: string; from: DOMRect } | null>(null);
  const [mounted, setMounted] = useState(false);
  const cards = useRef<Card[]>(
    Array.from({ length: N }, (_, i) => ({
      // even spacing round the ring with a little jitter, and a spread of heights
      a: (i / N) * Math.PI * 2 + (rnd(i) - 0.5) * 0.25,
      v: ((i * 7) % N) / (N - 1) - 0.5 + (rnd(i + 3) - 0.5) * 0.12,
      img: i % PHOTOS.length,
      tall: i % 3 === 1,
      band: -1,
      back: false,
    })),
  );
  const [imgs, setImgs] = useState(() => Array.from({ length: N }, (_, i) => i % PHOTOS.length));
  const next = useRef(N);
  const turn = useRef(0);
  const clock = useRef(0);
  const lean = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(t);
  }, []);

  useAnimationFrame((_, delta) => {
    const box = stage.current;
    if (!box || !inView || open) return;
    const W = box.clientWidth;
    const H = box.clientHeight;
    const dt = reduce ? 0 : Math.min(delta, 50) / 1000;
    clock.current += dt;
    turn.current += speed(clock.current) * dt;
    // the lean follows the pointer softly
    lean.current.x += (ptr.current.x - lean.current.x) * Math.min(1, dt * 3);
    lean.current.y += (ptr.current.y - lean.current.y) * Math.min(1, dt * 3);
    const RX = Math.min(W * 0.4, 620);
    const RY = H * 0.36;
    let swapped = false;
    cards.current.forEach((c, i) => {
      const ang = c.a + turn.current + lean.current.x * 0.35;
      const z = Math.cos(ang); // 1 in front, -1 at the back
      const depth = (z + 1) / 2; // 0 back .. 1 front
      // swap the photo once per lap, while the card is hidden at the back
      const atBack = z < -0.92;
      if (atBack && !c.back) {
        // the next photo that is not already on another card
        const shown = new Set(cards.current.map((x) => x.img));
        let n = next.current % PHOTOS.length;
        for (let k = 0; k < PHOTOS.length && shown.has(n); k++) n = (n + 1) % PHOTOS.length;
        c.img = n;
        next.current = n + 1;
        swapped = true;
      }
      c.back = atBack;
      const el = els.current[i];
      if (!el) return;
      const x = Math.sin(ang) * RX;
      const y = c.v * RY * 2 * (0.82 + depth * 0.18) + lean.current.y * 30 * (z * 0.5);
      const sc = 0.5 + 0.62 * depth;
      el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${sc.toFixed(3)})`;
      el.style.opacity = (0.4 + 0.6 * Math.min(1, depth * 1.6)).toFixed(3);
      el.style.zIndex = String(z > 0 ? 20 + Math.round(depth * 10) : Math.round(depth * 10));
      // blur only changes between bands: soft at the back, sharp in front
      const band = z < -0.35 ? 2 : z < 0.05 ? 1 : 0;
      if (band !== c.band) {
        c.band = band;
        el.style.filter = band === 2 ? "blur(3px)" : band === 1 ? "blur(1.2px)" : "none";
      }
    });
    if (swapped) setImgs(cards.current.map((c) => c.img));
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      ref={stage}
      className="pc"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ptr.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
      }}
      onPointerLeave={() => (ptr.current = { x: 0, y: 0 })}
    >
      <div className="pc-title">
        <h2>
          <span>{title[0]}</span>
          <span>{title[1]}</span>
        </h2>
        <p>{sub}</p>
      </div>
      {imgs.map((img, i) => (
        <button
          key={i}
          ref={(el) => {
            els.current[i] = el;
          }}
          type="button"
          className={`pc-card${i % 3 === 1 ? " tall" : ""}`}
          aria-label="Open this photo"
          onClick={(e) => setOpen({ src: PHOTOS[img], from: e.currentTarget.getBoundingClientRect() })}
        >
          <Image src={PHOTOS[img]} alt="" fill sizes="260px" />
        </button>
      ))}

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div className="pc-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { delay: 0.15 } }} onClick={() => setOpen(null)}>
                <Zoom src={open.src} from={open.from} />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}

/** the photo grows from where it was in the cloud to the middle of the screen */
function Zoom({ src, from }: { src: string; from: DOMRect }) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(vw * 0.82, 1100);
  const h = Math.min(vh * 0.78, w * 0.66);
  const to = { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };
  const at = { left: from.left, top: from.top, width: from.width, height: from.height };
  return (
    <motion.div
      className="pc-zoom"
      initial={{ ...at, borderRadius: 8 }}
      animate={{ ...to, borderRadius: 10, transition: { type: "spring", stiffness: 170, damping: 24 } }}
      exit={{ ...at, opacity: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }}
    >
      <Image src={src} alt="A photo from Aké Festival" fill sizes="90vw" quality={92} />
    </motion.div>
  );
}
