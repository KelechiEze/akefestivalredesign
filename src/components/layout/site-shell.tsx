"use client";

/*
  Site chrome: a floating glass header (approved menu, Festivals mega-menu,
  London pill, WATCH LIVE, full-screen mobile menu) and the footer slot.
  London pages get `.ldn`, which swaps the accent colours and the logo, and
  their header carries the London menu instead: Festivals, then the London
  pages, Watch live and tickets.

  The header compacts once the page scrolls, tucks away while scrolling down
  and comes back on the way up. A pill slides between menu items on hover and
  dropdowns open on hover, focus or click.
*/
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SocialIcon } from "@/components/ui/icons";
import { OffscreenPause } from "@/components/layout/offscreen-pause";
import {
  activeMenuKey,
  isLondon,
  londonSubnav,
  menu,
  NEWSLETTER,
  routes,
  socials,
  watchLiveHref,
  type MenuItem,
  type MenuLink,
} from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

/* the London header: the Festivals mega-menu, then each London page */
const londonMenu: MenuItem[] = [
  ...menu.filter((m) => m.key === "festivals"),
  ...londonSubnav.map((l): MenuItem => ({ kind: "link", key: l.href, label: l.label, href: l.href })),
];

export function SiteShell({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const path = usePathname();
  const ldn = isLondon(path);
  // every London page ends on a white newsletter block above the footer
  const ftWhite = ldn;
  return (
    <div className={`site${ldn ? " ldn" : ""}${path === "/" ? " home" : ""}${ftWhite ? " ft-white" : ""}`}>
      {/* key: a fresh header per page closes any open menu after navigating */}
      <Header key={path} path={path} />
      <main>{children}</main>
      <OffscreenPause path={path} />
      {footer}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */
function Header({ path }: { path: string }) {
  const [mobOpen, setMobOpen] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // London pages get their own menu: Festivals, then the London pages
  const ldn = isLondon(path);
  const items = ldn ? londonMenu : menu;
  const active = ldn ? path : activeMenuKey(path);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    // tuck away on the way down, return on the way up (never with a menu open)
    if (y > 320 && y > prev + 4 && !openKey && !mobOpen) setHidden(true);
    else if (y < prev - 4 || y < 320) setHidden(false);
  });

  // Escape closes whatever is open; the mobile menu locks page scroll.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenKey(null);
        setMobOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("navlock", mobOpen);
    return () => root.classList.remove("navlock");
  }, [mobOpen]);

  const openNow = (k: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenKey(k);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenKey(null), 140);
  };

  return (
    <header className={`bar${scrolled ? " scrolled" : ""}${mobOpen ? " open" : ""}`}>
      <motion.div
        className="shell wrap"
        animate={{ y: hidden ? "-170%" : "0%" }}
        transition={{ duration: 0.35, ease }}
      >
        <Link className="logo" href={routes.home} aria-label="Aké Arts & Book Festival, home">
          <Image className="la" src="/images/brand/ake-logo.png" alt="Aké Arts & Book Festival" width={451} height={180} preload />
          <Image className="lo" src="/images/brand/ake-london-logo.png" alt="Aké Arts & Book Festival London" width={420} height={240} />
        </Link>

        <nav className="main" aria-label="Main" onPointerLeave={() => setHoverKey(null)}>
          <ul>
            {items.map((m) => {
              const hasPanel = m.kind !== "link";
              const isOpen = openKey === m.key;
              return (
                <li
                  key={m.key}
                  className={hasPanel ? "has" : undefined}
                  onPointerEnter={() => {
                    setHoverKey(m.key);
                    if (hasPanel) openNow(m.key);
                    else setOpenKey(null);
                  }}
                  onPointerLeave={hasPanel ? closeSoon : undefined}
                  onFocus={hasPanel ? () => openNow(m.key) : undefined}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) closeSoon();
                  }}
                >
                  {(hoverKey ?? (openKey || active)) === m.key && (
                    <motion.span
                      layoutId="navpill"
                      className="pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Link
                    href={m.href}
                    className={active === m.key ? "on" : undefined}
                    aria-current={active === m.key ? "page" : undefined}
                  >
                    {m.label}
                  </Link>
                  {hasPanel && (
                    <button
                      type="button"
                      className={`caret${isOpen ? " up" : ""}`}
                      aria-expanded={isOpen}
                      aria-label={`${m.label} menu`}
                      onClick={() => (isOpen ? setOpenKey(null) : openNow(m.key))}
                    />
                  )}
                  <AnimatePresence>
                    {isOpen && hasPanel && (
                      <div className={`drop ${m.kind === "drop" ? "list" : "mega"}`}>
                        <motion.div
                          className="dpanel"
                          initial={{ opacity: 0, y: -8, clipPath: "inset(0% 0% 100% 0% round 24px)" }}
                          animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
                          exit={{ opacity: 0, y: -6, clipPath: "inset(0% 0% 40% 0% round 24px)", transition: { duration: 0.18 } }}
                          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                        >
                          <Panel m={m} />
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="actions">
          <Link className="navlive fx" href={watchLiveHref}>
            <i />
            Watch live
          </Link>
          {/* the other festival: London from everywhere else, Lagos from London */}
          {ldn ? (
            <Link className="navlag fx" href={routes.lagos}>
              Aké Lagos
              <Arrow />
            </Link>
          ) : (
            <Link className="navldn fx" href={routes.london}>
              <span>London</span>3 July 2027
              <Arrow />
            </Link>
          )}
          <Link className="cta fx" href={routes.londonTickets}>
            Early bird tickets
            <Arrow />
          </Link>
          <button
            className="menubtn"
            type="button"
            aria-expanded={mobOpen}
            aria-controls="mob"
            aria-label={mobOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>{mobOpen && <MobileMenu close={() => setMobOpen(false)} active={active} path={path} />}</AnimatePresence>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop dropdown panels                                             */
/* ------------------------------------------------------------------ */
/*
  The panels sit on a dark gradient and unfold downward from the menu bar.
  Media and About Us: each link has an icon and a line about it; a soft
  highlight slides to the link under the pointer, and a photo preview beside
  the list wipes to match it. Festivals: Lagos and London side by side, each
  under a photo banner in its own colour, with the same sliding highlight.
*/
type DropInfo = { desc: string; img: string; icon: "photo" | "play" | "press" | "org" | "hands" | "mail" };
const DROP_INFO: Record<string, DropInfo> = {
  Gallery: { desc: "Photos from the festival", img: "/images/gallery/DSC05161.jpg", icon: "photo" },
  "Watch on demand": { desc: "Recorded sessions, free to watch", img: "/images/watch/seeking_sexual_freedom.webp", icon: "play" },
  Press: { desc: "Releases, logos, photos and press passes", img: "/images/gallery/DSC04149.jpg", icon: "press" },
  "Book Buzz Foundation": { desc: "The non-profit that organises Aké", img: "/images/gallery/DSC04137.jpg", icon: "org" },
  Partners: { desc: "The organisations behind the festival", img: "/images/gallery/DSC_2830.jpg", icon: "hands" },
  Contact: { desc: "Write to the Aké team", img: "/images/gallery/IMG_9144.jpg", icon: "mail" },
};
const FALLBACK: DropInfo = { desc: "", img: "/images/gallery/DSC_2969.jpg", icon: "photo" };

function DropIcon({ name }: { name: DropInfo["icon"] }) {
  const p = {
    photo: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <circle cx="9" cy="10" r="1.8" />
        <path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" />
      </>
    ),
    play: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m10.5 9.5 4 2.5-4 2.5Z" />
      </>
    ),
    press: (
      <>
        <path d="M5 4h11l3 3v13H5Z" />
        <path d="M8 10h8M8 13.5h8M8 17h5" />
      </>
    ),
    org: (
      <>
        <path d="M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10" />
        <path d="m3 9 9-5 9 5Z" />
      </>
    ),
    hands: (
      <>
        <path d="M7 12.5 10.5 9a2 2 0 0 1 2.8 0l3.7 3.7" />
        <path d="m3 11 4 4 3 3a2 2 0 0 0 2.8 0l5.2-5.2L21 10" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </>
    ),
  }[name];
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p}
    </svg>
  );
}

function Panel({ m }: { m: MenuItem }) {
  if (m.kind === "mega") {
    return (
      <>
        <PanelColumn links={m.lagos} tone="lagos" note="Every November · Lagos, Nigeria" img="/images/hero/lagos.png" />
        <PanelColumn links={m.london} tone="london" note="3 July 2027 · Gateway House, Woolwich" img="/images/hero/london.png" />
      </>
    );
  }
  if (m.kind === "drop") return <DropList m={m} />;
  return null;
}

function DropList({ m }: { m: Extract<MenuItem, { kind: "drop" }> }) {
  const [cur, setCur] = useState(0);
  const info = DROP_INFO[m.links[cur]?.label] ?? FALLBACK;
  return (
    <div className="dd">
      <ul onPointerLeave={() => setCur(0)}>
        {m.links.map((l, i) => {
          const d = DROP_INFO[l.label] ?? FALLBACK;
          return (
            <motion.li
              key={l.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.05, duration: 0.35, ease }}
            >
              <Link href={l.href} onPointerEnter={() => setCur(i)} onFocus={() => setCur(i)} className={cur === i ? "on" : undefined}>
                {cur === i && <motion.span layoutId={`dd-hl-${m.key}`} className="dd-hl" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className="dd-ic">
                  <DropIcon name={d.icon} />
                </span>
                <span className="dd-t">
                  <b>{l.label}</b>
                  {d.desc && <small>{d.desc}</small>}
                </span>
                <Arrow />
              </Link>
            </motion.li>
          );
        })}
      </ul>
      <Link className="dd-preview" href={m.links[cur]?.href ?? m.href} tabIndex={-1} aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={info.img}
            className="dd-img"
            initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.12 }}
            animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.25 } }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image src={info.img} alt="" fill sizes="220px" />
          </motion.span>
        </AnimatePresence>
        <span className="dd-cap">
          <small>{m.label}</small>
          {m.links[cur]?.label}
        </span>
      </Link>
    </div>
  );
}

function PanelColumn({ links, tone, note, img }: { links: MenuLink[]; tone: "lagos" | "london"; note: string; img: string }) {
  const [head, ...rest] = links;
  const [cur, setCur] = useState<number | null>(null);
  return (
    <div className={`col ${tone}`}>
      <Link href={head.href} className="mh">
        <span className="mh-img" aria-hidden="true">
          <Image src={img} alt="" fill sizes="300px" />
        </span>
        <span className="mh-t">
          {head.label}
          <small>{note}</small>
        </span>
        <span className="mh-go">
          <Arrow />
        </span>
      </Link>
      <ul onPointerLeave={() => setCur(null)}>
        {rest.map((l, i) => (
          <motion.li
            key={l.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.03, duration: 0.3, ease }}
          >
            <Link href={l.href} onPointerEnter={() => setCur(i)} onFocus={() => setCur(i)}>
              {cur === i && <motion.span layoutId={`mm-hl-${tone}`} className="mm-hl" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              <span className="mm-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="mm-t">{l.label}</span>
              <Arrow />
            </Link>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile menu                                                         */
/* ------------------------------------------------------------------ */
type Group = { key: string; label: string; href: string; links: MenuLink[]; tone?: "london" };

/** Flattens the menu into rows; the Festivals mega-menu becomes Lagos and London. */
function mobileRows(): Group[] {
  return menu.flatMap((m): Group[] => {
    if (m.kind === "mega") {
      return [
        { key: "lagos", label: m.lagos[0].label, href: m.lagos[0].href, links: m.lagos.slice(1) },
        { key: "london", label: m.london[0].label, href: m.london[0].href, links: m.london.slice(1), tone: "london" },
      ];
    }
    return [{ key: m.key, label: m.label, href: m.href, links: m.kind === "drop" ? m.links : [] }];
  });
}

/** the floating bar's height on phones: the sheet grows from, and folds back into, it */
const SHELL_H = 48;
const sheetSpring = { type: "spring", stiffness: 260, damping: 32, mass: 0.9 } as const;

/*
  Mobile menu: the floating bar grows down into a frosted sheet (a spring on
  its height, so it reads as one surface expanding), while the page behind
  blurs and dims. Inside, iOS-style grouped lists at 16px; rows with links
  beneath open in place with a turning chevron. Rows fade up in sequence.
  Tap outside, the close button or Escape to close; the sheet folds back up.
*/
function MobileMenu({ close, active, path }: { close: () => void; active: string; path: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const rows = mobileRows();
  const home: Group = { key: "home", label: "Home", href: routes.home, links: [] };
  const groups = [
    [home, ...rows.filter((r) => ["lagos", "london", "review"].includes(r.key))],
    rows.filter((r) => ["media", "news", "about"].includes(r.key)),
  ];
  const isOn = (g: Group) =>
    g.key === "home" ? path === routes.home : g.key === "lagos" ? path === routes.lagos : g.key === "london" ? isLondon(path) : active === g.key;

  let n = 0; // running index for the stagger
  return (
    <>
      <motion.div
        className="mobveil"
        aria-hidden="true"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
        transition={{ duration: 0.4 }}
      />
      <motion.div
        className="mob"
        id="mob"
        initial={{ height: SHELL_H }}
        animate={{ height: "auto" }}
        exit={{ height: SHELL_H, transition: { duration: 0.42, ease: [0.4, 0, 0.2, 1] } }}
        transition={sheetSpring}
      >
        <div className="mobscroll">
          <nav aria-label="Mobile">
            {groups.map((list, gi) => (
              <motion.ul key={gi} className="mobgroup" {...rise(n++)}>
                {list.map((g) => {
                  const open = expanded === g.key;
                  const on = isOn(g);
                  return (
                    <li key={g.key} className={`${g.tone ?? ""}${on ? " on" : ""}${open ? " open" : ""}`}>
                      <div className="mobrow">
                        <Link href={g.href} onClick={close} aria-current={on ? "page" : undefined}>
                          {on && <i className="dot" aria-hidden="true" />}
                          {g.label}
                        </Link>
                        {g.links.length > 0 && (
                          <button
                            type="button"
                            className="chev"
                            aria-expanded={open}
                            aria-label={`${g.label}: show links`}
                            onClick={() => setExpanded(open ? null : g.key)}
                          >
                            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                              <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.ul
                            className="mobsubs"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ height: { type: "spring", stiffness: 320, damping: 34 }, opacity: { duration: 0.25 } }}
                          >
                            {g.links.map((l, li) => (
                              <motion.li
                                key={l.label}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.04 + li * 0.03, duration: 0.3, ease }}
                              >
                                <Link href={l.href} onClick={close}>
                                  {l.label}
                                </Link>
                              </motion.li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </motion.ul>
            ))}
          </nav>

          {/* London feature card */}
          <motion.div {...rise(n++)}>
            <Link href={routes.london} onClick={close} className="mobfeature">
              <Image src="/images/hero/london.png" alt="" width={88} height={88} sizes="44px" />
              <span>
                <small>New · Aké London</small>
                <b>3 July 2027</b>
                <em>Gateway House, Woolwich</em>
              </span>
              <Arrow />
            </Link>
          </motion.div>

          <motion.div className="mobactions" {...rise(n++)}>
            <Link className="moblive fx" href={watchLiveHref} onClick={close}>
              <i />
              Watch live
            </Link>
            <Link className="cta fx" href={routes.londonTickets} onClick={close}>
              Early bird tickets
              <Arrow />
            </Link>
          </motion.div>

          <motion.div className="mobsoc" {...rise(n++)}>
            {socials.map((s) => (
              <a
                key={s.label}
                className={`soc fx ${s.label.toLowerCase()}`}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Aké on ${s.label}`}
                title={s.label}
              >
                <SocialIcon name={s.label} size={16} />
              </a>
            ))}
            <a className="soc fx newsletter" href={NEWSLETTER} onClick={close} aria-label="Newsletter" title="Newsletter">
              <SocialIcon name="Newsletter" size={16} />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}

/** Fade-up with a soft blur clearing, staggered by position. */
function rise(i: number) {
  return {
    initial: { opacity: 0, y: 14, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: { opacity: 0, y: -6, filter: "blur(4px)", transition: { duration: 0.18 } },
    transition: { delay: 0.12 + i * 0.07, duration: 0.55, ease },
  };
}

function Arrow() {
  return (
    <svg className="arr" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
