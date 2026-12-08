"use client";

import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

/*
  Scrolling is fully native: the browser's compositor moves the page, so it
  can never stall on JavaScript. Scroll-linked effects are pure CSS
  scroll-driven animations (.px classes in globals.css) — no JS per frame.
*/

type Ctx = {
  ready: boolean;
  setReady: (v: boolean) => void;
  scrollTo: (target: string) => void;
  /** Freeze page scroll while an overlay is open. */
  lock: (v: boolean) => void;
};

const AppCtx = createContext<Ctx>({
  ready: true,
  setReady: () => {},
  scrollTo: () => {},
  lock: () => {},
});

export const useApp = () => useContext(AppCtx);

const NAV_OFFSET = 70;

/** True while the page is mid-scroll. Read it in hover handlers; never render from it. */
export const scrollState = { active: false };

export function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  // hold the page at the top until the preloader has lifted
  useEffect(() => {
    const root = document.documentElement;
    if (!ready) {
      window.scrollTo(0, 0);
      root.style.overflow = "hidden";
    } else {
      root.style.overflow = "";
    }
  }, [ready]);

  // Track "is scrolling" in a plain object (no DOM writes, so no style
  // recalculation). Hover handlers that swap images or change layout check it.
  useEffect(() => {
    let t = 0;
    const onScroll = () => {
      scrollState.active = true;
      clearTimeout(t);
      t = window.setTimeout(() => (scrollState.active = false), 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(t);
    };
  }, []);

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target) as HTMLElement | null;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - (target === "#top" ? 0 : NAV_OFFSET);
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const lock = useCallback((v: boolean) => {
    document.documentElement.style.overflow = v ? "hidden" : "";
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AppCtx.Provider value={{ ready, setReady, scrollTo, lock }}>{children}</AppCtx.Provider>
    </MotionConfig>
  );
}
