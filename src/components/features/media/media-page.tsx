"use client";

/*
  Media: Watch Live, Watch on demand, Gallery, Press.

  Watch Live   the hero. A broadcast screen standing by: "Off air", scan
               lines drifting over it, and the days until the next live
               sessions (Aké London, 3 July 2027) rolling up.
  On demand    dark, horizontal shutter. Year tabs with a sliding pill; 2026
               is the home page's player and list (with the opening ceremony
               added); earlier years point to the YouTube channel.
  Gallery      white. Every 2026 photo in four columns that drift against each
               other as the page scrolls; a photo lifts and shows its caption
               on hover and opens the full-screen viewer.
  Press        red band. The press kit (releases, logos, photos) as frosted
               cards, the press pass, and a press photo that leans to the pointer.
*/
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { galleryPhotos, LONDON_DATE, mediaSessions, onDemandYears, photos, pressKit, routes, sec, youtubeChannel } from "@/lib/site";
import { Watch } from "@/components/shared/watch-news";
import { Viewer } from "@/components/shared/gallery-wall";
import { SectionDock } from "@/components/shared/section-dock";
import { DaysToGo, Marquee, PageHero, PillBtn, Reveal, SectionHead, Shutter, TiltCard, ease } from "@/components/shared/page-kit";

const S = sec.media;
const DOCK = [
  { id: S.live, label: "Watch Live" },
  { id: S.onDemand, label: "On demand" },
  { id: S.gallery, label: "Gallery" },
  { id: S.press, label: "Press" },
];

export function MediaPage() {
  return (
    <div className="lg pg">
      <PageHero
        photo="/images/hero/media.png"
        photoPos="50% 40%"
        id={S.live}
        eyebrow="Media · Watch Live"
        title="Watch Live"
        text={<p>Nothing is streaming right now. The next live sessions will be from Aké London on Saturday 3 July 2027.</p>}
        ctas={[
          { label: "See Aké London", href: routes.london, kind: "light" },
          { label: "Watch on demand", href: `#${S.onDemand}`, kind: "ghost" },
        ]}
        facts={[
          { dt: "Status", dd: "Off air" },
          { dt: "Next live", dd: "3 July 2027" },
          { dt: "From", dd: "Aké London" },
        ]}
        art={<OffAir />}
      />
      <OnDemand />
      <Gallery />
      <Press />
      <SectionDock items={DOCK} />
    </div>
  );
}

/* ---------- the standby screen ---------- */
function OffAir() {
  return (
    <TiltCard className="md-screen" max={7}>
      <span className="md-status">
        <i /> Off air
      </span>
      <span className="md-live" aria-hidden="true">
        Live
      </span>
      <span className="md-count">
        <DaysToGo iso={LONDON_DATE} />
        <span>days to the next live sessions</span>
      </span>
      <span className="md-cap">Live player appears here during the festival</span>
    </TiltCard>
  );
}

/* ---------- on demand ---------- */
function OnDemand() {
  const ref = useRef<HTMLElement>(null);
  const [year, setYear] = useState<string>("2026");
  const y = onDemandYears.find((o) => o.key === year)!;
  return (
    <section ref={ref} className="lg-sec pg-light md-demand" id={S.onDemand} aria-labelledby="md-demand-t">
      <div className="lg-wrap">
        <SectionHead id="md-demand-t" eyebrow="Recorded sessions" title="Watch on demand" side="Pulled from the YouTube channel, sorted by year and theme.">
          <PillBtn c={{ label: "YouTube channel", href: youtubeChannel, kind: "dark" }} />
        </SectionHead>

        <div className="lg-days md-years" role="tablist" aria-label="Festival years">
          {onDemandYears.map((o) => (
            <button key={o.key} type="button" role="tab" aria-selected={year === o.key} className={year === o.key ? "on" : undefined} onClick={() => setYear(o.key)}>
              {year === o.key && <motion.span layoutId="md-year" className="lg-day-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <b>{o.label}</b>
              <span>{o.theme ? <em>{o.theme}</em> : "The archive"}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={year}
            role="tabpanel"
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease }}
          >
            {year === "2026" ? (
              <Watch list={mediaSessions} bare auto={2500} />
            ) : (
              <div className="md-archive">
                <span className="md-archive-year" aria-hidden="true">
                  {y.key === "earlier" ? "2013–2024" : y.label}
                </span>
                <div>
                  <p className="md-archive-k">{y.theme ? <em>{y.theme}</em> : "Earlier festivals"}</p>
                  <p>Recordings from {y.key === "earlier" ? "earlier festivals" : `Aké ${y.label}`} are on the Aké YouTube channel, sorted by year and theme.</p>
                  <PillBtn c={{ label: "Open the YouTube channel", href: youtubeChannel }} />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- gallery ---------- */
const COLS = 4;
/** photos on the page; the viewer steps through all of them */
const SHOW = 16;
function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [place, setPlace] = useState<"Lagos" | "London">("Lagos");
  const [open, setOpen] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cols: { i: number }[][] = Array.from({ length: COLS }, () => []);
  galleryPhotos.slice(0, SHOW).forEach((_, i) => cols[i % COLS].push({ i }));

  return (
    <section ref={ref} className="lg-sec md-gallery" id={S.gallery} aria-labelledby="md-gal-t">
      <div className="lg-wrap">
        <SectionHead
          id="md-gal-t"
          eyebrow="Aké 2026 in pictures"
          title="Gallery"
          side={place === "Lagos" ? `${galleryPhotos.length} photos from Lagos 2026. Open any photo to see it full size.` : "Photos from Aké London will appear here after the day."}
        >
          <div className="wn-tabs md-tabs" role="group" aria-label="Choose a festival">
            {(["Lagos", "London"] as const).map((k) => (
              <button key={k} type="button" aria-pressed={place === k} onClick={() => setPlace(k)}>
                {place === k && <motion.i layoutId="md-tab" className="wn-tabpill" transition={{ type: "spring", stiffness: 320, damping: 28 }} />}
                <span>{k}</span>
              </button>
            ))}
          </div>
        </SectionHead>

        <AnimatePresence mode="wait">
          {place === "Lagos" ? (
            <motion.div key="lagos" className="md-cols" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              {cols.map((col, c) => (
                <Column key={c} c={c} progress={scrollYProgress} still={!!reduce}>
                  {col.map(({ i }) => {
                    const ph = galleryPhotos[i];
                    return (
                      <Reveal key={ph.id} delay={(i % COLS) * 0.05}>
                        <button type="button" className={`md-ph r${i % 3}`} onClick={() => setOpen(i)} aria-label={`Open photo: ${ph.cap}`}>
                          <span className="md-ph-img">
                            <Image src={ph.src} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" />
                          </span>
                          <span className="md-ph-cap">
                            <b>{String(i + 1).padStart(2, "0")}</b>
                            {ph.cap}
                          </span>
                          <span className="md-ph-view" aria-hidden="true">
                            View
                          </span>
                        </button>
                      </Reveal>
                    );
                  })}
                </Column>
              ))}
              <div className="md-more">
                <PillBtn c={{ label: `View all ${galleryPhotos.length} photos`, kind: "dark" }} onClick={() => setOpen(0)} />
              </div>
            </motion.div>
          ) : (
            <motion.div key="london" className="md-empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }}>
              <span className="md-empty-rings" aria-hidden="true">
                <svg viewBox="0 0 300 270">
                  <ellipse cx="120" cy="42" rx="58" ry="32" transform="rotate(22 120 42)" strokeWidth="9" stroke="#F38A32" fill="none" />
                  <ellipse cx="150" cy="112" rx="96" ry="44" transform="rotate(-16 150 112)" strokeWidth="11" stroke="#4A63D6" fill="none" />
                  <ellipse cx="150" cy="200" rx="142" ry="56" strokeWidth="15" stroke="#0A229D" fill="none" />
                </svg>
              </span>
              <p className="md-empty-t">Aké London · 3 July 2027</p>
              <p>Photos from Aké London will appear here after the day.</p>
              <PillBtn c={{ label: "See Aké London", href: routes.london, kind: "dark" }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Viewer index={open} onClose={() => setOpen(null)} onStep={setOpen} />
    </section>
  );
}

/** A column that drifts against its neighbours as the section scrolls past. */
function Column({ c, progress, still, children }: { c: number; progress: MotionValue<number>; still: boolean; children: React.ReactNode }) {
  const range = [80, -60, 120, -30][c];
  const y = useTransform(progress, [0, 1], [range, -range]);
  return (
    <motion.div className="md-col" style={still ? undefined : { y }}>
      {children}
    </motion.div>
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
            Press releases, logos and photos to download, and a press pass form for Lagos and London.
          </Reveal>
          <Reveal delay={0.1}>
            <div className="lg-hero-btns">
              <PillBtn c={{ label: "Press releases", soon: true }} />
              <PillBtn c={{ label: "Apply for a press pass", soon: true, kind: "dark" }} />
            </div>
          </Reveal>
          <ul className="md-kit">
            {pressKit.map((k, i) => (
              <Reveal as="li" key={k.key} delay={0.15 + i * 0.07}>
                <span className="md-kit-ic" aria-hidden="true">
                  <KitIcon k={k.key} />
                </span>
                <span className="md-kit-t">
                  <b>{k.t}</b>
                  <small>{k.d}</small>
                </span>
                <span className="lg-soon">Soon</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={0.15}>
          <TiltCard className="md-pressphoto" max={8}>
            <Image src={photos.press} alt="A panel on stage at Aké 2026" fill sizes="(max-width: 900px) 90vw, 40vw" />
            <span className="lg-art-tag md-presstag">Press photo · Aké 2026</span>
          </TiltCard>
        </Reveal>
      </div>
      <Marquee words={["Press", "Aké Lagos", "Aké London", "Media"]} />
    </section>
  );
}

function KitIcon({ k }: { k: string }) {
  const d =
    k === "releases" ? (
      <>
        <path d="M5 4h11l3 3v13H5Z" />
        <path d="M8 10h8M8 13.5h8M8 17h5" />
      </>
    ) : k === "logos" ? (
      <>
        <ellipse cx="10" cy="7" rx="4" ry="2.4" transform="rotate(20 10 7)" />
        <ellipse cx="12" cy="12.5" rx="6.5" ry="3" transform="rotate(-14 12 12.5)" />
        <ellipse cx="12" cy="18" rx="9" ry="3.4" />
      </>
    ) : (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <circle cx="9" cy="10" r="1.8" />
        <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
      </>
    );
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );
}
