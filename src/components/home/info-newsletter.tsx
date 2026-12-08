"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { tiles } from "@/lib/content";
import { EASE, FestButton, Reveal } from "@/components/ui/motion-kit";
import { BedIcon, BookIcon, ClipboardIcon, PinIcon } from "@/components/ui/icons";

const MotionLink = motion.create(Link);
const TILE_ICONS = { pin: PinIcon, programme: ClipboardIcon, stay: BedIcon, review: BookIcon };

export function Tiles() {
  return (
    <section id="info" className="grid grid-cols-2 lg:grid-cols-4">
      {tiles.map((t, i) => {
        const Icon = TILE_ICONS[t.key];
        return (
          <MotionLink
            key={t.key}
            href={t.href}
            initial={{ opacity: 0, transform: "translate(0px, 80px)" }}
            whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            whileHover="hover"
            className="group relative flex h-[200px] flex-col items-center justify-center gap-3 overflow-hidden text-white sm:h-[230px]"
            style={{ background: t.color }}
          >
            {/* dark wipe from below */}
            <motion.span
              className="absolute inset-0 origin-bottom bg-black/25"
              initial={{ scaleY: 0 }}
              variants={{ hover: { scaleY: 1 } }}
              transition={{ duration: 0.45, ease: EASE }}
            />
            {/* rotating diamond watermark */}
            <span
              className="anim absolute -right-10 -top-10 h-32 w-32 rotate-45 border-[14px] border-white/10"
              style={{ animation: "ake-tilt 14s ease-in-out infinite" }}
            />
            <motion.span
              className="relative"
              variants={{ hover: { y: -10, scale: 1.12 } }}
              transition={{ type: "spring", stiffness: 300, damping: 12 }}
            >
              <Icon size={68} delay={0.3 + i * 0.12} />
            </motion.span>
            <span className="font-display relative text-[2rem] uppercase leading-none">{t.label}</span>
            <motion.span
              className="font-display relative text-sm tracking-[0.3em] text-white/80"
              initial={{ opacity: 0, transform: "translate(0px, 10px)" }}
              variants={{ hover: { opacity: 1, transform: "translate(0px, 0px)" } }}
            >
              EXPLORE →
            </motion.span>
          </MotionLink>
        );
      })}
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState("error");
    setState("done");
  };

  return (
    <section className="relative overflow-hidden bg-[var(--ake-cream)] py-24">
      {/* pattern layer oversized by one tile and slid with transform */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="geo-pattern anim-drift absolute -bottom-[120px] -right-[120px] left-0 top-0"
          style={{ animation: "ake-drift 12s linear infinite" }}
        />
      </div>
      {/* floating translucent diamonds */}
      {[
        ["#F0782F", "8%", "18%", 140, 0],
        ["#B53A2F", "86%", "12%", 90, 1],
        ["#D68C37", "78%", "70%", 170, 2],
        ["#B53A2F", "14%", "72%", 70, 3],
      ].map(([c, l, t, s, k]) => (
        <span
          key={k as number}
          className="anim absolute rotate-45"
          style={{
            background: c as string,
            left: l as string,
            top: t as string,
            width: s as number,
            height: s as number,
            opacity: 0.12,
            animation: `ake-float ${7 + (k as number)}s ease-in-out infinite`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-[760px] px-6 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3rem)] uppercase text-[#B53A2F]">
            <span className="font-light">Newsletter, </span>
            <span className="font-semibold">don&apos;t miss a thing!</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <AnimatePresence mode="wait">
            {state === "done" ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, transform: "scale(0.8)" }}
                animate={{ opacity: 1, transform: "scale(1)" }}
                className="font-display relative mt-8 text-3xl uppercase text-[#505050]"
              >
                {Array.from({ length: 14 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="absolute left-1/2 top-1/2 h-3 w-3 rotate-45"
                    style={{ background: ["#B53A2F", "#F0782F", "#D68C37"][i % 3] }}
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos((i / 14) * Math.PI * 2) * 180,
                      y: Math.sin((i / 14) * Math.PI * 2) * 90,
                      opacity: 0,
                      rotate: 360,
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                ))}
                You&apos;re on the list — see you at Aké!
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                exit={{ opacity: 0, y: -10 }}
                animate={state === "error" ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
                transition={{ duration: 0.45 }}
                className="mx-auto mt-8 flex max-w-[520px] flex-col gap-3 sm:flex-row"
                noValidate
              >
                <label className="group relative flex-1">
                  <span className="sr-only">Email</span>
                  <input
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") setState("idle");
                    }}
                    placeholder="YOUR EMAIL"
                    className="font-display w-full rounded-[3px] border-2 border-white bg-white px-4 pb-1 pt-2 text-lg tracking-wide text-[#505050] outline-none transition-colors placeholder:text-[#B53A2F]/60 focus:border-[#F0782F]"
                  />
                  <span className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#F0782F] transition-transform duration-500 group-focus-within:scale-x-100" />
                </label>
                <FestButton type="submit" color="#B53A2F" className="!px-8 !pt-[14px] !pb-[10px]">
                  Sign up!
                </FestButton>
              </motion.form>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {state === "error" && (
              <motion.p
                initial={{ opacity: 0, transform: "translate(0px, -6px)" }}
                animate={{ opacity: 1, transform: "translate(0px, 0px)" }}
                exit={{ opacity: 0 }}
                className="mt-3 text-sm text-[#B53A2F]"
              >
                Please enter a valid email address.
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
