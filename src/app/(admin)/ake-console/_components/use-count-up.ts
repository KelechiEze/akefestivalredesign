"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";

/** A number that counts from where it was to `target` (straight to it with reduced motion). */
export function useCountUpValue(target: number, duration = 1.1): number {
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (reduce) return;
    const c = animate(from.current, target, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    from.current = target;
    return () => c.stop();
  }, [target, duration, reduce]);
  return reduce ? target : v;
}
