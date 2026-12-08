"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef } from "react";
import { experiences, strands } from "@/lib/content";
import { EASE, FestButton, Reveal } from "@/components/ui/motion-kit";
import { HandsIcon, StarTicketIcon, TicketIcon } from "@/components/ui/icons";
import { Cluster, EDGE_CHEVRONS, EDGE_RIGHT } from "@/components/ui/shapes";

const ICONS = { ticket: TicketIcon, green: StarTicketIcon, volunteer: HandsIcon };

export function Experiences() {
  return (
    <section id="experiences" className="relative overflow-hidden bg-white py-24">
      <Cluster cells={EDGE_CHEVRONS.slice(0, 3)} cols={1} rows={3} className="-left-4 top-10 h-[180px] w-[60px]" />
      <Cluster cells={EDGE_RIGHT} cols={2} rows={5} className="-right-2 top-[30%] h-[300px] w-[120px]" depth={22} />

      <div className="mx-auto grid max-w-[1100px] gap-14 px-6 md:grid-cols-3 md:gap-8">
        {experiences.map((e, i) => {
          const Icon = ICONS[e.key];
          return (
            <Reveal key={e.key} delay={i * 0.15} y={70} className="h-full">
              <motion.div
                whileHover="hover"
                className="group relative flex h-full flex-col items-center px-4 py-8 text-center"
              >
                {/* hover card that blooms from the centre */}
                <motion.div
                  className="absolute inset-0 -z-0 rounded-sm"
                  style={{ background: `color-mix(in srgb, ${e.color} 7%, white)` }}
                  initial={{ opacity: 0, transform: "scale(0.6)" }}
                  variants={{ hover: { transform: "scale(1)", opacity: 1 } }}
                  transition={{ duration: 0.45, ease: EASE }}
                />
                <motion.div
                  className="relative"
                  style={{ color: e.color }}
                  variants={{ hover: { y: -8, rotate: [0, -8, 8, 0], scale: 1.1 } }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon size={84} delay={0.2 + i * 0.15} />
                </motion.div>
                <h3 className="font-display relative mt-4 text-[2.6rem] uppercase leading-none" style={{ color: e.color }}>
                  {e.title}
                </h3>
                <span className="font-display relative text-xl tracking-wider text-[#505050]">{e.price}</span>
                <p className="relative mt-4 max-w-[290px] flex-1 text-[14px] leading-relaxed text-[#505050]/80">{e.body}</p>
                <div className="relative mt-7">
                  <FestButton color={e.color}>{e.cta}</FestButton>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Strands() {
  const ref = useRef<HTMLElement>(null);
  // parallax below is pure CSS (px px-sec) against this section's view timeline
  // transform strings → bound to the native ViewTimeline (compositor)

  return (
    <section
      id="strands"
      ref={ref}
      className="relative isolate overflow-hidden py-28 text-white"
      style={{ viewTimelineName: "--sec" } as React.CSSProperties}
    >
      {/* photo + brand duotone */}
      <motion.div className="px px-sec absolute inset-[-15%_0] -z-20" style={{ animationName: "px-y", "--a": "-15%", "--b": "15%" } as React.CSSProperties}>
        <Image src="/images/DSC04184.jpg" alt="" fill sizes="100vw" className="object-cover grayscale" />
      </motion.div>
      <div
        className="absolute inset-0 -z-10 mix-blend-multiply"
        style={{ background: "linear-gradient(120deg,#B53A2F 0%,#7F2921 40%,#505050 100%)" }}
      />
      {/* light sweep: a 300%-wide gradient slid with transform (compositor-only) */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-40 mix-blend-screen">
        <div
          className="anim-sweep absolute inset-y-0 left-0 w-[300%]"
          style={{
            background: "linear-gradient(90deg,#F0782F55,transparent,#D68C3766,transparent)",
            animation: "ake-sweep 10s ease-in-out infinite",
          }}
        />
      </div>
      {/* drifting outlined wordmark (the big banner in the design) */}
      <motion.div
        aria-hidden
        style={{ animationName: "px-x", "--a": "10%", "--b": "-35%" } as React.CSSProperties}
        className="px px-sec font-mega text-stroke pointer-events-none absolute -bottom-6 right-0 -z-10 whitespace-nowrap text-[clamp(6rem,16vw,15rem)] leading-none"
      >
        AKÉ FESTIVAL · AKÉ FESTIVAL
      </motion.div>
      <motion.div
        aria-hidden
        style={{ animationName: "px-x", "--a": "-40%", "--b": "5%" } as React.CSSProperties}
        className="px px-sec font-display pointer-events-none absolute right-0 top-6 -z-10 whitespace-nowrap text-2xl tracking-[0.5em] text-white/25"
      >
        LITERATURE · ART · MUSIC · FILM · POETRY · SINCE 2013 · LITERATURE · ART · MUSIC · FILM · POETRY
      </motion.div>

      <div className="mx-auto grid max-w-[1100px] gap-14 px-6 md:grid-cols-3 md:gap-10">
        {strands.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ clipPath: "inset(100% 0 0 0)", transform: "translate(0px, 60px)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0)", transform: "translate(0px, 0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: i * 0.18, ease: [0.76, 0, 0.24, 1] }}
            className="group flex flex-col"
          >
            <h3 className="font-display text-[2.6rem] uppercase leading-none">
              {s.title}
              <span className="mt-2 block h-[3px] w-10 bg-[#F0782F] transition-all duration-500 group-hover:w-24" />
            </h3>
            <ul className="mt-5 mb-0 flex flex-wrap gap-x-2 gap-y-1 text-[13px] font-medium uppercase leading-relaxed tracking-wide text-white/85">
              {s.items.map((it, k) => (
                <motion.li
                  key={it}
                  initial={{ opacity: 0, transform: "translate(0px, 10px)" }}
                  whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.18 + k * 0.06 }}
                  className="transition-colors hover:text-[#F0782F]"
                >
                  {it}
                  {k < s.items.length - 1 && <span className="ml-2 text-[#D68C37]">•</span>}
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <FestButton color="#FFFFFF" variant="outline" className="hover:!bg-white hover:!text-[#B53A2F]">
                {s.cta}
              </FestButton>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
