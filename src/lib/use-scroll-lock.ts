"use client";

import { useEffect } from "react";

/**
 * Hold the page still while an overlay is open: no scrolling by wheel, touch
 * or keys. `inside` names an element that may still scroll itself, but only
 * when its content is taller than the screen (a book page on a short phone).
 * The scrollbar's width is kept as padding, so nothing jumps sideways.
 */
export function useScrollLock(active: boolean, inside?: string) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const body = document.body;
    const gap = window.innerWidth - root.clientWidth;
    const prev = { html: root.style.overflow, body: body.style.overflow, pad: body.style.paddingRight };
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;

    const block = (e: Event) => {
      const box = inside ? document.querySelector<HTMLElement>(inside) : null;
      const within = box && e.target instanceof Node && box.contains(e.target);
      if (within && box.scrollHeight > box.clientHeight + 1) return;
      if (e.cancelable) e.preventDefault();
    };
    const keys = (e: KeyboardEvent) => {
      if (!["PageDown", "PageUp", "Home", "End", "ArrowDown", "ArrowUp", " "].includes(e.key)) return;
      // Space still presses a focused button
      if (e.key === " " && (e.target as HTMLElement | null)?.tagName === "BUTTON") return;
      e.preventDefault();
    };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", keys);
    return () => {
      root.style.overflow = prev.html;
      body.style.overflow = prev.body;
      body.style.paddingRight = prev.pad;
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", keys);
    };
  }, [active, inside]);
}
