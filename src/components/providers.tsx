"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type Ctx = {
  ready: boolean;
  setReady: (v: boolean) => void;
  scrollTo: (target: string) => void;
  /** Pause smooth scrolling while an overlay is open. */
  lock: (v: boolean) => void;
};

const AppCtx = createContext<Ctx>({
  ready: true,
  setReady: () => {},
  scrollTo: () => {},
  lock: () => {},
});

export const useApp = () => useContext(AppCtx);

export function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: false });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (ready) lenis.start();
    else {
      lenis.stop();
      window.scrollTo(0, 0);
    }
  }, [ready]);

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target) as HTMLElement | null;
    if (!el) return;
    if (lenisRef.current)
      lenisRef.current.scrollTo(el, { offset: -70, duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const lock = useCallback((v: boolean) => {
    const lenis = lenisRef.current;
    document.documentElement.style.overflow = v ? "hidden" : "";
    if (lenis) {
      if (v) lenis.stop();
      else lenis.start();
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AppCtx.Provider value={{ ready, setReady, scrollTo, lock }}>
        {children}
      </AppCtx.Provider>
    </MotionConfig>
  );
}
