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
import { useState } from "react";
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
const PAGE = 9;
function OnDemand() {
  const [year, setYear] = useState(archive[0].year);
  const [kind, setKind] = useState<ArchiveKind | "all" | "interviews">("all");
  const [more, setMore] = useState(false);
  const y = archive.find((a) => a.year === year)!;
  const kinds = archiveKinds.filter((k) => y.recordings.some((r) => r.kind === k.key));
  const list = y.recordings.filter((r) => kind === "all" || r.kind === kind);
  const shown = more ? list : list.slice(0, PAGE);
  const label = (k: ArchiveKind) => archiveKinds.find((x) => x.key === k)!.label;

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
                <ul className="md-recs m-swipe">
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
                <SwipeHint />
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

