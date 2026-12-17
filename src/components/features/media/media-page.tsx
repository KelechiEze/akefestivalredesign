"use client";

/*
  Media (no hero: it opens on Watch on demand): Gallery, Press and its FAQ.

  On demand    year tabs from 2026 back to the first festival (2013). Each
               year's recordings, filtered by event type; every card opens
               the recording on YouTube.
  Gallery      a teaser of photos that opens the Gallery page (/media/gallery:
               the photo cloud and a photo tile per year).
  Press        the press release and press pass, a press photo that leans to
               the pointer, then the frequently asked questions.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { archive, archiveKinds, photos, routes, sec, youtubeChannel, ytThumb, ytWatch, type ArchiveKind } from "@/lib/site";
import { SectionDock } from "@/components/shared/section-dock";
import { Arrow, Marquee, PillBtn, Reveal, SectionHead, Shutter, TiltCard, ease } from "@/components/shared/page-kit";

const S = sec.media;
const FAQ_ID = "press-faq";
const DOCK = [
  { id: S.onDemand, label: "On demand" },
  { id: S.gallery, label: "Gallery" },
  { id: S.press, label: "Press" },
  { id: FAQ_ID, label: "FAQ" },
];
export const PRESS_EMAIL = "comms@bookbuzzfoundation.org";
const PRESS_RELEASE = "https://docs.google.com/document/d/1c-K2BYUYMUL_U6oZmu0CPFdKUut9PSHZzV-zFePv_AA/edit?usp=sharing";

export function MediaPage() {
  return (
    <div className="lg pg">
      <OnDemand />
      <Gallery />
      <Press />
      <Faq />
      <SectionDock items={DOCK} />
    </div>
  );
}

/* ---------- on demand ---------- */
const PAGE = 9;
function OnDemand() {
  const [year, setYear] = useState(archive[0].year);
  const [kind, setKind] = useState<ArchiveKind | "all">("all");
  const [more, setMore] = useState(false);
  const y = archive.find((a) => a.year === year)!;
  const kinds = archiveKinds.filter((k) => y.recordings.some((r) => r.kind === k.key));
  const list = y.recordings.filter((r) => kind === "all" || r.kind === kind);
  const shown = more ? list : list.slice(0, PAGE);
  const label = (k: ArchiveKind) => archiveKinds.find((x) => x.key === k)!.label;

  const pickYear = (v: string) => {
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
                {kinds.length > 1 && (
                  <div className="md-kinds" role="group" aria-label="Event type">
                    {[{ key: "all" as const, label: "All" }, ...kinds].map((k) => (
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
                <ul className="md-recs">
                  {shown.map((r, i) => (
                    <motion.li key={r.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.04 }}>
                      <a className="md-rec" href={ytWatch(r.id)} target="_blank" rel="noopener noreferrer">
                        <span className="md-rec-img">
                          <Image src={ytThumb(r.id)} alt="" fill sizes="(max-width: 760px) 90vw, 30vw" />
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
                {list.length > PAGE && (
                  <div className="md-more">
                    <PillBtn c={{ label: more ? "Show fewer" : `Show all ${list.length}`, kind: "dark" }} onClick={() => setMore((m) => !m)} />
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- gallery: a teaser for the Gallery page ---------- */
const TEASE = ["DSC04149", "IMG_8157", "DSC04184", "DSC_3197", "IMG_9164"].map((n) => `/images/gallery/${n}.jpg`);
function Gallery() {
  return (
    <section className="lg-sec md-gallery" id={S.gallery} aria-labelledby="md-gal-t">
      <div className="lg-wrap">
        <SectionHead id="md-gal-t" eyebrow="Aké in pictures" title="Gallery" side="Fourteen years of the festival in photos, year by year.">
          <PillBtn c={{ label: "Open the gallery", href: routes.mediaGallery, kind: "dark" }} />
        </SectionHead>
        <Link className="md-tease" href={routes.mediaGallery} aria-label="Open the gallery">
          {TEASE.map((src, i) => (
            <span key={src} className={`md-tease-ph p${i}`}>
              <Image src={src} alt="" fill sizes="(max-width: 700px) 40vw, 22vw" />
            </span>
          ))}
          <span className="md-tease-go">
            Open the gallery <Arrow />
          </span>
        </Link>
      </div>
    </section>
  );
}

/* ---------- press ---------- */
function Press() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light has-marquee md-press" id={S.press} aria-labelledby="md-press-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-wrap md-press-grid">
        <div>
          <SectionHead id="md-press-t" eyebrow="For journalists" title="Press" size="lg" />
          <Reveal as="p" className="lg-reg-text">
            Press releases, logos and photos to download, and a press pass form for Lagos.
          </Reveal>
          <Reveal delay={0.1}>
            <div className="lg-hero-btns">
              <PillBtn c={{ label: "Press releases", href: PRESS_RELEASE }} />
              <PillBtn c={{ label: "Apply for a press pass", href: `mailto:${PRESS_EMAIL}?subject=Press%20pass%20application`, kind: "dark" }} />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <TiltCard className="md-pressphoto" max={8}>
            <Image src={photos.press} alt="A panel on stage at Aké 2026" fill sizes="(max-width: 900px) 90vw, 40vw" />
            <span className="lg-art-tag md-presstag">Press photo · Aké 2026</span>
          </TiltCard>
        </Reveal>
      </div>
      <Marquee words={["Press", "Aké Lagos", "Media"]} />
    </section>
  );
}

/* ---------- frequently asked questions (akefestival.org/press) ---------- */
const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is there a press release that I can download?",
    a: (
      <>
        The Ake Arts &amp; Book Festival 2026 press release is available for download{" "}
        <a href={PRESS_RELEASE} target="_blank" rel="noopener noreferrer">
          here
        </a>
        .
      </>
    ),
  },
  {
    q: "I am journalist and I would like a Press Pass?",
    a: (
      <>
        If you require a press pass, please apply <a href={`mailto:${PRESS_EMAIL}?subject=Press%20pass%20application`}>here</a>. Attendance is free for press.
      </>
    ),
  },
  {
    q: "Can I schedule an interview with the organisers?",
    a: (
      <>
        Please send an email to <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a> if you are interested in scheduling an interview with the organisers of Ake Arts
        &amp; Book Festival.
      </>
    ),
  },
  {
    q: "How can I interview the Ake Festival 2026 guests before or during the festival?",
    a: (
      <>
        Contact <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a> if you would like to speak to specific Ake Arts &amp; Book Festival 2026 guests. We will do our
        best to schedule an appointment for you.
      </>
    ),
  },
  {
    q: "How do I get photographs of Ake Arts & Book Festival events?",
    a: (
      <>
        Any requests for high-resolution photographs taken during the festival should be made to <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>.
      </>
    ),
  },
];
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="lg-sec md-faq" id={FAQ_ID} aria-labelledby="md-faq-t">
      <div className="lg-wrap md-faq-grid">
        <SectionHead id="md-faq-t" eyebrow="Press" title="Frequently asked questions" />
        <ul className="md-faq-list">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <Reveal as="li" key={f.q} delay={i * 0.05} className={on ? "on" : undefined}>
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
                  <span className="md-faq-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="md-faq-q">{f.q}</span>
                  <span className="md-faq-x" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      className="md-faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
