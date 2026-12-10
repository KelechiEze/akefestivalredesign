"use client";

/*
  News: stories, video interviews and the Ten Questions series.

  Hero           a festival photo under the header, with the counts of what
                 is here.
  Stories        white. A filter bar that sticks under the header as you read,
                 its pill sliding between filters; stories as large rows with
                 the photo floating beside the pointer (as on the home page);
                 video interviews as play cards. Filtering re-flows the list.
  Ten Questions  dark, vertical shutter. The guest's card stays in view while
                 the ten numbered questions open one at a time beside it.
*/
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { newsFilters, postPhotos, posts, routes, sec, tenQuestions, youtubeChannel, type Post } from "@/lib/site";
import { SectionDock } from "@/components/shared/section-dock";
import { Photo } from "@/components/ui/wire";
import { Accordion, Arrow, PageHero, PillBtn, Reveal, SectionHead, ease } from "@/components/shared/page-kit";

const TQ = sec.news.tenQuestions;
const STORIES = "stories";
const placeClass: Record<Post["c"], string> = { Lagos: "lg", London: "ld", "Aké Review": "rv" };
const pad = (v: number) => String(v).padStart(2, "0");
const count = (f: string) =>
  posts.filter((p) => (f === "All" ? true : f === "Video" ? p.v : f === "Ten Questions" ? p.q : p.c === f)).length;

export function NewsPage() {
  return (
    <div className="lg pg">
      <PageHero
        eyebrow="From the festival"
        title="News"
        photo="/images/hero/news.png"
        photoPos="60% 35%"
        text={<p>News, video interviews with guests, and round-ups from Aké Lagos, Aké London and the Aké Review.</p>}
        ctas={[
          { label: "Read the stories", href: `#${STORIES}` },
          { label: "Ten Questions", href: `#${TQ}`, kind: "ghost" },
        ]}
        facts={[
          { dt: "Stories", dd: String(posts.filter((p) => !p.v && !p.q).length) },
          { dt: "Videos", dd: String(count("Video")) },
          { dt: "Ten Questions", dd: String(count("Ten Questions")) },
        ]}
      />
      <Stories />
      <TenQuestions />
      <SectionDock
        items={[
          { id: STORIES, label: "Stories" },
          { id: TQ, label: "Ten Questions" },
        ]}
      />
    </div>
  );
}

/* ---------- stories ---------- */
function Stories() {
  const [f, setF] = useState<string>("All");
  const list = posts.filter((p) => (f === "All" ? true : f === "Video" ? p.v : f === "Ten Questions" ? p.q : p.c === f));

  // the photo that floats beside the pointer over the rows
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Post | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const fx = useSpring(px, { stiffness: 220, damping: 26, mass: 0.6 });
  const fy = useSpring(py, { stiffness: 220, damping: 26, mass: 0.6 });
  const tilt = useSpring(0, { stiffness: 160, damping: 18 });
  const lastX = useRef(0);
  const onMove = useCallback(
    (e: React.PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      px.set(e.clientX - r.left);
      py.set(e.clientY - r.top);
      tilt.set(Math.max(-8, Math.min(8, (e.clientX - lastX.current) * 0.6)));
      lastX.current = e.clientX;
    },
    [px, py, tilt],
  );

  return (
    <section className="lg-sec nw-stories" id={STORIES} aria-labelledby="nw-t">
      <div className="lg-wrap">
        <SectionHead id="nw-t" eyebrow="The latest" title="Stories" side="Each story gets an author, a date and a photo; video interviews get a YouTube player and a short summary." />

        <div className="nw-filter" role="group" aria-label="Filter news">
          {newsFilters.map((k) => (
            <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
              {f === k && <motion.i layoutId="nw-pill" className="nw-pill" transition={{ type: "spring", stiffness: 340, damping: 30 }} />}
              <span>{k}</span>
              <small>{count(k)}</small>
            </button>
          ))}
        </div>

        <div ref={box} className="nw-list" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          <ul className="wn-rows nw-rows">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p, i) => (
                <motion.li
                  key={p.t}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: i * 0.04 } }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                >
                  {p.v ? <VideoRow p={p} i={i} /> : <StoryRow p={p} i={i} onEnter={() => setHover(p)} />}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <motion.div className="wn-float" style={{ x: fx, y: fy, rotate: tilt }} aria-hidden="true">
            <AnimatePresence>
              {hover && (
                <motion.div
                  key={hover.t}
                  className="wn-floatin"
                  initial={{ opacity: 0, scale: 0.6, clipPath: "inset(50% 50% 50% 50% round 18px)" }}
                  animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 18px)", transition: { duration: 0.45, ease } }}
                  exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                >
                  {postPhotos[hover.t] ? (
                    <Image src={postPhotos[hover.t]} alt="" fill sizes="320px" />
                  ) : (
                    <span className={`wn-floatph ${placeClass[hover.c]}`}>
                      <b>Aké</b>
                      <span>{hover.c}</span>
                    </span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <Reveal as="p" className="nw-note">
          Sample stories to show the layout. Each story gets an author, a date and a photo; video interviews get a YouTube player and a short summary.
        </Reveal>
      </div>
    </section>
  );
}

function StoryRow({ p, i, onEnter }: { p: Post; i: number; onEnter: () => void }) {
  const photo = postPhotos[p.t];
  return (
    <Link className="wn-row nw-row" href={p.q ? `#${TQ}` : routes.news} onPointerEnter={onEnter}>
      <span className="wn-rnum">{pad(i + 1)}</span>
      <span className="wn-rthumb">{photo ? <Image src={photo} alt="" fill sizes="88px" /> : <span className={`wn-rph ${placeClass[p.c]}`} />}</span>
      <span className="wn-rmain">
        <span className={`wn-chip ${placeClass[p.c]}`}>{p.q ? `Ten Questions · ${p.c}` : p.c}</span>
        <span className="wn-rtitle">{p.t}</span>
        <span className="nw-by">{`${p.d} · ${p.q ? "See the layout" : "by the Aké team"}`}</span>
      </span>
      <span className="wn-rarrow" aria-hidden="true">
        <Arrow />
      </span>
    </Link>
  );
}

function VideoRow({ p, i }: { p: Post; i: number }) {
  return (
    <a className="nw-vid" href={youtubeChannel} target="_blank" rel="noreferrer">
      <span className="wn-rnum">{pad(i + 1)}</span>
      <span className={`nw-vid-play ${placeClass[p.c]}`} aria-hidden="true">
        <span className="nw-vid-rings">
          <svg viewBox="0 0 300 270">
            <ellipse cx="120" cy="42" rx="58" ry="32" transform="rotate(22 120 42)" strokeWidth="9" stroke="rgba(255,255,255,.5)" fill="none" />
            <ellipse cx="150" cy="112" rx="96" ry="44" transform="rotate(-16 150 112)" strokeWidth="11" stroke="rgba(255,255,255,.3)" fill="none" />
            <ellipse cx="150" cy="200" rx="142" ry="56" strokeWidth="15" stroke="rgba(255,255,255,.18)" fill="none" />
          </svg>
        </span>
        <span className="nw-vid-disc">
          <svg width="18" height="18" viewBox="0 0 22 22">
            <path d="M7 4.5v13L18 11z" fill="currentColor" />
          </svg>
        </span>
        <span className="nw-vid-yt">YouTube video</span>
      </span>
      <span className="wn-rmain">
        <span className={`wn-chip ${placeClass[p.c]}`}>Video · {p.c}</span>
        <span className="wn-rtitle">{p.t}</span>
        <span className="nw-sum">{p.s}</span>
      </span>
      <span className="wn-rdate">{p.d}</span>
      <span className="wn-rarrow" aria-hidden="true">
        <Arrow out />
      </span>
    </a>
  );
}

/* ---------- ten questions ---------- */
function TenQuestions() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light nw-tq" id={TQ} aria-labelledby="nw-tq-t">
      <div className="lg-wrap">
        <SectionHead id="nw-tq-t" eyebrow="News series · Lagos and London" title="Ten Questions: how a post looks" />
        <div className="nw-tq-grid">
          <Reveal className="nw-guest">
            <div className="nw-guest-in">
              <Photo label="Guest portrait" className="nw-portrait" />
              <div className="nw-guest-row">
                <span className="nw-book" aria-hidden="true">
                  <small>Book</small>
                  <b>Guest&apos;s book</b>
                </span>
                <div>
                  <h3>Guest name</h3>
                  <p>One-line bio, the book&apos;s title in italics, and the session they appear in.</p>
                  <PillBtn c={{ label: "Buy the book", soon: true }} />
                </div>
              </div>
            </div>
          </Reveal>
          <Accordion items={tenQuestions.map((q) => ({ q, a: "Short answer, a line or two." }))} />
        </div>
      </div>
    </section>
  );
}

