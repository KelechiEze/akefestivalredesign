"use client";

import { useEffect } from "react";

/**
 * Layers that lean with the mouse, at no cost while the pointer moves.
 *
 * Why not motion springs (the old way): a spring at stiffness 60 trailed the
 * cursor by about half a second, and every pointermove measured the hero
 * (getBoundingClientRect forces a layout) and re-ran the spring through React
 * motion values. Here:
 *   - the hero is measured once when the pointer enters (and again only after
 *     a scroll or resize), never on a move;
 *   - a move only stores the target; one requestAnimationFrame writes a 2D
 *     `translate()` straight onto each layer (no React render, no style
 *     recalculation of the subtree), catching up in ~3 frames;
 *   - the loop stops as soon as the layers settle, so an idle page does nothing.
 * Mouse only; reduced motion turns it off.
 *
 * `layers`: a selector inside `ref` and how many px it moves at the edges
 * (negative moves against the pointer).
 */
export function usePointerDrift(ref: React.RefObject<HTMLElement | null>, layers: { sel: string; x: number; y: number }[]) {
  // the layer list is fixed per component; a string key keeps the effect stable
  const key = JSON.stringify(layers);
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spec: { sel: string; x: number; y: number }[] = JSON.parse(key);
    let els: { el: HTMLElement; x: number; y: number }[] = [];
    let rect: DOMRect | null = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let frame = 0;

    const paint = () => {
      cx += (tx - cx) * 0.35;
      cy += (ty - cy) * 0.35;
      const done = Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002;
      if (done) {
        cx = tx;
        cy = ty;
      }
      for (const l of els) l.el.style.transform = `translate(${(l.x * cx).toFixed(2)}px, ${(l.y * cy).toFixed(2)}px)`;
      frame = done ? 0 : requestAnimationFrame(paint);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      els = spec.flatMap((s) => [...root.querySelectorAll<HTMLElement>(s.sel)].map((el) => ({ el, x: s.x, y: s.y })));
      rect = root.getBoundingClientRect();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!rect) enter(e);
      const r = rect!;
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    // the cached box goes stale when the page moves under it: measure again on the next move
    const stale = () => {
      rect = null;
    };

    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", stale, { passive: true });
    window.addEventListener("resize", stale);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", stale);
      window.removeEventListener("resize", stale);
    };
  }, [ref, key]);
}
