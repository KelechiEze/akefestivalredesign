"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { festival, news, socials } from "@/lib/content";
import { Counter, EASE, FestButton, Reveal, ScrambleText } from "@/components/ui/motion-kit";
import { ClockIcon, NewsIcon, Play, UserIcon, Yt, Arrow } from "@/components/ui/icons";
import { Cluster, EDGE_CHEVRONS } from "@/components/ui/shapes";
import { useApp } from "@/components/layout/providers";

/** Theme headline + counters (the deep-dive lives in ThemeBlob). */
export function ThemeHeadline() {
  return (
    <section id="theme" className="relative overflow-hidden bg-[var(--ake-bone)] pb-16 pt-28">
      <Cluster
        cells={EDGE_CHEVRONS}
        cols={1}
        rows={5}
        delay={0}
        className="-left-3 top-[58%] h-[300px] w-[60px]"
        scrollDepth={60}
      />
      <div className="mx-auto max-w-[1100px] px-6">
        {/* -------- theme headline (≈ "The Magnificent 7") -------- */}
        <div className="text-center">
          <h2 className="font-display text-[clamp(2.4rem,6vw,4.6rem)] font-light uppercase tracking-[0.28em] text-[#505050]">
            <ScrambleText text="NATIVE INTELLIGENCE" />{" "}
            <motion.span
              className="inline-block font-bold tracking-normal text-[#B53A2F]"
              initial={{ transform: "rotate(-30deg) scale(0)" }}
              whileInView={{ transform: "rotate(0deg) scale(1)" }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 10, delay: 1.3 }}
            >
              ’26
            </motion.span>
          </h2>
          <Reveal delay={0.3}>
            <p className="font-display mt-1 text-[clamp(1.8rem,3.6vw,2.6rem)] font-medium uppercase text-[#B53A2F]">
              <Counter to={festival.edition} suffix="th" /> Edition{" "}
              <span className="text-[#D68C37]">|</span> <Counter to={festival.creatives} suffix="+" /> Creatives{" "}
              <span className="text-[#D68C37]">|</span> <Counter to={festival.days} /> Days in Lagos
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function NewsFeed() {
  return (
    <section id="news" className="relative overflow-hidden bg-[var(--ake-paper)] pb-28 pt-24">
      <div className="mx-auto max-w-[1100px] px-6">
        {/* -------- news feed header -------- */}
        <div className="flex items-center justify-between gap-6">
          <Reveal x={-30} y={0} className="flex items-center gap-4 text-[#B53A2F]">
            <NewsIcon size={44} />
            <h3 className="font-display pt-2 text-4xl uppercase">News Feed</h3>
          </Reveal>
          <Reveal x={30} y={0}>
            <FestButton color="#B53A2F" href={socials.youtube}>
              Watch on Demand
            </FestButton>
          </Reveal>
        </div>

        <div className="mt-10 grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
          <NewsCarousel />
          <SpotlightCard />
        </div>
      </div>
    </section>
  );
}

function NewsCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % news.length), 5500);
    return () => clearInterval(t);
  }, [paused]);
  const n = news[i];

  return (
    <Reveal y={60}>
      <motion.article
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        whileHover={{ y: -6, boxShadow: "0 30px 60px -25px rgba(80,80,80,0.45)" }}
        className="relative overflow-hidden bg-white p-8 shadow-[0_10px_40px_-20px_rgba(80,80,80,0.3)] sm:p-10"
      >
        {/* progress bar */}
        <div className="absolute inset-x-0 top-0 h-1 bg-[var(--ake-cream)]">
          <motion.div
            key={i + String(paused)}
            className="h-full origin-left bg-[#B53A2F]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused ? 0 : 1 }}
            transition={{ duration: paused ? 0.2 : 5.5, ease: "linear" }}
          />
        </div>
        <div className="min-h-[210px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, transform: "translate(40px, 0px)" }}
              animate={{ opacity: 1, transform: "translate(0px, 0px)" }}
              exit={{ opacity: 0, transform: "translate(-40px, 0px)" }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="font-display text-sm uppercase tracking-[0.3em] text-[#D68C37]">{n.tag}</span>
              <h4 className="font-display mt-1 text-[2rem] uppercase leading-none text-[#B53A2F]">{n.title}</h4>
              <p className="mt-4 text-[14px] leading-relaxed text-[#505050]/80">{n.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-5 text-xs text-[#505050]/60">
            <span className="flex items-center gap-1.5">
              <UserIcon className="h-3.5 w-3.5" /> {n.author}
            </span>
            <span className="flex items-center gap-1.5">
              <ClockIcon className="h-3.5 w-3.5" /> {n.date}
            </span>
          </div>
          <FestButton color="#B53A2F" className="!px-5 !text-base" href="https://akefestival.org/akefest-blog/">
            Read More
          </FestButton>
        </div>
        <div className="mt-6 flex gap-2">
          {news.map((_, k) => (
            <button
              key={k}
              aria-label={`Show news ${k + 1}`}
              onClick={() => setI(k)}
              className="h-2 rotate-45 transition-all duration-500"
              style={{
                width: 8,
                background: k === i ? "#B53A2F" : "rgba(80,80,80,0.25)",
                transform: `rotate(45deg) scale(${k === i ? 1.4 : 1})`,
              }}
            />
          ))}
        </div>
      </motion.article>
    </Reveal>
  );
}

/** Image card with the offset translucent panel; tilts in 3D with the pointer. */
function SpotlightCard() {
  const { scrollTo } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 });
  const panelX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 14 });
  const panelY = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 14 });

  return (
    <Reveal y={60} delay={0.15}>
      <motion.div
        ref={ref}
        data-cursor
        onPointerMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        onClick={() => scrollTo("#books")}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className="group relative mx-auto aspect-[1.45] w-full max-w-[480px] cursor-pointer"
      >
        <motion.div
          className="absolute left-0 top-0 h-[88%] w-[88%] overflow-hidden"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div className="px absolute inset-[-10%]" style={{ animationName: "px-y", "--a": "-8%", "--b": "8%" } as React.CSSProperties}>
            <Image
              src="/images/DSC_2830.jpg"
              alt="A bookchat on stage at Aké Festival"
              fill
              sizes="480px"
              className="object-cover grayscale transition-transform duration-[1.2s] group-hover:scale-110"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[#B53A2F] mix-blend-multiply" />
        </motion.div>
        <motion.div
          style={{ x: panelX, y: panelY, translateZ: 40 }}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="absolute bottom-0 right-0 flex h-[70%] w-[78%] flex-col items-center justify-center bg-[#F0782F]/85 text-white backdrop-blur-[2px]"
        >
          <div className="absolute -left-10 -top-14 h-32 w-24 rotate-[-8deg] transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-[-14deg]">
            <Image
              src="/images/Whyteface-Book-Mockup-on-Orange-Splash-1.png"
              alt="Whyteface book cover"
              fill
              sizes="96px"
              className="object-contain drop-shadow-2xl"
            />
          </div>
          <span className="font-display text-xs tracking-[0.35em] text-white/80">BOOK SPOTLIGHT</span>
          <span className="font-display mt-1 text-[2.1rem] uppercase leading-none">A. Igoni Barrett</span>
          <span className="font-display text-lg uppercase tracking-widest text-white/85">“Whyteface”</span>
          <div className="mt-3 flex items-center gap-4">
            <a href={socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" onClick={(e) => e.stopPropagation()}>
              <Yt className="h-5 w-5 transition-transform hover:scale-125" />
            </a>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white transition-all group-hover:bg-white group-hover:text-[#F0782F]">
              <Play className="ml-0.5 h-3.5 w-3.5" />
            </span>
            <Arrow className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-2" />
          </div>
        </motion.div>
      </motion.div>
    </Reveal>
  );
}
