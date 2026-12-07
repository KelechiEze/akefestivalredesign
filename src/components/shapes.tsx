"use client";

import {
  motion,
  motionValue,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useMemo, useRef } from "react";

/*
  The geometric "Adire-meets-Bauhaus" clusters from the design, drawn on a grid.
  Every polygon assembles itself (spin + scale) on entry, the cluster drifts with
  the pointer (depth parallax) and with scroll, and a few tiles keep breathing.
*/

type Kind =
  | "sq"
  | "tl"
  | "tr"
  | "bl"
  | "br"
  | "lt"
  | "rt"
  | "up"
  | "dn"
  | "dia";
export type Cell = [col: number, row: number, kind: Kind, color: string];
export type BigDiamond = {
  c: number;
  r: number;
  size: number;
  color: string;
  inner?: string;
};

const S = 60;

function points(c: number, r: number, k: Kind) {
  const x = c * S,
    y = r * S,
    h = S / 2;
  const p: Record<Kind, number[][]> = {
    sq: [[x, y], [x + S, y], [x + S, y + S], [x, y + S]],
    tl: [[x, y], [x + S, y], [x, y + S]],
    tr: [[x, y], [x + S, y], [x + S, y + S]],
    bl: [[x, y], [x, y + S], [x + S, y + S]],
    br: [[x + S, y], [x + S, y + S], [x, y + S]],
    lt: [[x + S, y], [x + S, y + S], [x, y + h]],
    rt: [[x, y], [x + S, y + h], [x, y + S]],
    up: [[x, y + S], [x + h, y], [x + S, y + S]],
    dn: [[x, y], [x + S, y], [x + h, y + S]],
    dia: [[x + h, y], [x + S, y + h], [x + h, y + S], [x, y + h]],
  };
  return p[k].map((q) => q.join(",")).join(" ");
}

// ---------- global pointer (normalised -1..1), shared by every cluster ----------
const gx = motionValue(0);
const gy = motionValue(0);
let bound = false;
function usePointer() {
  useEffect(() => {
    if (bound) return;
    bound = true;
    const on = (e: PointerEvent) => {
      gx.set((e.clientX / window.innerWidth) * 2 - 1);
      gy.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", on, { passive: true });
  }, []);
  return {
    x: useSpring(gx, { stiffness: 50, damping: 18 }),
    y: useSpring(gy, { stiffness: 50, damping: 18 }),
  };
}

export function Cluster({
  cells,
  diamonds = [],
  cols,
  rows,
  className,
  style,
  mirror = false,
  depth = 18,
  scrollDepth = 80,
  delay = 0,
  play = true,
}: {
  cells: Cell[];
  diamonds?: BigDiamond[];
  cols: number;
  rows: number;
  className?: string;
  style?: React.CSSProperties;
  mirror?: boolean;
  depth?: number;
  scrollDepth?: number;
  delay?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref, { margin: "100px" });
  const p = usePointer();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const sy = useTransform(scrollYProgress, [0, 1], [scrollDepth, -scrollDepth]);
  const tx = useTransform(p.x, (v) => v * depth * (mirror ? -1 : 1));
  const ty = useTransform(() => p.y.get() * depth + sy.get());

  // deterministic "random" spin per tile so SSR and client agree
  const spins = useMemo(
    () => cells.map((_, i) => ((i * 137) % 360) - 180),
    [cells],
  );

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute ${className ?? ""}`}
      style={{ x: tx, y: ty, ...style }}
    >
      <svg
        viewBox={`0 0 ${cols * S} ${rows * S}`}
        className="h-full w-full overflow-visible"
        style={{ transform: mirror ? "scaleX(-1)" : undefined }}
      >
        {cells.map(([c, r, k, color], i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0, rotate: spins[i] }}
            animate={play ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 14,
              delay: delay + i * 0.04,
            }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <motion.polygon
              points={points(c, r, k)}
              fill={color}
              animate={
                !live || !play
                  ? { opacity: 1, scale: 1 }
                  : i % 4 === 0
                    ? { opacity: [1, 0.55, 1] }
                    : i % 7 === 0
                      ? { scale: [1, 0.86, 1] }
                      : undefined
              }
              transition={
                live && play
                  ? {
                      duration: 3 + (i % 5),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: delay + 1.5 + (i % 6) * 0.4,
                    }
                  : { duration: 0.4 }
              }
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          </motion.g>
        ))}
        {diamonds.map((d, i) => {
          const cx = d.c * S,
            cy = d.r * S,
            R = (d.size * S) / 2;
          return (
            <motion.g
              key={`d${i}`}
              initial={{ opacity: 0, scale: 0.2, rotate: -135 }}
              animate={play ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 12,
                delay: delay + cells.length * 0.04 + i * 0.15,
              }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <motion.g
                animate={live ? { rotate: [0, 90, 90, 180] } : undefined}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: [0.7, 0, 0.3, 1],
                  times: [0, 0.2, 0.5, 0.7],
                  delay: delay + 3,
                }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              >
                <polygon
                  points={`${cx},${cy - R} ${cx + R},${cy} ${cx},${cy + R} ${cx - R},${cy}`}
                  fill={d.color}
                />
                {d.inner && (
                  <polygon
                    points={`${cx},${cy - R * 0.42} ${cx + R * 0.42},${cy} ${cx},${cy + R * 0.42} ${cx - R * 0.42},${cy}`}
                    fill={d.inner}
                  />
                )}
              </motion.g>
            </motion.g>
          );
        })}
      </svg>
    </motion.div>
  );
}

// ---------- compositions (palette is ONLY the five brand colours + mixes) ----------
const R = "#B53A2F",
  O = "#F0782F",
  Y = "#D68C37",
  I = "#505050",
  W = "#FFFFFF",
  C = "#FDE9DC", // cream = orange tint
  D = "#7F2921"; // deep red = red shade

export const HERO_LEFT: { cells: Cell[]; diamonds: BigDiamond[] } = {
  cells: [
    [0, 0, "br", D],
    [0, 1, "sq", R],
    [1, 1, "bl", O],
    [1, 1, "tr", D],
    [0, 2, "tr", I],
    [0, 2, "bl", Y],
    [1, 2, "sq", R],
    [2, 2, "bl", R],
    [0, 3, "sq", C],
    [1, 3, "tl", D],
    [1, 3, "br", W],
    [2, 3, "tl", I],
    [2, 3, "br", O],
    [0, 4, "tl", R],
    [0, 4, "br", C],
    [1, 4, "sq", Y],
    [2, 4, "bl", O],
    [3, 4, "tl", R],
    [1, 5, "tr", R],
    [1, 5, "bl", D],
    [2, 5, "tl", Y],
  ],
  diamonds: [{ c: 2.6, r: 6.4, size: 2.6, color: R, inner: C }],
};

export const HERO_RIGHT: { cells: Cell[]; diamonds: BigDiamond[] } = {
  cells: [
    [1, 0, "br", O],
    [0, 1, "br", R],
    [1, 1, "sq", D],
    [2, 1, "bl", Y],
    [0, 2, "sq", O],
    [1, 2, "tl", Y],
    [1, 2, "br", R],
    [2, 2, "sq", I],
    [0, 3, "tr", R],
    [1, 3, "sq", O],
    [2, 3, "tl", R],
    [2, 3, "br", Y],
    [0, 4, "br", D],
    [1, 4, "tl", W],
    [1, 4, "br", O],
    [2, 4, "sq", R],
    [1, 5, "tr", I],
    [2, 5, "sq", Y],
    [2, 6, "tl", O],
    [1, 6, "dia", R],
    [0, 5, "br", O],
    [2, 7, "tr", I],
    [1, 7, "br", Y],
  ],
  diamonds: [{ c: 1.3, r: 5.2, size: 1.6, color: D, inner: C }],
};

export const EDGE_CHEVRONS: Cell[] = [
  [0, 0, "rt", R],
  [0, 1, "rt", O],
  [0, 1, "dn", W],
  [0, 2, "rt", D],
  [0, 3, "rt", R],
  [0, 4, "rt", Y],
];

export const EDGE_RIGHT: Cell[] = [
  [1, 0, "lt", I],
  [1, 0, "dia", W],
  [1, 1, "lt", R],
  [0, 1, "br", O],
  [1, 2, "sq", O],
  [0, 2, "tr", D],
  [1, 3, "tl", R],
  [1, 3, "br", Y],
  [0, 3, "br", R],
  [1, 4, "bl", I],
];
