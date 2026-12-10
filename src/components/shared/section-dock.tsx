"use client";

/*
  The floating section menu: once a page's hero has scrolled away, a glass
  pill rises at the foot of the screen with a link to each section; a
  highlight slides to whichever section is on screen. It steps aside while
  the footer is in view.
*/

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Arrow, ease } from "@/components/shared/motion-kit";

/* ---------- the floating section menu ---------- */
export function SectionDock({ items }: { items: { id: string; label: string }[] }) {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((e): e is HTMLElement => !!e);
    const footer = document.querySelector("footer");
    const update = () => {
      const vh = window.innerHeight;
      // the section crossing the middle of the screen is the active one
      let cur: string | null = null;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.5) cur = el.id;
      }
      const footTop = footer ? footer.getBoundingClientRect().top : Infinity;
      setActive(cur);
      setShow(window.scrollY > vh * 0.8 && footTop > vh * 0.92);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  // keep the active link in view inside the dock on small screens
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const a = list?.querySelector<HTMLElement>("a.on");
    if (!list || !a) return;
    list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          className="lg-dock"
          aria-label="On this page"
          initial={{ opacity: 0, y: 30, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 30, x: "-50%" }}
          transition={{ duration: 0.5, ease }}
        >
          <ul ref={listRef}>
            {items.map((it) => (
              <li key={it.id}>
                <a href={`#${it.id}`} className={active === it.id ? "on" : undefined}>
                  {active === it.id && <motion.span layoutId="lg-dock-on" className="lg-dock-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="lg-dock-t">{it.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="lg-dock-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <Arrow up />
          </button>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
