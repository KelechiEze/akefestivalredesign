"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./providers";
import { EASE } from "./motion-kit";

const BRAND = ["#B53A2F", "#F0782F", "#D68C37", "#505050"];

/* ------------------------------------------------------------------ */
/* Preloader: on white, the brand tiles assemble into the Aké diamond  */
/* while the counter runs; then the content fades and the white sheet  */
/* lifts upward to reveal the landing page.                            */
/* ------------------------------------------------------------------ */
export function Preloader() {
  const { setReady } = useApp();
  const [done, setDone] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = animate(0, 100, {
      duration: reduce ? 0.2 : 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;
      },
      onComplete: () => {
        setDone(true);
        // start the hero entrance as the sheet begins to lift
        setTimeout(() => setReady(true), reduce ? 0 : 380);
      },
    });
    return () => c.stop();
  }, [setReady]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          exit={{ pointerEvents: "none" }}
          transition={{ duration: 1.4 }}
        >
          {/* the white sheet that lifts away */}
          <motion.div
            className="absolute inset-0 bg-white will-change-transform"
            exit={{ y: "-100%", borderBottomLeftRadius: "50% 12vh", borderBottomRightRadius: "50% 12vh" }}
            transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="relative flex flex-col items-center gap-8"
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="relative h-24 w-24">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute h-1/2 w-1/2"
                  style={{
                    background: BRAND[i],
                    left: i % 2 ? "50%" : 0,
                    top: i > 1 ? "50%" : 0,
                  }}
                  initial={{ scale: 0, rotate: 180, borderRadius: "50%" }}
                  animate={{ scale: 1, rotate: 0, borderRadius: "0%" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}
                />
              ))}
              <motion.div
                className="absolute inset-0"
                initial={{ rotate: 0 }}
                animate={{ rotate: 45 }}
                transition={{ duration: 0.8, delay: 1, ease: EASE }}
                style={{ boxShadow: "0 0 0 3px #fff inset" }}
              />
            </div>
            <div className="font-mega overflow-hidden text-4xl tracking-[0.2em] text-[#B53A2F]">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              >
                AKÉ
              </motion.span>
            </div>
            <div className="flex w-56 flex-col items-center gap-3">
              <div className="font-display flex w-full items-baseline justify-between text-[#505050]">
                <span className="text-sm tracking-[0.35em]">LOADING THE FESTIVAL</span>
                <span ref={countRef} className="text-2xl text-[#F0782F]">
                  000
                </span>
              </div>
              <span className="block h-[2px] w-full bg-[#505050]/10">
                <span
                  ref={barRef}
                  className="block h-full origin-left"
                  style={{ transform: "scaleX(0)", background: "linear-gradient(90deg,#B53A2F,#F0782F,#D68C37)" }}
                />
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Custom cursor: dot + lagging ring, grows over interactive things.   */
/* ------------------------------------------------------------------ */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 180, damping: 20, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 180, damping: 20, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const hoverRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only capability check
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      const h = !!t.closest?.("a,button,input,[data-cursor]");
      if (h !== hoverRef.current) {
        hoverRef.current = h;
        setHover(h);
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-[#F0782F]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border-2 border-white mix-blend-difference"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: hover ? 64 : 34, height: hover ? 64 : 34, opacity: hover ? 1 : 0.7 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg,#B53A2F,#F0782F,#D68C37)",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Floating "festival dust" particles for the hero.                     */
/* ------------------------------------------------------------------ */
export function Particles({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cvs = ref.current!;
    const ctx = cvs.getContext("2d")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0,
      h = 0,
      raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cols = ["255,255,255", "240,120,47", "214,140,55"];
    type Pt = { x: number; y: number; r: number; vy: number; vx: number; a: number; c: string; t: number };
    let pts: Pt[] = [];
    const resize = () => {
      w = cvs.clientWidth;
      h = cvs.clientHeight;
      cvs.width = w * dpr;
      cvs.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 9000);
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.3,
        vy: -(Math.random() * 0.35 + 0.05),
        vx: (Math.random() - 0.5) * 0.15,
        a: Math.random(),
        c: cols[Math.random() < 0.78 ? 0 : Math.random() < 0.5 ? 1 : 2],
        t: Math.random() * Math.PI * 2,
      }));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cvs);
    // only animate while the canvas is on screen and the tab is visible
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !document.hidden) raf = requestAnimationFrame(loop);
    });
    io.observe(cvs);
    const onVis = () => {
      if (!document.hidden && visible && !raf) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVis);
    const loop = () => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.y += p.vy;
        p.x += p.vx;
        p.t += 0.03;
        if (p.y < -5) {
          p.y = h + 5;
          p.x = Math.random() * w;
        }
        const alpha = 0.25 + 0.55 * Math.abs(Math.sin(p.t)) * p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden />;
}
