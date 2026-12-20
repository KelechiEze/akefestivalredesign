"use client";

/*
  The video's stat cards.
    StatCard   white icon square, a number that counts up, a two-line label
    SparkCard  the light blue card with the mini line chart: a rounded date
               pill glides along the curve and the number counts with it,
               ending on the total for the period. Point at the chart to
               read any day; the period switch (Last week / Last month)
               sits top right, as in the video.
*/
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { useCountUpValue } from "./use-count-up";
import { pointAtX, smoothPath } from "./chart-math";
import { money } from "./format";

type Tone = "solid" | "tint" | "warm";

export function StatCard({
  tone,
  icon,
  value,
  format = "count",
  label,
  href,
  i = 0,
}: {
  tone: Tone;
  icon: React.ReactNode;
  value: number;
  format?: "count" | "money";
  label: string;
  href?: string;
  i?: number;
}) {
  const v = useCountUpValue(value);
  const body = (
    <>
      <div className="ad-stat-head">
        <span className="ad-stat-ic">{icon}</span>
        <span className="ad-stat-num">{format === "money" ? money(v) : Math.round(v).toLocaleString("en-GB")}</span>
      </div>
      <p className="ad-stat-label" style={{ whiteSpace: "pre-line" }}>
        {label}
      </p>
    </>
  );
  const style = { "--i": i } as React.CSSProperties;
  return href ? (
    <Link href={href} className={`ad-stat ${tone} ad-rv`} style={style}>
      {body}
    </Link>
  ) : (
    <div className={`ad-stat ${tone} ad-rv`} style={style}>
      {body}
    </div>
  );
}

export type SparkPoint = { label: string; sub: string; value: number };
export type SparkPeriod = { key: string; label: string; points: SparkPoint[]; caption: string };

export function SparkCard({ icon, periods, format = "money", i = 0 }: { icon: React.ReactNode; periods: SparkPeriod[]; format?: "count" | "money"; i?: number }) {
  const [periodKey, setPeriodKey] = useState(periods[0]?.key);
  const period = periods.find((p) => p.key === periodKey) ?? periods[0];
  const reduce = useReducedMotion();

  const box = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [glide, setP] = useState(0.08); // 0..1 along the chart
  const p = reduce ? 1 : glide;
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const anim = useRef<ReturnType<typeof animate> | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // running totals, so the number climbs to the period's total as the pill travels
  const cumulative = useMemo(() => {
    const out: (SparkPoint & { total: number })[] = [];
    for (const pt of period.points) out.push({ ...pt, total: (out[out.length - 1]?.total ?? 0) + pt.value });
    return out;
  }, [period]);

  const pad = { l: 8, r: 8, t: 12, b: 12 };
  const xy = useMemo(() => {
    const max = Math.max(1, ...cumulative.map((c) => c.total));
    const n = cumulative.length;
    return cumulative.map((c, k) => ({
      x: pad.l + (n === 1 ? 0 : (k / (n - 1)) * Math.max(0, size.w - pad.l - pad.r)),
      // the line sits in the lower two thirds, leaving room for the pill above it
      y: pad.t + 22 + (1 - c.total / max) * Math.max(0, size.h - pad.t - pad.b - 22),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cumulative, size.w, size.h]);
  const d = useMemo(() => smoothPath(xy), [xy]);

  // glide in on load and whenever the period changes
  useEffect(() => {
    if (!size.w) return;
    anim.current?.stop();
    if (reduce) return;
    anim.current = animate(0.08, 1, { duration: 1.9, ease: [0.45, 0, 0.2, 1], onUpdate: setP });
    return () => anim.current?.stop();
  }, [period.key, size.w, reduce]);

  useLayoutEffect(() => {
    if (!pathRef.current || !xy.length) return;
    const x = xy[0].x + p * (xy[xy.length - 1].x - xy[0].x);
    setPos(pointAtX(pathRef.current, x));
  }, [p, xy, d]);

  // the value and day under the pill
  const n = cumulative.length;
  const fi = Math.max(0, Math.min(n - 1, p * (n - 1)));
  const k = Math.floor(fi);
  const frac = fi - k;
  const a = cumulative[k]?.total ?? 0;
  const b = cumulative[Math.min(n - 1, k + 1)]?.total ?? a;
  const value = a + (b - a) * frac;
  const near = cumulative[Math.round(fi)];

  const onMove = (e: React.PointerEvent) => {
    if (!box.current || !xy.length) return;
    anim.current?.stop();
    const r = box.current.getBoundingClientRect();
    const x0 = xy[0].x;
    const x1 = xy[xy.length - 1].x;
    setP(Math.max(0, Math.min(1, (e.clientX - r.left - x0) / Math.max(1, x1 - x0))));
  };
  const onLeave = () => {
    anim.current?.stop();
    if (reduce) return;
    anim.current = animate(p, 1, { duration: 0.7, ease: [0.22, 1, 0.36, 1], onUpdate: setP });
  };

  return (
    <div className="ad-stat tint ad-rv" style={{ "--i": i } as React.CSSProperties}>
      {periods.length > 1 && (
        <label className="ad-stat-period">
          <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
            Period
          </span>
          <select value={period.key} onChange={(e) => setPeriodKey(e.target.value)}>
            {periods.map((pp) => (
              <option key={pp.key} value={pp.key}>
                {pp.label}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="ad-stat-body">
        <div className="ad-stat-head">
          <span className="ad-stat-ic">{icon}</span>
          <span className="ad-stat-num">{format === "money" ? money(value) : Math.round(value).toLocaleString("en-GB")}</span>
        </div>
        <p className="ad-stat-label" style={{ whiteSpace: "pre-line" }}>
          {period.caption}
        </p>
      </div>
      <div className="ad-spark" ref={box} onPointerMove={onMove} onPointerLeave={onLeave} aria-hidden>
        <svg>
          <path ref={pathRef} d={d} className="ad-spark-line" />
        </svg>
        {pos && near && (
          <>
            <div className="ad-spark-pill" style={{ height: 76, transform: `translate(${pos.x - 21}px, ${pos.y - 60}px)` }}>
              <b>{near.label}</b>
              <i>{near.sub}</i>
            </div>
            <div className="ad-spark-dot" style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }} />
          </>
        )}
      </div>
    </div>
  );
}
