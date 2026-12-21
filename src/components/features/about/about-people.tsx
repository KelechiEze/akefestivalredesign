"use client";

/*
  About › the people and organisations behind Aké.

  Team                 a row of portrait cards with arrows (after the user's
                       reference, 2026-12-21). The open card is a solid block
                       of the page colour with the name, role and note; the
                       director's card is open at rest, and hovering (or
                       focusing) another card opens that one instead. The
                       Board of Trustees follows as a row.
  London collaborators the same cards in blue, with a photo placeholder until
                       photos are added (londonCollaborators[].photo).
  Collaborators        one grid that shows Partners, then slides left to
                       Sponsors, then Supporters, and round again. The timer
                       is the active tab's bar (a CSS animation; when it ends
                       the next tier slides in), so it pauses while the
                       pointer is on the grid and when the section is off
                       screen. Every tier ends with a "Become a …" tile the
                       same size as the logo tiles.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { collaborators, collaboratorTiers, londonCollaborators, sec, team, trustees } from "@/lib/site";
import { Arrow, LogoTile, Reveal, SectionHead } from "@/components/shared/page-kit";

const S = sec.about;
export const LDN_COLLAB = "london-collaborators";
const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

type Person = { name: string; role: string; note?: string; photo?: string; credit?: string };

/* ---------- the card row with its arrows ---------- */
function useRow() {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const check = () => {
      const start = el.scrollLeft < 4;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setEnds((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  const go = (dir: 1 | -1) => {
    const el = row.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };
  return { row, ends, go };
}

function RowArrows({ ends, go, label }: { ends: { start: boolean; end: boolean }; go: (d: 1 | -1) => void; label: string }) {
  // nothing to scroll: no arrows
  if (ends.start && ends.end) return null;
  return (
    <div className="abp-arrows">
      <button type="button" onClick={() => go(-1)} disabled={ends.start} aria-label={`Previous ${label}`}>
        <Arrow back />
      </button>
      <button type="button" onClick={() => go(1)} disabled={ends.end} aria-label={`Next ${label}`}>
        <Arrow />
      </button>
    </div>
  );
}

function PersonCard({ p, i, lead, kicker }: { p: Person; i: number; lead?: boolean; kicker: string }) {
  return (
    <li className={`abp-card${lead ? " is-lead" : ""}${p.photo ? "" : " is-empty"}`} tabIndex={0} style={{ "--i": i } as React.CSSProperties}>
      {p.photo ? (
        <Image className="abp-img" src={p.photo} alt={p.name} fill sizes="(max-width: 600px) 70vw, 280px" />
      ) : (
        <span className="abp-ph" aria-hidden="true">
          <svg viewBox="0 0 120 140" fill="currentColor">
            <circle cx="60" cy="50" r="24" />
            <path d="M14 140c0-28 20.6-46 46-46s46 18 46 46Z" />
          </svg>
          <small>Photo to come</small>
        </span>
      )}
      <span className="abp-cap">
        <b>{p.name}</b>
        <small>{p.role}</small>
      </span>
      <span className="abp-open">
        <span className="abp-open-top">
          <b>{p.name}</b>
          <small>{p.role}</small>
        </span>
        {p.note && <span className="abp-note">{p.note}</span>}
        {p.credit && <small className="abp-credit">{p.credit}</small>}
        <span className="abp-foot">
          <span className="abp-mono" aria-hidden="true">
            {initials(p.name)}
          </span>
          {kicker}
        </span>
      </span>
    </li>
  );
}

/* ---------- team ---------- */
export function Team() {
  const { row, ends, go } = useRow();
  return (
    <section className="lg-sec ab-team abp" id={S.team} aria-labelledby="ab-tm-t">
      <div className="lg-wrap">
        <div className="abp-head">
          <div>
            <Reveal as="p" className="abt-pill">
              <i aria-hidden="true" /> Book Buzz Foundation
            </Reveal>
            <Reveal as="h2" id="ab-tm-t" className="abp-title" delay={0.05}>
              Meet the <em>Aké Team</em>
            </Reveal>
            <Reveal as="p" className="abp-sub" delay={0.1}>
              A small team of women · {team.length} people, {trustees.length} trustees.
            </Reveal>
          </div>
          <RowArrows ends={ends} go={go} label="team member" />
        </div>
        <ul ref={row} className="abp-row" aria-label="The Aké Team">
          {team.map((m, i) => (
            <PersonCard key={m.name} p={m} i={i} lead={i === 0} kicker="Aké Team" />
          ))}
        </ul>

        <Reveal className="atm-board">
          <p className="atm-board-k">Board of Trustees</p>
          <ul>
            {trustees.map((n) => (
              <li key={n}>
                <span aria-hidden="true">{initials(n)}</span>
                {n}
              </li>
            ))}
          </ul>
          <Link className="lgs-other" href={`#${S.contact}`}>
            Work with us <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Aké London collaborators: the same cards, in blue ---------- */
export function LondonCollaborators() {
  const { row, ends, go } = useRow();
  return (
    <section className="lg-sec ldn abp abp-ldn" id={LDN_COLLAB} aria-labelledby="abl-t">
      <div className="lg-wrap">
        <div className="abp-head">
          <div>
            <Reveal as="p" className="abt-pill">
              <i aria-hidden="true" /> Aké London · 3 July 2027
            </Reveal>
            <Reveal as="h2" id="abl-t" className="abp-title" delay={0.05}>
              Aké London <em>Collaborators</em>
            </Reveal>
            <Reveal as="p" className="abp-sub" delay={0.1}>
              The people working closely with the Aké Team on Aké London.
            </Reveal>
          </div>
          <RowArrows ends={ends} go={go} label="collaborator" />
        </div>
        <ul ref={row} className="abp-row" aria-label="Aké London Collaborators">
          {londonCollaborators.map((p, i) => (
            <PersonCard key={p.name} p={p} i={i} lead={i === 0} kicker="Aké London" />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- collaborators: Partners → Sponsors → Supporters ---------- */
export function Collaborators({ city }: { city?: "London" }) {
  const list = city ? collaborators.filter((c) => c.city === city) : collaborators;
  const tiers = collaboratorTiers.map((t) => ({
    ...t,
    names: [...new Set(list.filter((c) => c.tier === t.tier).map((c) => c.name))],
  }));
  // one row: as many columns as the largest tier needs (its logos and the "Become a …" tile),
  // so every tier has the same grid and only the smaller ones have an empty tile or two
  const cols = Math.min(6, Math.max(3, ...tiers.map((t) => t.names.length + 1)));
  const cells = Math.ceil((Math.max(...tiers.map((t) => t.names.length)) + 1) / cols) * cols;
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const next = () => setOn((n) => (n + 1) % tiers.length);
  const where = city ? "Aké London" : "Aké";

  return (
    <section
      ref={ref}
      className={`lg-sec abc${seen ? " is-seen" : ""}${inView && !reduce ? " is-play" : ""}`}
      id={S.partners}
      aria-labelledby="ab-p-t"
      aria-roledescription="carousel"
    >
      <div className="lg-wrap">
        <SectionHead
          id="ab-p-t"
          eyebrow="With thanks"
          title="Collaborators"
          side={city ? "The partners, sponsors and supporters of Aké London." : "The partners, sponsors and supporters behind Aké Lagos and Aké London."}
        >
          <span className="abc-count-all">
            <b>{String(on + 1).padStart(2, "0")}</b> / {String(tiers.length).padStart(2, "0")}
          </span>
        </SectionHead>

        <div className="abc-tabs" role="tablist" aria-label="Collaborator tiers">
          {tiers.map((t, i) => (
            <button
              key={t.tier}
              type="button"
              role="tab"
              id={`abc-tab-${i}`}
              aria-controls={`abc-slide-${i}`}
              aria-selected={i === on}
              className="abc-tab"
              onClick={() => setOn(i)}
            >
              <span className="abc-tab-n">{String(i + 1).padStart(2, "0")}</span>
              {t.title}
              <span className="abc-bar" aria-hidden="true">
                <i key={i === on ? `on-${on}` : "off"} onAnimationEnd={i === on ? next : undefined} />
              </span>
            </button>
          ))}
        </div>

        <div className="abc-view">
          <div className="abc-track" style={{ transform: `translateX(${-on * 100}%)` }}>
            {tiers.map((t, i) => {
              const blanks = cells - t.names.length - 1;
              const word = t.tier.toLowerCase();
              return (
                <div
                  key={t.tier}
                  id={`abc-slide-${i}`}
                  role="tabpanel"
                  aria-labelledby={`abc-tab-${i}`}
                  aria-hidden={i !== on}
                  inert={i !== on}
                  className={`abc-slide${i === on ? " is-on" : ""}`}
                >
                  <div className="abc-sh">
                    <h3>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {t.title}
                    </h3>
                    <p>{t.d}</p>
                    <span className="abc-num">
                      {t.names.length} {t.names.length === 1 ? word : t.title.toLowerCase()}
                    </span>
                  </div>
                  <ul className="abc-grid" style={{ "--cols": cols } as React.CSSProperties}>
                    {t.names.map((n, k) => {
                      const cities = list.filter((c) => c.name === n && c.tier === t.tier).map((c) => c.city);
                      return (
                        <li key={n} className="abc-cell" tabIndex={0} style={{ "--i": k } as React.CSSProperties}>
                          <span className="abc-logo">
                            <LogoTile name={n} />
                          </span>
                          <span className="abc-hov">
                            <b>{n}</b>
                            <small>
                              {t.tier} of {cities.map((c) => `Aké ${c}`).join(" & ")}
                            </small>
                          </span>
                          <span className="abc-tags">
                            {cities.map((c) => (
                              <i key={c} className={c === "London" ? "ldn" : undefined}>
                                Aké {c}
                              </i>
                            ))}
                          </span>
                        </li>
                      );
                    })}
                    <li className="abc-cell abc-join" style={{ "--i": t.names.length } as React.CSSProperties}>
                      <Link href={`#${S.contact}`}>
                        <span className="abc-plus" aria-hidden="true">
                          +
                        </span>
                        <b>Become a {word}</b>
                        <small>
                          Talk to us about backing {where} <Arrow />
                        </small>
                      </Link>
                    </li>
                    {Array.from({ length: blanks }, (_, k) => (
                      <li key={`b${k}`} className="abc-cell abc-blank" aria-hidden="true" style={{ "--i": t.names.length + 1 + k } as React.CSSProperties} />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
