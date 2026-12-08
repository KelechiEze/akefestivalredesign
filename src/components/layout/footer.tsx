"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { contact, festival, footerLinks, socials } from "@/lib/content";
import { EASE } from "@/components/ui/motion-kit";
import { Fb, Ig, Xi, Yt } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--ake-ink-deep)] text-white">
      <motion.div
        className="h-1 origin-left"
        style={{ background: "linear-gradient(90deg,#B53A2F,#F0782F,#D68C37,#505050)" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between lg:px-8">
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          {footerLinks.map((l, i) => (
            <motion.li
              key={l.label}
              initial={{ opacity: 0, transform: "translate(0px, 12px)" }}
              whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link href={l.href} className="font-display group relative text-lg uppercase text-white/85 hover:text-white">
                {l.label}
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-right scale-x-0 bg-[#F0782F] transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </Link>
            </motion.li>
          ))}
        </ul>
        <div className="font-display text-right leading-tight">
          <div className="text-lg">{festival.dates.toUpperCase()}</div>
          <div className="text-white/60">{festival.city.toUpperCase()}</div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-6 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between lg:px-8">
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 2026 Aké Arts &amp; Book Festival / All rights reserved</span>
            <span className="hidden text-white/25 md:inline">·</span>
            <span>
              {contact.address} · {contact.phone}
            </span>
            <span className="hidden text-white/25 md:inline">·</span>
            {[
              ["Privacy", "#"],
              ["Terms of Use", "https://akefestival.org/about/code-of-conduct/"],
              ["Site Map", "#"],
            ].map(([l, h]) => (
              <a key={l} href={h} className="transition-colors hover:text-white">
                {l}
              </a>
            ))}
          </span>
          <div className="flex gap-4">
            {[
              [socials.facebook, Fb, "Facebook"],
              [socials.instagram, Ig, "Instagram"],
              [socials.x, Xi, "X"],
              [socials.youtube, Yt, "YouTube"],
            ].map(([href, Ico, label]) => {
              const I = Ico as typeof Fb;
              return (
                <motion.a
                  key={label as string}
                  href={href as string}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label as string}
                  whileHover={{ y: -4, color: "#F0782F" }}
                >
                  <I className="h-4 w-4" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
