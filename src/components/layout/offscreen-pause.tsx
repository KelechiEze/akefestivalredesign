"use client";

/*
  Pauses looping CSS animations in sections that are off screen.

  Hero photo drifts, marquees, pulses and floating covers loop forever. Left
  running out of view they keep their layers busy on every scroll frame, which
  costs smoothness on slower machines. When a section or the footer leaves
  the viewport, its CSS animations are paused through the Web Animations API,
  and resumed when it comes back.

  Nothing in the markup changes (no attributes or classes), so React's
  hydration never sees a difference. Scroll-linked effects are Web Animations,
  not CSS animations, so they are left alone.
*/

import { useEffect } from "react";

const TARGETS = "main section, footer";

function setRunning(el: Element, run: boolean) {
  for (const a of el.getAnimations({ subtree: true })) {
    if (!(a instanceof CSSAnimation)) continue;
    if (run && a.playState === "paused") a.play();
    else if (!run && a.playState === "running") a.pause();
  }
}

export function OffscreenPause({ path }: { path: string }) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) setRunning(e.target, e.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(TARGETS).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    // sections that mount later (tabs, panels) are picked up on the next frame
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, [path]);
  return null;
}
