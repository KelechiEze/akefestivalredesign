"use client";

/*
  The video's panels: red icon tile, a count that counts up, a title;
  underlined tabs (list / chart) whose underline slides between them; a
  period dropdown (Last week / Last month / …). The list is two columns of
  people with initials avatars and a green dot for anything new.
*/
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { AreaChart, type ChartPoint } from "./area-chart";
import { Avatar } from "./avatar";
import { useCountUpValue } from "./use-count-up";

export type Person = { id: string; name: string; sub: string; href?: string; live?: boolean };
export type PanelPeriod = { key: string; label: string; count: number; people: Person[]; points: ChartPoint[] };

export function TabbedPanel({
  icon,
  iconTone = "red",
  title,
  periods,
  listLabel = "People",
  defaultTab = "list",
  chartTone = "orange",
  format = "count",
  empty = "Nothing here yet.",
  i = 0,
}: {
  icon: React.ReactNode;
  iconTone?: "red" | "blue" | "orange";
  title: string;
  periods: PanelPeriod[];
  listLabel?: string;
  defaultTab?: "list" | "chart";
  chartTone?: "orange" | "blue";
  format?: "count" | "money";
  empty?: string;
  i?: number;
}) {
  const [tab, setTab] = useState<"list" | "chart">(defaultTab);
  const [key, setKey] = useState(periods[0]?.key);
  const period = periods.find((p) => p.key === key) ?? periods[0];
  const count = useCountUpValue(period?.count ?? 0);
  const layoutId = `ad-tab-${title.replace(/\W+/g, "-")}`;

  return (
    <section className="ad-panel ad-rv" style={{ "--i": i } as React.CSSProperties}>
      <div className="ad-ph">
        <span className={`ad-ph-ic${iconTone === "red" ? "" : ` ${iconTone}`}`}>{icon}</span>
        <span className="ad-ph-num">{Math.round(count).toLocaleString("en-GB")}</span>
        <span className="ad-ph-title">{title}</span>
      </div>
      <div className="ad-tabbar">
        <div className="ad-tabs" role="tablist">
          {(["list", "chart"] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} className={`ad-tab${tab === t ? " on" : ""}`} onClick={() => setTab(t)}>
              {t === "list" ? listLabel : "Chart"}
              {tab === t && <motion.span layoutId={layoutId} className="ad-tab-line" transition={{ type: "spring", stiffness: 420, damping: 38 }} />}
            </button>
          ))}
        </div>
        {periods.length > 1 && (
          <select className="ad-select" value={period.key} onChange={(e) => setKey(e.target.value)} aria-label="Period">
            {periods.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
        )}
      </div>
      <div key={`${tab}-${period.key}`} className="ad-tabview">
        {tab === "list" ? (
          period.people.length ? (
            <div className="ad-people">
              {period.people.map((p, k) => {
                const inner = (
                  <>
                    <Avatar name={p.name} seed={p.id} live={p.live} />
                    <span className="ad-person-tx">
                      <span className="ad-person-name" style={{ display: "block" }}>
                        {p.name}
                      </span>
                      <span className="ad-person-sub" style={{ display: "block" }}>
                        {p.sub}
                      </span>
                    </span>
                  </>
                );
                const style = { "--i": Math.min(k, 12) } as React.CSSProperties;
                return p.href ? (
                  <Link key={p.id} href={p.href} className="ad-person" style={style}>
                    {inner}
                  </Link>
                ) : (
                  <div key={p.id} className="ad-person" style={style}>
                    {inner}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="ad-empty">{empty}</div>
          )
        ) : (
          <AreaChart points={period.points} tone={chartTone} format={format} />
        )}
      </div>
    </section>
  );
}
