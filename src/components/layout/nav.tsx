"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { festival, nav, socials, watchLive, type NavChild, type NavItem } from "@/lib/content";
import { useApp } from "@/components/layout/providers";
import { EASE } from "@/components/ui/motion-kit";
import { Fb, Ig, Xi } from "@/components/ui/icons";

const DOTS = ["#B53A2F", "#F0782F", "#D68C37"];

/**
 * Shared click behaviour for every menu link:
 *  - on the home page, items with an `anchor` scroll to that section;
 *  - otherwise internal paths navigate client-side to their route (src/app/...).
 */
function useNavigate(close: () => void) {
  const { scrollTo } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  return (e: React.MouseEvent, item: NavChild | NavItem) => {
    if ("whatsOn" in item && item.whatsOn) {
      window.dispatchEvent(new CustomEvent("ake:whats-on", { detail: item.label }));
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let "open in new tab" work
    if (item.anchor && pathname === "/" && document.querySelector(item.anchor)) {
      e.preventDefault();
      close();
      scrollTo(item.anchor);
    } else if (item.href === "#") {
      e.preventDefault();
    } else if (item.href.startsWith("/")) {
      e.preventDefault();
      close();
      router.push(item.href);
    } else {
      close();
    }
  };
}

export function Nav() {
  const { ready } = useApp();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  // plain passive listener; React state changes only when solid/hidden flips
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);
  useEffect(() => {
    let prev = window.scrollY;
    let wasSolid = prev > 60;
    let wasHidden = false;
    const onScroll = () => {
      const v = window.scrollY;
      const s = v > 60;
      const h = v > 400 && v > prev && !openRef.current;
      prev = v;
      if (s !== wasSolid) {
        wasSolid = s;
        setSolid(s);
      }
      if (h !== wasHidden) {
        wasHidden = h;
        setHidden(h);
        if (h) setDrop(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = useNavigate(() => {
    setOpen(false);
    setDrop(null);
  });

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={ready ? { y: hidden ? -110 : 0, opacity: 1 } : undefined}
        transition={{ duration: 0.7, ease: EASE, delay: hidden ? 0 : 0.15 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className="transition-[background-color,padding] duration-500"
          style={{
            backgroundColor: solid ? "rgba(26,26,26,0.94)" : "rgba(26,26,26,0)",
            paddingTop: solid ? 10 : 22,
            paddingBottom: solid ? 10 : 22,
          }}
        >
          <div className="mx-auto flex max-w-[1320px] items-center gap-6 px-5 lg:px-8">
            <a
              href={nav[0].href}
              onClick={(e) => go(e, nav[0])}
              className="flex shrink-0 items-center gap-4"
              aria-label="Aké Arts & Book Festival — home"
            >
              <Image
                src="/images/AkeFestivalWhite.png"
                alt="Aké Arts & Book Festival"
                width={1120}
                height={468}
                className="h-11 w-auto"
                preload
              />
              <span className="hidden h-9 w-px bg-white/40 sm:block xl:block lg:hidden" />
              <span className="font-display hidden text-left text-white sm:block lg:hidden xl:block">
                <span className="block text-[15px] tracking-wide">{festival.datesShort.toUpperCase()}</span>
                <span className="block text-[13px] tracking-wide text-white/60">{festival.city.toUpperCase()}</span>
              </span>
            </a>

            <nav className="ml-auto hidden items-center lg:flex" aria-label="Main">
              {nav.map((n) => (
                <div
                  key={n.label}
                  className="relative"
                  onMouseEnter={() => n.children && setDrop(n.label)}
                  onMouseLeave={() => setDrop(null)}
                  onFocus={() => n.children && setDrop(n.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrop(null);
                  }}
                >
                  <a
                    href={n.href}
                    onClick={(e) => go(e, n)}
                    aria-haspopup={n.children ? "true" : undefined}
                    aria-expanded={n.children ? drop === n.label : undefined}
                    className="font-display group relative flex items-center gap-1 px-2.5 pt-1.5 text-[18px] uppercase tracking-wide text-white/85 transition-colors hover:text-white xl:px-3 xl:text-[19px]"
                  >
                    {n.label}
                    {n.children && (
                      <span
                        className="mb-1 text-[9px] transition-transform duration-300"
                        style={{ transform: drop === n.label ? "rotate(180deg)" : undefined }}
                      >
                        ▼
                      </span>
                    )}
                    <span className="absolute inset-x-2.5 bottom-0 h-[2px] origin-right scale-x-0 bg-[#F0782F] transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                  <AnimatePresence>
                    {n.children && drop === n.label && (
                      <motion.ul
                        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)", transform: "translate(0px, 10px)" }}
                        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)", transform: "translate(0px, 0px)" }}
                        exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)", transform: "translate(0px, 6px)" }}
                        transition={{ duration: 0.32, ease: EASE }}
                        className="absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-[4px] border-t-[3px] border-[#F0782F] bg-white py-2 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)]"
                      >
                        {n.children.map((c, i) => {
                          const groupStart = c.group && n.children![i - 1]?.group !== c.group;
                          return (
                            <li key={c.label}>
                              {groupStart && (
                                <span className="font-display block px-5 pb-0.5 pt-2 text-xs uppercase tracking-[0.3em] text-[#505050]/50">
                                  {c.group}
                                </span>
                              )}
                              <motion.a
                                href={c.href}
                                onClick={(e) => go(e, c)}
                                initial={{ opacity: 0, transform: "translate(-10px, 0px)" }}
                                animate={{ opacity: 1, transform: "translate(0px, 0px)" }}
                                transition={{ delay: 0.03 * i }}
                                className={`font-display group/i flex w-full items-center gap-3 py-1.5 pr-5 text-left text-lg uppercase text-[#505050] transition-colors hover:bg-[#F0782F]/8 hover:text-[#B53A2F] ${c.group ? "pl-8" : "pl-5"}`}
                              >
                                <span
                                  className="h-2 w-2 shrink-0 rotate-45 transition-transform duration-300 group-hover/i:rotate-[225deg] group-hover/i:scale-150"
                                  style={{ background: DOTS[i % 3] }}
                                />
                                {c.label}
                              </motion.a>
                            </li>
                          );
                        })}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-4 lg:ml-4">
              <a
                href={watchLive}
                className="font-display group relative hidden items-center gap-2 rounded-[3px] border-2 border-white px-3 pb-[3px] pt-[6px] text-base uppercase text-white transition-colors hover:bg-white hover:text-[#B53A2F] sm:flex"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F0782F] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B53A2F]" />
                </span>
                Watch Live
              </a>
              <div className="hidden items-center gap-3 text-white 2xl:flex">
                {[
                  [socials.facebook, Fb, "Facebook"],
                  [socials.instagram, Ig, "Instagram"],
                  [socials.x, Xi, "X"],
                ].map(([href, Ico, label]) => {
                  const I = Ico as typeof Fb;
                  return (
                    <a
                      key={label as string}
                      href={href as string}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label as string}
                      className="transition-[transform,color] duration-300 hover:-translate-y-0.5 hover:text-[#F0782F]"
                    >
                      <I className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
              <button
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
              >
                <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="h-0.5 w-7 bg-white" />
                <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="h-0.5 w-7 bg-[#F0782F]" />
                <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="h-0.5 w-7 bg-white" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen menu with accordion sub-menus */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto bg-[#1a1a1a] px-8 pb-12 pt-28 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="relative space-y-1">
              {nav.map((n, i) => (
                <motion.li
                  key={n.label}
                  initial={{ opacity: 0, transform: "translate(-40px, 0px)" }}
                  animate={{ opacity: 1, transform: "translate(0px, 0px)" }}
                  transition={{ delay: 0.25 + i * 0.06, ease: EASE, duration: 0.6 }}
                >
                  {n.children ? (
                    <button
                      onClick={() => setMobileSub((v) => (v === n.label ? null : n.label))}
                      aria-expanded={mobileSub === n.label}
                      className="font-display flex w-full items-center justify-between text-5xl uppercase text-white"
                    >
                      {n.label}
                      <span
                        className="text-lg text-[#F0782F] transition-transform duration-300"
                        style={{ transform: mobileSub === n.label ? "rotate(180deg)" : undefined }}
                      >
                        ▼
                      </span>
                    </button>
                  ) : (
                    <a
                      href={n.href}
                      onClick={(e) => go(e, n)}
                      className="font-display text-5xl uppercase text-white hover:text-[#F0782F]"
                    >
                      {n.label}
                    </a>
                  )}
                  {n.children && (
                    <div className="expand" data-open={mobileSub === n.label}>
                      <div>
                        <ul className="space-y-1 border-l-2 border-[#F0782F] py-2 pl-5">
                          {n.children.map((c) => (
                            <li key={c.label}>
                              <a
                                href={c.href}
                                onClick={(e) => go(e, c)}
                                className="font-display text-2xl uppercase text-white/75 hover:text-white"
                              >
                                {c.group ? `${c.group} · ` : ""}
                                {c.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </motion.li>
              ))}
              <li className="pt-6">
                <a
                  href={watchLive}
                  className="font-display inline-flex items-center gap-2 rounded-[3px] border-2 border-white px-4 pb-1 pt-2 text-xl uppercase text-white"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B53A2F]" />
                  Watch Live
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
