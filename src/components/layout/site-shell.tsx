"use client";

/*
  Site chrome: a floating glass header (approved menu, Festivals mega-menu,
  London pill, WATCH LIVE, full-screen mobile menu) and the footer slot.
  London pages get `.ldn`, which swaps the accent colours and the logo. The
  menu is the same everywhere (the Lagos menu is the main menu); on London
  pages the Festivals drop-down puts London on the left and Lagos on the right.

  The header compacts once the page scrolls, tucks away while scrolling down
  and comes back on the way up. A pill slides between menu items on hover and
  dropdowns open on hover, focus or click.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SocialIcon } from "@/components/ui/icons";
import { OffscreenPause } from "@/components/layout/offscreen-pause";
import { CartButton, CartDrawer } from "@/components/features/shop/shop-ui";
import { settleHash } from "@/lib/clean-url";
import {
  activeLondonKey,
  activeMenuKey,
  londonMenu,
  isLondon,
  sharedPath,
  menu,
  NEWSLETTER,
  routes,
  socials,
  type MenuItem,
  type MenuLink,
} from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteShell({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const path = usePathname();
  const ldn = isLondon(path);
  // every London page ends on a white newsletter block above the footer
  const ftWhite = ldn;
  // a London copy of a shared page (/london/media…): its Lagos reds turn London blue (About keeps its own two-city colours)
  const shared = sharedPath(path);
  const ldnShared = shared !== path && !shared.startsWith(routes.about);
  // pop-ups render outside .site: the html carries London's colours for them too
  useEffect(() => {
    document.documentElement.classList.toggle("ldn-root", ldn);
  }, [ldn]);
  return (
    <div className={`site${ldn ? " ldn" : ""}${ldnShared ? " ldn-shared" : ""}${path === "/" ? " home" : ""}${ftWhite ? " ft-white" : ""}`}>
      {/* key: a fresh header per page closes any open menu after navigating */}
      <Header key={path} path={path} />
      <main>{children}</main>
      <OffscreenPause path={path} />
      <ScrollTop path={path} />
      <CartDrawer />
      {footer}
    </div>
  );
}

/**
 * A new page opens at its top, wherever the link that led there sat on the
 * page before (Next keeps the scroll when the old position still fits).
 * A link to a section of the new page (/lagos#programme) lands on that
 * section instead, and the hash is then cleared from the address bar.
 * Instant, so the page's smooth scrolling does not glide through the page.
 */
function ScrollTop({ path }: { path: string }) {
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    // the router may set the hash a moment after the page commits
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => settleHash());
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [path]);
  return null;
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
  // London pages carry the London menu; everywhere else the main (Lagos) menu
  const ldn = isLondon(path);
  const items = ldn ? londonMenu : menu;
  const active = ldn ? activeLondonKey(path) : activeMenuKey(path);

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
        <Link className="logo" href={ldn ? routes.london : routes.home} aria-label={ldn ? "Aké London, home" : "Aké Arts & Book Festival, home"}>
          <Image className="la" src="/images/brand/ake-logo.png" alt="Aké Arts & Book Festival" width={248} height={104} preload />
          <Image className="lo" src="/images/brand/ake-london-logo.png" alt="Aké Arts & Book Festival London" width={216} height={104} />
        </Link>

        <nav className="main" aria-label="Main" onPointerLeave={() => setHoverKey(null)}>
          <ul>
            {items.map((m) => {
              const hasPanel = m.kind !== "link";
              const isOpen = openKey === m.key;
              return (
                <li
                  key={m.key}
                  className={hasPanel ? (m.kind === "mega" ? "has mega-li" : "has") : undefined}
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
                          <Panel m={m} ldn={ldn} />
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
          <CartButton active={active === "shop"} />
          {/* London phones: WhatsApp moves into the menu (see 59-mobile-menu-clean.css) */}
          <WhatsAppLink />
          {/* the other festival: London from everywhere else, Lagos from London */}
          {ldn ? (
            <Link className="navlag fx" href={routes.home}>
              Aké Lagos
              <Arrow />
            </Link>
          ) : (
            <Link className="navldn fx" href={routes.london}>
              <span>London</span>3 July 2027
              <Arrow />
            </Link>
          )}
          {/* the ticket is Aké London's: Aké Lagos pages leave it out */}
          {ldn && <TicketLink />}
          {/* {!ldn && <TicketLink />} */}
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
  the list wipes to match it. Festivals: the switchboard (below).
*/
type DropInfo = { desc: string; img: string; icon: "photo" | "play" | "press" | "org" | "hands" | "mail" };
const DROP_INFO: Record<string, DropInfo> = {
  Gallery: { desc: "Photos from the festival", img: "/images/gallery/2026-bookchat-grace.jpg", icon: "photo" },
  "Watch on demand": { desc: "Recorded sessions, free to watch", img: "/images/watch/2026/seeking-sexual-freedom-touched.jpg", icon: "play" },
  "Aké London in pictures": { desc: "Photos from Aké London, after the day", img: "/images/hero/london-2027.jpg", icon: "photo" },
  Press: { desc: "Press release, press pass and press FAQs", img: "/images/gallery/2026-panel-granta-1.jpg", icon: "press" },
  "Press FAQs": { desc: "Questions from the press", img: "/images/gallery/DSC04149.jpg", icon: "press" },
  Tickets: { desc: "Early Bird £50 · Full Day £65 · Word and Song £30", img: "/images/hero/london-2027.jpg", icon: "org" },
  Collaborators: { desc: "Our partners, sponsors and supporters", img: "/images/gallery/collaborators-logos.jpg", icon: "hands" },
  Team: { desc: "The people who make Aké happen", img: "/images/team/lola-shoneyin-portrait.jpg", icon: "hands" },
  "Book Buzz Foundation": { desc: "The non-profit that organises Aké", img: "/images/gallery/2026-panel-state-of-verse-2.jpg", icon: "org" },
  Partners: { desc: "The organisations behind the festival", img: "/images/gallery/2026-panel-granta-2.jpg", icon: "hands" },
  Contact: { desc: "Write to the Aké team", img: "/images/gallery/2026-bookchat-on-close-examination.jpg", icon: "mail" },
  "About the day": { desc: "Saturday 3 July 2027, Gateway House", img: "/images/hero/london-2027.jpg", icon: "org" },
  Programme: { desc: "The day, 09:00 to 21:00", img: "/images/gallery/DSC04384.jpg", icon: "org" },
  FAQs: { desc: "Questions from the press", img: "/images/gallery/DSC04149.jpg", icon: "press" },
  News: { desc: "Stories from the festival", img: "/images/gallery/DSC04384.jpg", icon: "press" },
  "Social media": { desc: "The latest from @akefestival", img: "/images/gallery/IMG_8157.jpg", icon: "photo" },
  "T-shirts": { desc: "Aké festival tees", img: "/images/gallery/IMG_9164.jpg", icon: "hands" },
  "Key holders": { desc: "Aké key holders", img: "/images/gallery/IMG_9195.jpg", icon: "hands" },
  Mugs: { desc: "Aké mugs", img: "/images/gallery/IMG_9196.jpg", icon: "hands" },
  "Water bottles": { desc: "Aké water bottles", img: "/images/gallery/DSC_3230.jpg", icon: "hands" },
  "About Aké Festival": { desc: "Who we are and what we do", img: "/images/gallery/2026-bookchat-ours-where-you-go.jpg", icon: "org" },
  "Contact us": { desc: "Write to the Aké London team", img: "/images/hero/london-2027.jpg", icon: "mail" },
};
const FALLBACK: DropInfo = { desc: "", img: "/images/gallery/2026-bookstore-browsing.jpg", icon: "photo" };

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

function Panel({ m, ldn }: { m: MenuItem; ldn: boolean }) {
  if (m.kind === "mega") return <Switchboard m={m} ldn={ldn} />;
  if (m.kind === "drop") return <DropList m={m} />;
  return null;
}

/*
  Festivals: the switchboard. One wide, short panel instead of two tall
  lists. On the left, the two cities as tickets; hovering or focusing one
  widens it and swaps the board beside it. The board lays that city's links
  in three groups (The festival / Take part / Follow along); sub-links
  (Volunteering, Vendors, Press Pass) ride as chips inside their parent's
  row, so they add no height. A strip along the foot carries the city's key
  date and one action.
*/
type City = "lagos" | "london";
const CITY: Record<City, { note: string; img: string; strip: string; cta: { label: string; href: string } }> = {
  lagos: {
    note: "Every November · Lagos, Nigeria",
    img: "/images/hero/lagos-festival.jpg",
    strip: "14th edition · 19–21 November 2026 · Native Intelligence",
    cta: { label: "Past festivals", href: `${routes.lagos}#past-festivals` },
  },
  london: {
    note: "3 July 2027 · Gateway House, Woolwich",
    img: "/images/hero/london-2027.jpg",
    strip: "Saturday 3 July 2027 · 09:00 to 21:00 · Woolwich",
    cta: { label: "Get tickets", href: routes.londonTickets },
  },
};
const GROUPS: { t: string; labels: string[] }[] = [
  { t: "The festival", labels: ["Theme", "Programme", "Venue", "Guests", "What's On", "Past festivals"] },
  { t: "Take part", labels: ["Apply", "Partners"] },
  { t: "Follow along", labels: ["Media", "News", "Merch"] },
];
type Row = { link: MenuLink; subs: MenuLink[] };

/** a city's links as rows (sub-links folded into their parent), sorted into the three groups */
function board(links: MenuLink[]) {
  const rows: Row[] = [];
  for (const l of links) {
    if (l.sub && rows.length) rows[rows.length - 1].subs.push(l);
    else rows.push({ link: l, subs: [] });
  }
  // the footer strip already offers Past festivals for Lagos, but it stays in the list too
  return GROUPS.map((g, gi) => ({
    t: g.t,
    rows: rows.filter((r) => (g.labels.includes(r.link.label) ? true : gi === GROUPS.length - 1 && !GROUPS.some((x) => x.labels.includes(r.link.label)))),
  })).filter((g) => g.rows.length);
}

function Switchboard({ m, ldn }: { m: Extract<MenuItem, { kind: "mega" }>; ldn: boolean }) {
  const [city, setCity] = useState<City>(ldn ? "london" : "lagos");
  const order: City[] = ldn ? ["london", "lagos"] : ["lagos", "london"];
  const links = { lagos: m.lagos, london: m.london };
  const [head, ...rest] = links[city];
  const c = CITY[city];
  const groups = board(rest);
  // running numbers down the three groups
  const starts = groups.map((_, i) => groups.slice(0, i).reduce((t, g) => t + g.rows.length, 0));
  return (
    <div className={`sb ${city}`}>
      <div className="sb-rail" role="tablist" aria-label="Festivals">
        {order.map((k) => {
          const on = city === k;
          const h = links[k][0];
          return (
            <Link
              key={k}
              href={h.href}
              role="tab"
              aria-selected={on}
              className={`sb-city ${k}${on ? " on" : ""}`}
              onPointerEnter={() => setCity(k)}
              onFocus={() => setCity(k)}
            >
              <span className="sb-city-img" aria-hidden="true">
                <Image src={CITY[k].img} alt="" fill sizes="260px" />
              </span>
              <span className="sb-city-t">
                <b>{h.label}</b>
                <small>{CITY[k].note}</small>
              </span>
              <span className="sb-city-go">
                <Arrow />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="sb-board">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={city}
            className="sb-in"
            role="tabpanel"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12, transition: { duration: 0.14 } }}
            transition={{ duration: 0.32, ease }}
          >
            <div className="sb-groups">
              {groups.map((g, gi) => (
                <div key={g.t} className="sb-group">
                  <p className="sb-gt">{g.t}</p>
                  <ul>
                    {g.rows.map((r, ri) => {
                      const n = starts[gi] + ri + 1;
                      return (
                        <li key={r.link.label}>
                          <Link className="sb-link" href={r.link.href}>
                            <span className="sb-n">{String(n).padStart(2, "0")}</span>
                            <span className="sb-t">{r.link.label}</span>
                            <Arrow />
                          </Link>
                          {r.subs.length > 0 && (
                            <span className="sb-subs">
                              {r.subs.map((s) => (
                                <Link key={s.label} className="sb-chip" href={s.href}>
                                  {s.label}
                                </Link>
                              ))}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="sb-strip">
              <span className="sb-dot" aria-hidden="true" />
              <span className="sb-strip-t">{c.strip}</span>
              <Link className="sb-home" href={head.href}>
                Open {head.label}
              </Link>
              <Link className="sb-cta" href={c.cta.href}>
                {c.cta.label} <Arrow />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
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
              className={l.sub ? "sub" : undefined}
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

/* ------------------------------------------------------------------ */
/* Mobile menu                                                         */
/* ------------------------------------------------------------------ */
type Group = { key: string; label: string; href: string; links: MenuLink[]; tone?: "london" };

/** Flattens the menu into rows; the Festivals mega-menu becomes Lagos and London (London first on London pages). */
function mobileRows(ldn: boolean): Group[] {
  return (ldn ? londonMenu : menu).flatMap((m): Group[] => {
    if (m.kind === "mega") {
      const lagos: Group = { key: "lagos", label: m.lagos[0].label, href: m.lagos[0].href, links: m.lagos.slice(1) };
      const london: Group = { key: "london", label: m.london[0].label, href: m.london[0].href, links: m.london.slice(1), tone: "london" };
      return ldn ? [london, lagos] : [lagos, london];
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
  const ldnPage = isLondon(path);
  const rows = mobileRows(ldnPage);
  const home: Group = { key: "home", label: "Home", href: routes.home, links: [] };
  const groups = ldnPage
    ? (() => {
        // London first with its festival links, then the London menu, then Aké Lagos with its links
        const rest = rows.filter((r) => r.key !== "london" && r.key !== "lagos");
        const lon = rows.find((r) => r.key === "london")!;
        const lag = rows.find((r) => r.key === "lagos")!;
        return [[lon, ...rest.slice(0, 2)], rest.slice(2), [lag]];
      })()
    : [
        [home, ...rows.filter((r) => ["lagos", "london", "review"].includes(r.key))],
        rows.filter((r) => ["media", "news", "shop", "about"].includes(r.key)),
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
                                key={`${l.label}-${li}`}
                                className={l.sub ? "sub" : undefined}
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
              <Image src="/images/hero/london-2027.jpg" alt="" width={88} height={88} sizes="44px" />
              <span>
                <small>New · Aké London</small>
                <b>3 July 2027</b>
                <em>Gateway House, Woolwich</em>
              </span>
              <Arrow />
            </Link>
          </motion.div>

          <motion.div className="mobactions" {...rise(n++)}>
            <Link className="cta fx" href={routes.londonTickets} onClick={close}>
              Get tickets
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
            <Link className="soc fx newsletter" href={NEWSLETTER} onClick={close} aria-label="Newsletter" title="Newsletter">
              <SocialIcon name="Newsletter" size={16} />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}

/** Fade-up with a soft blur clearing, staggered by position. */
function rise(i: number) {
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6, transition: { duration: 0.18 } },
    transition: { delay: 0.12 + i * 0.07, duration: 0.55, ease },
  };
}

/*
  Tickets (Aké London pages only): a solid London-blue ticket (stamp-scalloped ends, round notches over a dotted tear line) that reads "Get your ticket" in white, just outside the menu bar on the right (inside it on smaller screens). It bobs and gives a small wiggle now and
  then; on hover it straightens, grows and a light runs across it.
*/
/* the scallops down each end, and the dots of the tear line */
const TK_EDGE = Array.from({ length: 12 }, (_, k) => 2.5 + k * 5);
const TK_PERF = Array.from({ length: 11 }, (_, k) => 12 + k * 3.6);
function TicketLink() {
  return (
    <Link className="navticket" href={routes.londonTickets} aria-label="Get your ticket for Aké London" title="Get your ticket">
      <svg viewBox="0 0 140 60" aria-hidden="true">
        <defs>
          {/* the ticket's outline: stamp-scalloped ends, a round notch top and bottom over the tear line */}
          <mask id="tk-cut">
            <rect width="140" height="60" fill="#fff" />
            {TK_EDGE.map((y) => (
              <g key={y}>
                <circle cx="0" cy={y} r="2" fill="#000" />
                <circle cx="140" cy={y} r="2" fill="#000" />
              </g>
            ))}
            <circle cx="102" cy="0" r="7.5" fill="#000" />
            <circle cx="102" cy="60" r="7.5" fill="#000" />
            {TK_PERF.map((y) => (
              <circle key={y} cx="102" cy={y} r="1.15" fill="#000" />
            ))}
          </mask>
        </defs>
        <g mask="url(#tk-cut)">
          <rect className="tk-body" width="140" height="60" />
          <rect className="tk-shine" x="-40" y="-10" width="26" height="80" transform="rotate(18 0 0)" />
        </g>
        <path className="tk-star" d="m121 22.4 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8Z" />
        <text className="tk-t1" x="51" y="26" textAnchor="middle">GET YOUR</text>
        <text className="tk-t2" x="51" y="45" textAnchor="middle" textLength="64" lengthAdjust="spacingAndGlyphs">TICKET</text>
      </svg>
    </Link>
  );
}

/* WhatsApp: the green WhatsApp mark beside the cart, straight to Book Buzz Foundation's WhatsApp */
const WHATSAPP = socials.find((s) => s.label === "WhatsApp")?.href ?? "https://wa.me/2348180389525";
function WhatsAppLink() {
  return (
    <a className="navwa" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" title="Chat on WhatsApp">
      <SocialIcon name="WhatsApp" size={24} />
    </a>
  );
}

function Arrow() {
  return (
    <svg className="arr" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
