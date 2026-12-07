"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { festival } from "@/lib/content";
import { Cluster, HERO_LEFT, HERO_RIGHT } from "./shapes";
import { Particles } from "./chrome";
import { EASE, FestButton, SplitChars } from "./motion-kit";
import { useApp } from "./providers";

export function Hero() {
  const { ready, scrollTo } = useApp();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const figY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const titleOp = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const d = 0.25; // base delay after preloader

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate z-10 min-h-[760px] h-[100svh] bg-[var(--ake-ink-night)] text-white"
    >
      {/* ---------- background crowd photo (b/w, Ken Burns + parallax) ---------- */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <motion.div
            className="absolute inset-[-6%]"
            initial={{ scale: 1.25 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ duration: 2.8, ease: EASE }}
          >
            <Image
              src="/images/DSC04137.jpg"
              alt=""
              fill
              preload
              sizes="100vw"
              className="duo-ink object-cover"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_0%,rgba(20,20,20,0.55)_55%,rgba(20,20,20,0.92)_100%)]" />
        <motion.div
          className="absolute inset-0 mix-blend-soft-light"
          animate={{ opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{ background: "radial-gradient(circle at 70% 20%, #F0782F 0%, transparent 45%)" }}
        />
        <Particles className="absolute inset-0 h-full w-full" />
      </div>

      {/* ---------- duotone figure (Soyinka & Gurnah) ---------- */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute bottom-0 left-0 h-[88%] w-[52%] max-w-[720px] min-w-[320px]"
        style={{
          y: figY,
          WebkitMaskImage:
            "linear-gradient(to right, #000 45%, transparent 92%), linear-gradient(to bottom, transparent 0%, #000 30%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, #000 45%, transparent 92%), linear-gradient(to bottom, transparent 0%, #000 30%)",
          maskComposite: "intersect",
        }}
        initial={{ opacity: 0, x: -80 }}
        animate={ready ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 1.6, ease: EASE, delay: d + 0.2 }}
      >
        <Image
          src="/images/wol_abdd.png"
          alt="Wole Soyinka and Abdulrazak Gurnah at Aké Festival"
          fill
          sizes="50vw"
          className="object-cover object-[30%_20%] grayscale contrast-125"
        />
        <div
          className="absolute inset-0 mix-blend-color"
          style={{ background: "linear-gradient(100deg,#B53A2F 0%,#B53A2F 35%,transparent 75%)" }}
        />
        <div
          className="absolute inset-0 mix-blend-multiply opacity-60"
          style={{ background: "linear-gradient(100deg,#B53A2F 0%,transparent 60%)" }}
        />
      </motion.div>
      </div>

      {/* ---------- geometric clusters ---------- */}
      <Cluster
        {...HERO_LEFT}
        cols={5}
        rows={8}
        play={ready}
        delay={d + 0.3}
        className="-bottom-[110px] left-0 z-10 h-[34%] sm:h-[62%] max-h-[560px] aspect-[5/8] -translate-x-[18%] sm:translate-x-0"
      />
      <Cluster
        {...HERO_RIGHT}
        cols={3}
        rows={8}
        mirror
        play={ready}
        delay={d + 0.5}
        depth={26}
        className="-bottom-[140px] right-0 z-10 hidden h-[72%] max-h-[640px] aspect-[3/8] sm:block"
      />

      {/* ---------- centre lock-up ---------- */}
      <motion.div
        style={{ y: titleY, scale: titleScale, opacity: titleOp }}
        className="relative z-20 flex h-full flex-col items-center justify-center px-6 pt-20 text-center"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "1em" }}
          animate={ready ? { opacity: 1, letterSpacing: "0.45em" } : undefined}
          transition={{ duration: 1.4, ease: EASE, delay: d }}
          className="font-display mb-12 text-sm text-white/70 sm:text-lg"
        >
          {festival.edition}TH EDITION · {festival.theme.toUpperCase()}
        </motion.p>

        <h1 className="font-mega select-none leading-[0.82] drop-shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <span className="relative block text-[clamp(5.5rem,17vw,12.5rem)] tracking-[-0.02em]">
            <SplitChars text="AK" play={ready} delay={d + 0.1} stagger={0.08} />
            <span className="relative inline-block">
              <SplitChars text="E" play={ready} delay={d + 0.26} />
              {/* the acute accent drops in like a spark */}
              <motion.span
                aria-hidden
                className="absolute left-[40%] top-[-0.13em] h-[0.12em] w-[0.3em] bg-[#F0782F]"
                style={{ skewX: -32, transformOrigin: "left" }}
                initial={{ y: "-260%", opacity: 0, rotate: -40 }}
                animate={ready ? { y: "0%", opacity: 1, rotate: -18 } : undefined}
                transition={{ type: "spring", stiffness: 260, damping: 11, delay: d + 0.95 }}
              />
            </span>
          </span>
          <span className="block text-[clamp(2.3rem,7.2vw,5.3rem)]">
            <SplitChars text="ARTS&BOOK" play={ready} delay={d + 0.35} stagger={0.04} />
          </span>
        </h1>

        <div className="mt-3 overflow-hidden">
          <motion.div
            initial={{ y: "120%" }}
            animate={ready ? { y: 0 } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: d + 0.75 }}
            className="font-mega flex items-center gap-4 text-[clamp(1.6rem,4vw,2.9rem)] tracking-[0.06em]"
          >
            <motion.span
              className="h-[5px] bg-[#B53A2F]"
              initial={{ width: 0 }}
              animate={ready ? { width: 48 } : undefined}
              transition={{ delay: d + 1.2, duration: 0.6, ease: EASE }}
            />
            FESTIVAL
            <motion.span
              className="h-[5px] bg-[#D68C37]"
              initial={{ width: 0 }}
              animate={ready ? { width: 48 } : undefined}
              transition={{ delay: d + 1.2, duration: 0.6, ease: EASE }}
            />
          </motion.div>
        </div>

        <motion.div
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE, delay: d + 1.1 }}
        >
          <FestButton color="#B53A2F" onClick={() => scrollTo("#experiences")}>
            Get Tickets
          </FestButton>
          <FestButton color="#F0782F" onClick={() => scrollTo("#strands")}>
            View Programme
          </FestButton>
        </motion.div>

        <motion.div
          className="font-display mt-9"
          initial={{ opacity: 0, filter: "blur(12px)" }}
          animate={ready ? { opacity: 1, filter: "blur(0px)" } : undefined}
          transition={{ duration: 1.2, delay: d + 1.35 }}
        >
          <div className="text-[clamp(2.2rem,5vw,3.4rem)] leading-none">
            {festival.dates.toUpperCase()}
          </div>
          <div className="text-xl tracking-[0.2em] text-white/75 sm:text-2xl">
            {festival.city.toUpperCase()}
          </div>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollTo("#theme")}
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 md:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: d + 2 }}
      >
        <span className="font-display text-xs tracking-[0.4em]">SCROLL</span>
        <span className="relative h-12 w-[2px] overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-[#F0782F]"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.button>
    </section>
  );
}
