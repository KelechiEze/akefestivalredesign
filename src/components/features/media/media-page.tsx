"use client";

/*
  Media › Watch on demand (no hero). The Gallery (/media/gallery) and Press
  (/media/press) have pages of their own.

  On demand    year tabs from 2026 back to the first festival (2013). Each
               year's recordings, filtered by event type; every card opens
               the recording on YouTube. The Interviews button shows the
               guest interviews, each in detail.
*/
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import { archive, archiveKinds, guestInterviews, sec, recThumb, youtubeChannel, ytWatch, type ArchiveKind } from "@/lib/site";
import { Arrow, PillBtn, SectionHead, ease } from "@/components/shared/page-kit";
import { InterviewGrid } from "./interviews";

import { SwipeHint } from "@/components/shared/swipe-hint";
const S = sec.media;

export function MediaPage() {
  return (
    <div className="lg pg">
      <OnDemand />
    </div>
  );
}

/* ---------- on demand ---------- */
/*
  The first look: nine recordings (a swipe row on phones). "Show all" turns
  the list into pages: two across and three rows on phones (6 a page), three
  by three on wider screens (9 a page), with numbered page buttons under it.
  "Show fewer" goes back to the first look.
*/
const PAGE = 9;
const PHONE = "(max-width: 760px)";
const usePhone = () =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(PHONE);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
function OnDemand() {
  const [year, setYear] = useState(archive[0].year);
  const [kind, setKind] = useState<ArchiveKind | "all" | "interviews">("all");
  const [more, setMoreState] = useState(false);
  const [page, setPage] = useState(0);
  const phone = usePhone();
  const top = useRef<HTMLDivElement>(null);
  const y = archive.find((a) => a.year === year)!;
  const kinds = archiveKinds.filter((k) => y.recordings.some((r) => r.kind === k.key));
  const list = y.recordings.filter((r) => kind === "all" || r.kind === kind);
  const perPage = phone ? 6 : 9;
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  const at = Math.min(page, pages - 1);
  const shown = more ? list.slice(at * perPage, (at + 1) * perPage) : list.slice(0, PAGE);
  const label = (k: ArchiveKind) => archiveKinds.find((x) => x.key === k)!.label;
  // bring the top of the list back into view (after a page change, or "Show fewer")
  const toTop = () => {
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const setMore = (v: boolean | ((m: boolean) => boolean)) => {
    const next = typeof v === "function" ? v(more) : v;
    setMoreState(next);
    setPage(0);
    if (!next) toTop();
  };
  const goPage = (p: number) => {
    setPage(p);
    toTop();
  };

  const pickYear = (v: string) => {
    // the interviews span every year: a year tab goes back to that year's recordings
    setYear(v);
    setKind("all");
    setMore(false);
  };

  return (
    <section className="lg-sec pg-light md-demand" id={S.onDemand} aria-labelledby="md-demand-t">
      <div className="lg-wrap">
        <SectionHead id="md-demand-t" eyebrow="Recorded sessions" title="Watch on demand" side="Pulled from the YouTube channel, sorted by year and theme.">
          <PillBtn c={{ label: "YouTube channel", href: youtubeChannel, kind: "dark" }} />
        </SectionHead>

        <div className="md-yearbar" role="tablist" aria-label="Festival years">
          {archive.map((a) => (
            <button key={a.year} type="button" role="tab" aria-selected={year === a.year} className={year === a.year ? "on" : undefined} onClick={() => pickYear(a.year)}>
              {year === a.year && <motion.span layoutId="md-year" className="md-year-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <b>Aké Lagos {a.year}</b>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {kind === "interviews" ? (
            <motion.div key="interviews" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4, ease }}>
              <div className="md-kinds" role="group" aria-label="Event type">
                <button type="button" aria-pressed={false} onClick={() => setKind("all")}>
                  All
                </button>
                <button type="button" aria-pressed>
                  Interviews
                </button>
              </div>
              <div className="md-yearhead">
                <p>
                  <b>Guest interviews</b>
                  <em>Long-form conversations with festival guests, recorded at Aké</em>
                  <span>{guestInterviews.length} interviews</span>
                </p>
              </div>
              <InterviewGrid />
            </motion.div>
          ) : (
          <motion.div
            key={year}
            role="tabpanel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="md-yearhead">
              <p>
                <b>Aké Lagos {y.year}</b>
                {y.theme && <em>{y.theme}</em>}
                <span>
                  {y.recordings.length} recording{y.recordings.length === 1 ? "" : "s"}
                </span>
              </p>
              {y.playlist && (
                <a className="lgs-other" href={y.playlist} target="_blank" rel="noopener noreferrer">
                  The {y.year} playlist <Arrow out />
                </a>
              )}
            </div>

            {y.recordings.length === 0 ? (
              <p className="md-none">Recordings from Aké Lagos {y.year} aren&apos;t on the YouTube channel yet.</p>
            ) : (
              <>
                {(
                  <div className="md-kinds" role="group" aria-label="Event type">
                    {[{ key: "all" as const, label: "All" }, ...(kinds.length > 1 ? kinds : []), { key: "interviews" as const, label: "Interviews" }].map((k) => (
                      <button
                        key={k.key}
                        type="button"
                        aria-pressed={kind === k.key}
                        onClick={() => {
                          setKind(k.key);
                          setMore(false);
                        }}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>
                )}
                <div ref={top} className="md-recs-top" aria-hidden="true" />
                <ul className={more ? "md-recs md-paged" : "md-recs m-swipe"}>
                  {shown.map((r, i) => (
                    <motion.li key={r.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.04 }}>
                      <a className="md-rec" href={ytWatch(r.id)} target="_blank" rel="noopener noreferrer">
                        <span className="md-rec-img">
                          <Image src={recThumb(r.id)} alt="" fill sizes="(max-width: 760px) 90vw, 30vw" />
                          <span className="md-rec-play" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="18" height="18">
                              <path d="M8 5.5v13l11-6.5Z" fill="currentColor" />
                            </svg>
                          </span>
                        </span>
                        <span className="md-rec-k">{label(r.kind)}</span>
                        <b>{r.title}</b>
                        <span className="md-rec-go">
                          Watch on YouTube <Arrow out />
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
                {!more && <SwipeHint />}
                {more && pages > 1 && (
                  <nav className="md-pager" aria-label="Recordings pages">
                    <button type="button" className="md-pg-step" onClick={() => goPage(at - 1)} disabled={at === 0} aria-label="Previous page">
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M13 7H2M6 3 2 7l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {Array.from({ length: pages }, (_, i) => (
                      <button key={i} type="button" className={i === at ? "on" : undefined} aria-current={i === at ? "page" : undefined} aria-label={`Page ${i + 1}`} onClick={() => goPage(i)}>
                        {i + 1}
                      </button>
                    ))}
                    <button type="button" className="md-pg-step" onClick={() => goPage(at + 1)} disabled={at === pages - 1} aria-label="Next page">
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </nav>
                )}
                {list.length > PAGE && (
                  <div className="md-more">
                    <PillBtn c={{ label: more ? "Show fewer" : `Show all ${list.length}`, kind: "dark" }} onClick={() => setMore((m) => !m)} />
                  </div>
                )}
              </>
            )}
          </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

