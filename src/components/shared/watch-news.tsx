"use client";

/*
  Home: Watch on demand and Latest news, on a dark stage.

  On the way in, six white bands cover the first screen of the section and
  pull away to the right, one after another from the top, tied to the
  scroll; all are gone as the section reaches the top of the screen. Both headlines carry the echo from the hero.

  Watch: a large player shows the chosen session. A play disc follows the
  pointer over it, and choosing another session from the list wipes the new
  one in. Playing opens the recording over the page (held still while it
  plays); a session without a recording opens the Aké YouTube channel.

  News: stories as large rows, filtered by place. Over a row, its photo
  floats beside the pointer; on touch screens each row shows it inline.
*/
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { at, postPhotos, posts, routes, sec, sessions, youtubeChannel, type Post, type Session } from "@/lib/site";
import { useScrollLock } from "@/lib/use-scroll-lock";

const ease = [0.22, 1, 0.36, 1] as const;
const BANDS = 6;
const noop = () => () => {};
const pad = (v: number) => String(v).padStart(2, "0");

export function WatchNews() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  // the section's top edge travelling from the bottom of the screen to the top
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });
  return (
    <section ref={ref} className="wn" aria-label="Watch on demand and latest news">
      {!reduce && (
        <div className="wn-shutters" aria-hidden="true">
          {Array.from({ length: BANDS }, (_, i) => (
            <Band key={i} i={i} enter={enter} />
          ))}
        </div>
      )}
      <div className="wn-glow" aria-hidden="true" />
      <Watch />
      <News />
    </section>
  );
}

/* ---------- one white band of the shutter ---------- */
/* The shutter covers the first screen of the section. Each band pulls away
   to the right soon after it comes into view, top band first, and all are
   gone as the section reaches the top of the screen. */
function Band({ i, enter }: { i: number; enter: MotionValue<number> }) {
  const start = 0.06 + (i / BANDS) * 0.78;
  const scaleX = useTransform(enter, [start, Math.min(1, start + 0.3)], [1, 0], {
    clamp: true,
    ease: (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2),
  });
  return <motion.span style={{ scaleX, top: `${(i * 100) / BANDS}%`, height: `calc(${100 / BANDS}% + 1px)` }} />;
}

/* ---------- a headline with the hero's echo ---------- */
function Echo({ id, children, className }: { id?: string; children: string; className?: string }) {
  return (
    <h2 id={id} className={`wn-title ${className ?? ""}`} style={{ "--e1": "#f38a32", "--e2": "#ff6b4a" } as React.CSSProperties}>
      <span className="lv-echo" aria-hidden="true">
        {children}
      </span>
      <span className="lv-echo e2" aria-hidden="true">
        {children}
      </span>
      <span className="wn-crisp">{children}</span>
    </h2>
  );
}

/* ---------- Watch on demand ---------- */
/**
 * The player and its list. `list` swaps what is shown (Media adds the opening ceremony); `bare` drops the heading.
 * `auto` (ms) steps to the next session on its own while the player is on screen; choosing one restarts the count,
 * and it waits while the pointer is over the player or list, or a recording is open.
 */
export function Watch({ list = sessions, bare = false, auto }: { list?: Session[]; bare?: boolean; auto?: number } = {}) {
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState<Session | null>(null);
  const s = list[cur];
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.35 });
  const [held, setHeld] = useState(false);
  const running = !!auto && seen && !held && !playing && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      setDir(1);
      setCur((c) => (c + 1) % list.length);
    }, auto);
    return () => window.clearTimeout(t);
  }, [running, cur, auto, list.length]);

  const choose = (i: number) => {
    if (i === cur) return;
    setDir(i > cur ? 1 : -1);
    setCur(i);
  };
  const play = (x: Session) => {
    if (x.yt) setPlaying(x);
    else window.open(youtubeChannel, "_blank", "noopener,noreferrer");
  };

  // the play disc follows the pointer over the player, and settles back in the middle
  const card = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const dx = useSpring(mx, { stiffness: 180, damping: 20, mass: 0.6 });
  const dy = useSpring(my, { stiffness: 180, damping: 20, mass: 0.6 });

  return (
    <div className="wn-block">
      {!bare && (
      <div className="wn-head">
        <div>
          <p className="wn-eyebrow">
            <span>Aké on demand</span>
          </p>
          <Echo id="wn-watch">Watch on demand</Echo>
        </div>
        <div className="wn-headside">
          <p>Latest session from the Aké YouTube channel</p>
          <div className="wn-links">
            <Link className="wn-btn fx" href={at(routes.media, sec.media.onDemand)}>
              All recordings <Arrow />
            </Link>
            <a className="wn-btn ghost fx" href={youtubeChannel} target="_blank" rel="noreferrer">
              YouTube channel <Arrow out />
            </a>
          </div>
        </div>
      </div>
      )}

      <div
        ref={box}
        className={`wn-watch${auto ? " auto" : ""}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
      >
        {/* the player */}
        <button
          ref={card}
          type="button"
          className="wn-player"
          aria-label={s.yt ? `Play: ${s.title}` : `${s.title}: watch on the Aké YouTube channel`}
          onClick={() => play(s)}
          onPointerMove={(e) => {
            const r = card.current?.getBoundingClientRect();
            if (!r) return;
            mx.set(e.clientX - r.left - r.width / 2);
            my.set(e.clientY - r.top - r.height / 2);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <AnimatePresence initial={false} custom={dir}>
            <motion.span
              key={s.id}
              className="wn-shot"
              custom={dir}
              variants={{
                in: (d: number) => ({ clipPath: d > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }),
                on: { zIndex: 2, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } },
              }}
              initial="in"
              animate="on"
              // the old picture stays put under the wipe, then goes once the new one covers it
              exit={{ zIndex: 1, opacity: 0, transition: { opacity: { delay: 0.85, duration: 0.01 } } }}
            >
              <Image src={s.thumb} alt="" fill sizes="(min-width: 1100px) 60vw, 100vw" quality={92} loading="eager" />
            </motion.span>
          </AnimatePresence>
          {/* every session's large image, loaded but unseen, so choosing one wipes in at once */}
          <span className="wn-warm" aria-hidden="true">
            {list.map((x) => (
              <Image key={x.id} src={x.thumb} alt="" fill sizes="(min-width: 1100px) 60vw, 100vw" quality={92} loading="eager" />
            ))}
          </span>
          <span className="wn-shade" aria-hidden="true" />
          <motion.span className="wn-disc" style={{ x: dx, y: dy }} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 22 22">
              <path d="M7 4.5v13L18 11z" fill="currentColor" />
            </svg>
            <em>{s.yt ? "Play" : "Watch on YouTube"}</em>
          </motion.span>
          <span className="wn-caption">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={s.id}
                className="wn-caption-in"
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease, delay: 0.25 } }}
                exit={{ opacity: 0, y: -8, filter: "blur(6px)", transition: { duration: 0.2 } }}
              >
                <span className="wn-kind">{s.kind}</span>
                <span className="wn-ptitle">{s.title}</span>
                <span className="wn-people">{s.people}</span>
              </motion.span>
            </AnimatePresence>
          </span>
        </button>

        {/* the list */}
        <ol className="wn-list" aria-label="Sessions">
          {list.map((x, i) => (
            <li key={x.id}>
              <button
                type="button"
                className={`wn-item${i === cur ? " on" : ""}`}
                aria-pressed={i === cur}
                onClick={() => choose(i)}
                onDoubleClick={() => play(x)}
              >
                {i === cur && <motion.span layoutId="wn-active" className="wn-itembg" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                {/* the count to the next session, drawn along the active row */}
                {i === cur && running && <span key={cur} className="wn-count" style={{ animationDuration: `${auto}ms` }} aria-hidden="true" />}
                <span className="wn-num">{pad(i + 1)}</span>
                <span className="wn-thumb">
                  <Image src={x.thumb} alt="" fill sizes="120px" />
                </span>
                <span className="wn-itext">
                  <span className="wn-ikind">{x.kind}</span>
                  <span className="wn-ititle">{x.title}</span>
                  <span className="wn-iwhen">{x.when}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <Lightbox session={playing} onClose={() => setPlaying(null)} />
    </div>
  );
}

/* ---------- the recording, over the page ---------- */
function Lightbox({ session, onClose }: { session: Session | null; onClose: () => void }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const open = session !== null;
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {session && (
        <motion.div
          key="lb"
          className="wn-lb"
          role="dialog"
          aria-modal="true"
          aria-label={session.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
          onClick={onClose}
        >
          <motion.div
            className="wn-lb-frame"
            initial={{ scale: 0.92, y: 30, clipPath: "inset(10% 10% 10% 10% round 24px)" }}
            animate={{ scale: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 20px)", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
            exit={{ scale: 0.95, y: 20, opacity: 0, transition: { duration: 0.3 } }}
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${session.yt}?autoplay=1&rel=0&modestbranding=1`}
              title={session.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </motion.div>
          <motion.div
            className="wn-lb-bar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.4, ease } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="wn-kind">{session.kind}</span>
              <p>{session.title}</p>
            </div>
            <button type="button" className="wn-close fx" onClick={onClose} autoFocus>
              Close
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ---------- Latest news ---------- */
type Place = "All" | Post["c"];
const PLACES: Place[] = ["All", "Lagos", "London", "Aké Review"];
const placeClass: Record<Post["c"], string> = { Lagos: "lg", London: "ld", "Aké Review": "rv" };

function News() {
  const [place, setPlace] = useState<Place>("All");
  const stories = posts.filter((p) => !p.v);
  const list = stories.filter((p) => place === "All" || p.c === place).slice(0, 5);

  // the floating photo: follows the pointer over the list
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
    <div className="wn-block wn-newsblock">
      <div className="wn-head">
        <div>
          <p className="wn-eyebrow">
            <span>From the festival</span>
          </p>
          <Echo id="wn-news">Latest news</Echo>
        </div>
        <div className="wn-headside">
          <div className="wn-tabs" role="group" aria-label="Filter news">
            {PLACES.map((k) => (
              <button key={k} type="button" aria-pressed={place === k} onClick={() => setPlace(k)}>
                {place === k && <motion.i layoutId="wn-tab" className="wn-tabpill" transition={{ type: "spring", stiffness: 320, damping: 28 }} />}
                <span>{k}</span>
              </button>
            ))}
          </div>
          <Link className="wn-btn ghost fx" href={routes.news}>
            All news <Arrow />
          </Link>
        </div>
      </div>

      <div ref={box} className="wn-news" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        <ul className="wn-rows">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => {
              const href = p.q ? at(routes.news, sec.news.tenQuestions) : routes.news;
              const photo = postPhotos[p.t];
              return (
                <motion.li
                  key={p.t}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: i * 0.05 } }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                >
                  <Link className="wn-row" href={href} onPointerEnter={() => setHover(p)}>
                    <span className="wn-rnum">{pad(i + 1)}</span>
                    <span className="wn-rthumb">
                      {photo ? <Image src={photo} alt="" fill sizes="88px" /> : <span className={`wn-rph ${placeClass[p.c]}`} />}
                    </span>
                    <span className="wn-rmain">
                      <span className={`wn-chip ${placeClass[p.c]}`}>{p.q ? `Ten Questions · ${p.c}` : p.c}</span>
                      <span className="wn-rtitle">{p.t}</span>
                    </span>
                    <span className="wn-rdate">{`${p.d} · ${p.q ? "See the layout" : "by the Aké team"}`}</span>
                    <span className="wn-rarrow" aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        {/* the photo that floats beside the pointer (pointer screens only) */}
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
    </div>
  );
}

function Arrow({ out }: { out?: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" style={out ? { transform: "rotate(-45deg)" } : undefined}>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
