"use client";

/*
  The video's area chart: light gridlines with y labels, a smooth line that
  draws itself left to right, a pale fill wiping in under it, and dots that
  pop in along the way. Point at it to read a day.
*/
import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { niceMax, shortNumber, smoothPath } from "./chart-math";
import { money } from "./format";

export type ChartPoint = { label: string; sub: string; value: number };

const H = 232;
const PAD = { l: 40, r: 10, t: 14, b: 26 };

export function AreaChart({ points, tone = "orange", format = "count", unit = "" }: { points: ChartPoint[]; tone?: "orange" | "blue"; format?: "count" | "money"; unit?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const id = `c${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const max = niceMax(Math.max(0, ...points.map((p) => p.value)));
  const n = points.length;
  const innerW = Math.max(0, w - PAD.l - PAD.r);
  const innerH = H - PAD.t - PAD.b;
  const xy = useMemo(
    () => points.map((p, i) => ({ x: PAD.l + (n === 1 ? innerW / 2 : (i / (n - 1)) * innerW), y: PAD.t + (1 - p.value / max) * innerH })),
    [points, n, innerW, innerH, max],
  );
  const line = useMemo(() => smoothPath(xy), [xy]);
  const area = xy.length ? `${line} L${xy[xy.length - 1].x},${PAD.t + innerH} L${xy[0].x},${PAD.t + innerH} Z` : "";
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => ({ y: PAD.t + (1 - f) * innerH, v: f * max }));
  const dotEvery = n <= 14 ? 1 : Math.ceil(n / 10);
  const labelEvery = n <= 8 ? 1 : Math.ceil(n / 7);
  const colour = tone === "blue" ? "#60100f" : "#f5884e";
  const fmt = (v: number) => (format === "money" ? money(v) : `${Math.round(v).toLocaleString("en-GB")}${unit ? ` ${unit}` : ""}`);

  const onMove = (e: React.PointerEvent) => {
    if (!box.current || n === 0) return;
    const r = box.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    let best = 0;
    for (let i = 1; i < n; i++) if (Math.abs(xy[i].x - x) < Math.abs(xy[best].x - x)) best = i;
    setHover(best);
  };

  return (
    <div className={`ad-chart${tone === "blue" ? " blue" : ""}`} ref={box} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      {w > 0 && (
        <svg role="img" aria-label={`Chart of ${n} days`}>
          <defs>
            <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colour} stopOpacity="0.16" />
              <stop offset="100%" stopColor={colour} stopOpacity="0.06" />
            </linearGradient>
            <clipPath id={`${id}-clip`}>
              <rect className="ad-chart-reveal" x="0" y="0" width={w} height={H} />
            </clipPath>
          </defs>
          {ticks.map((t) => (
            <g key={t.v}>
              <line className="ad-chart-grid" x1={PAD.l} x2={w - PAD.r} y1={t.y} y2={t.y} />
              <text className="ad-chart-y" x={PAD.l - 10} y={t.y + 4} textAnchor="end">
                {format === "money" ? shortNumber(t.v) : Number.isInteger(t.v) ? t.v : t.v.toFixed(1)}
              </text>
            </g>
          ))}
          {points.map((p, i) =>
            i % labelEvery === 0 || i === n - 1 ? (
              <text key={`x${i}`} className="ad-chart-x" x={xy[i].x} y={H - 6} textAnchor="middle">
                {p.label} {n <= 14 ? p.sub : ""}
              </text>
            ) : null,
          )}
          <path d={area} fill={`url(#${id}-fill)`} clipPath={`url(#${id}-clip)`} />
          <path d={line} pathLength={1} className="ad-chart-line" />
          {hover !== null && <line className="ad-chart-hair" x1={xy[hover].x} x2={xy[hover].x} y1={PAD.t} y2={PAD.t + innerH} />}
          {xy.map((pt, i) =>
            i % dotEvery === 0 || i === n - 1 || i === hover ? (
              <circle key={i} className="ad-chart-dot" cx={pt.x} cy={pt.y} r={i === hover ? 6 : 4.5} style={{ animationDelay: i % dotEvery === 0 || i === n - 1 ? `${0.2 + (i / Math.max(1, n - 1)) * 1.05}s` : "0s" }} />
            ) : null,
          )}
        </svg>
      )}
      {hover !== null && xy[hover] && (
        <div className="ad-chart-tip" style={{ left: xy[hover].x, top: xy[hover].y }}>
          <b>{fmt(points[hover].value)}</b>
          {points[hover].label} {points[hover].sub}
        </div>
      )}
    </div>
  );
}
