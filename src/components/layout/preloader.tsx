"use client";

/*
  Preloader: the Aké logo, built in front of the visitor on a plain white page
  (after a reference video the owner shared, 2026-12-18).

  1. "Welcome to" types itself in at the centre, every word growing a letter
     at a time at once (the reference's "G&G → GLITCH&GRIT"), then lifts.
  2. The logo's three rings arrive one after the other, bottom to top, in the
     logo's own colours: each drops onto the stack, drawing its line as it
     settles.
  3. "AKÉ" and "ARTS & BOOK FESTIVAL" type themselves in beside the rings,
     large, justified to one width as in the logo.
  4. The whole mark shrinks to logo size, then "LONDON" types in underneath,
     in the logo's navy, so every visitor sees the festival is in London too
     (the owner's call, 2026-12-18: on every page, not just London's).
  5. The white page splits down the middle: the left half pulls up, the right
     half pulls down a beat later, cutting the logo cleanly as they go, and the
     hero is there beneath.

  The logo is drawn, not an image: rings are SVG ellipses measured from the
  logo files, the words are live text.

  When it plays: on a visitor's first page of the session, whatever page that
  is, and every time they come to the landing page: by a link from another
  page, by the back button, or by clicking a link to it (the logo) while
  already there. Arriving from another page, it covers the landing page in
  the same render, so the page never flashes first. Anywhere else it stays
  away: an inline script in the layout hides it before the first paint
  (html.pl-skip), so it never flashes.

  No per-frame JS: every move, the exit included, is a CSS animation timed
  from the constants below (passed down as delays), on transform, opacity,
  and the rings' small stroke. React only reads the exit's timing back, to
  release the hero and unmount.

  Only one logo animates: it floats above the white page. The two halves
  each hold a still, finished copy (no animations, so no cost), hidden until
  the exit; at that instant the live logo hides and the still copies show,
  identical to the pixel, and each half's copy slides against its half so the
  logo stays put while the moving edge cuts it.
*/
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useApp } from "@/components/layout/providers";

/** the timeline, in seconds from the first paint */
const T = {
  welcome: 0.15, // "Welcome to" starts typing
  welcomeTick: 0.06, // a letter per word, every tick
  lift: 0.8, // "Welcome to" lifts to its place over the logo
  rings: [0.95, 1.2, 1.45], // brown, red, orange
  ake: 1.75,
  akeTick: 0.09,
  tag: 1.9,
  tagTick: 0.05,
  shrink: 2.55, // the mark shrinks to logo size (0.75s)
  city: 3.05, // "LONDON" types in
  cityTick: 0.07,
  /** the page splits open */
  out: 3.85,
  /** the exit: each half's move (--pl-wipe in the CSS), and the right half's lag behind the left */
  wipe: 0.85,
  lag: 0.12,
};

/** the rings, measured off the logo (logo pixels; the SVG's viewBox is 18 48 212 234) */
const RINGS = [
  { k: "brown", cx: 123.5, cy: 227.5, rx: 95.5, ry: 43.5, rot: -2, w: 12 },
  { k: "red", cx: 122.5, cy: 142.5, rx: 64, ry: 26, rot: -18, w: 8 },
  { k: "orange", cx: 103.5, cy: 82.5, rx: 39, ry: 23, rot: 22, w: 6 },
] as const;

/** sessionStorage key: the preloader has played in this session */
export const PL_SEEN = "ake-pl";

export function Preloader() {
  const { setReady } = useApp();
  const path = usePathname();
  const [phase, setPhase] = useState<"load" | "gone">("load");
  const box = useRef<HTMLDivElement>(null);
  /** bumps every time the visitor (re)arrives on the landing page */
  const [run, setRun] = useState(0);
  const [prev, setPrev] = useState<string | null>(null);
  /** had this session already seen the preloader when the page loaded? */
  const seenAtLoad = useRef<boolean | null>(null);

  // arriving on the landing page from another page: cover it in this same
  // render, so the page never shows for a frame before the preloader
  if (prev !== path) {
    setPrev(path);
    if (path === "/" && prev !== null && prev !== "/") {
      setPhase("load");
      setRun((r) => r + 1);
    }
  }

  // a link to the landing page clicked while already on it (the logo, Home): play it again
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // (next/link has already called preventDefault on its own clicks, so that isn't checked)
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank") return;
      const to = new URL(a.href, location.href);
      if (to.origin === location.origin && to.pathname === "/" && !to.hash && location.pathname === "/") {
        window.scrollTo(0, 0);
        setPhase("load");
        setRun((r) => r + 1);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // before paint: decide whether it plays, hold the hero back, then follow the exit
  useLayoutEffect(() => {
    const root = document.documentElement;
    // read once per page load (React may run this effect twice on mount)
    if (seenAtLoad.current === null) {
      seenAtLoad.current = false;
      try {
        seenAtLoad.current = !!sessionStorage.getItem(PL_SEEN);
        sessionStorage.setItem(PL_SEEN, "1");
      } catch {}
    }
    const seen = seenAtLoad.current;
    // a later page of the visit that isn't the landing page: no preloader
    if (run === 0 && seen && path !== "/") {
      setPhase("gone");
      setReady(true);
      return;
    }
    root.classList.remove("pl-skip");
    setReady(false);

    // The whole show runs on the CSS clock, which starts at the first paint
    // (before React wakes up on a first visit). Read the exit off it, so the
    // hero is released and the preloader removed exactly as the halves part.
    let live = true;
    const timers: number[] = [];
    const halves = [...(box.current?.querySelectorAll<HTMLElement>(".pl-half") ?? [])];
    const anims = halves.flatMap((h) => h.getAnimations?.() ?? []);
    const done = () => live && setPhase("gone");
    if (anims.length) {
      const t = anims[0].effect?.getComputedTiming();
      const elapsed = Number(anims[0].currentTime ?? 0);
      const toExit = Math.max(0, Number(t?.delay ?? 0) - elapsed);
      timers.push(window.setTimeout(() => setReady(true), toExit + 150));
      Promise.all(anims.map((a) => a.finished)).then(done, () => {});
    } else {
      // no Web Animations API: fall back to the timeline's own numbers
      const out = T.out * 1000;
      timers.push(window.setTimeout(() => setReady(true), out + 150));
      timers.push(window.setTimeout(done, out + (T.wipe + T.lag) * 1000 + 100));
    }
    return () => {
      live = false;
      timers.forEach(window.clearTimeout);
    };
    // runs once on the first page, then again on every arrival at the landing page
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "gone") return null;

  return (
    <div key={run} ref={box} className="pl" role="status" aria-label="Welcome to Aké Arts & Book Festival London">
      {/* the white page, in two halves that part at the end; each holds a still logo for the cut */}
      <div className="pl-half l" aria-hidden="true" style={{ animationDelay: `${T.out}s` }}>
        <div className="pl-stage" style={{ animationDelay: `${T.out}s` }}>
          <Logo still />
        </div>
      </div>
      <div className="pl-half r" aria-hidden="true" style={{ animationDelay: `${T.out + T.lag}s` }}>
        <div className="pl-stage" style={{ animationDelay: `${T.out + T.lag}s` }}>
          <Logo still />
        </div>
      </div>
      {/* the one logo that builds itself, over the page until the exit */}
      <div className="pl-live" aria-hidden="true" style={{ animationDelay: `${T.out}s` }}>
        <Logo />
      </div>
    </div>
  );
}

/**
 * "Welcome to", the rings and the words, each on its own clock; or, `still`,
 * the finished logo with no animations, shown from the exit on.
 */
function Logo({ still }: { still?: boolean }) {
  const at = (s: number) => (still ? undefined : { animationDelay: `${s}s` });
  return (
    <div
      className={`pl-logo${still ? " still" : ""}`}
      style={(still ? { animationDelay: `${T.out}s` } : { "--shrink-at": `${T.shrink}s` }) as React.CSSProperties}
    >
      <p className="pl-welcome" style={at(T.lift)}>
        <Typed text="Welcome to" at={T.welcome} tick={T.welcomeTick} still={still} />
      </p>
      <div className="pl-mark">
        {RINGS.map((r, i) => (
          <svg
            key={r.k}
            className={`pl-ring ${r.k}`}
            viewBox="18 48 212 234"
            style={
              {
                ...at(T.rings[i]),
                transformOrigin: `${((r.cx - 18) / 212) * 100}% ${((r.cy - 48) / 234) * 100}%`,
                "--tilt": `${r.rot > 0 ? -10 : 10}deg`,
              } as React.CSSProperties
            }
          >
            <ellipse
              cx={r.cx}
              cy={r.cy}
              rx={r.rx}
              ry={r.ry}
              strokeWidth={r.w}
              transform={`rotate(${r.rot} ${r.cx} ${r.cy})`}
              pathLength={100}
              style={at(T.rings[i])}
            />
          </svg>
        ))}
        <div className="pl-type">
          <p className="pl-line ake">
            <Typed text="AKÉ" at={T.ake} tick={T.akeTick} still={still} />
          </p>
          <p className="pl-line tag">
            <Typed text="ARTS & BOOK FESTIVAL" at={T.tag} tick={T.tagTick} still={still} />
          </p>
          <p className="pl-line city">
            <Typed text="LONDON" at={T.city} tick={T.cityTick} still={still} />
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Text that types itself in the reference's way: every word shows its first
 * letter together, then each grows by a letter per tick. Letters hold their
 * places from the start (only their opacity changes, on the compositor), so
 * nothing reflows and a busy main thread can't make the typing stutter.
 */
function Typed({ text, at, tick, still }: { text: string; at: number; tick: number; still?: boolean }) {
  return text.split(" ").map((word, w) => (
    <span key={w} className="pl-word">
      {w > 0 && <span className="pl-sp" />}
      {[...word].map((ch, i) => (
        <span key={i} className="pl-ch" style={still ? undefined : { animationDelay: `${(at + i * tick).toFixed(3)}s` }}>
          {ch}
        </span>
      ))}
    </span>
  ));
}
