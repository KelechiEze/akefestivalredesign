"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade/slide in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  x = 0,
  className,
  ...rest
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children">) {
  return (
    <motion.div
      className={className}
      // a single transform string runs as a hardware-accelerated WAAPI animation
      initial={{ opacity: 0, transform: `translate(${x}px, ${y}px)` }}
      whileInView={{ opacity: 1, transform: "translate(0px, 0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Splits text into characters that rise out of a mask. */
export function SplitChars({
  text,
  className,
  charClassName,
  delay = 0,
  stagger = 0.035,
  play,
}: {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  /** When provided, animation is driven by this flag rather than viewport. */
  play?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const on = play ?? inView;
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
        >
          <motion.span
            className={`inline-block ${charClassName ?? ""}`}
            initial={{ transform: "translate(0, 110%) rotate(8deg)" }}
            animate={on ? { transform: "translate(0, 0%) rotate(0deg)" } : undefined}
            transition={{ duration: 0.8, delay: delay + i * stagger, ease: EASE }}
          >
            {c === " " ? " " : c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*+/<>=";

/** Text that "decodes" from random glyphs — a nod to the Native Intelligence theme. */
export function ScrambleText({
  text,
  className,
  duration = 1400,
}: {
  text: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [out, setOut] = useState(text.replace(/[^ ]/g, " "));

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = reduce ? 1 : Math.min(1, (now - start) / duration);
      const revealed = Math.floor(p * text.length);
      setOut(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < revealed) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, duration]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/** Animated number counter. */
export function Counter({
  to,
  suffix = "",
  className,
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const c = animate(0, to, {
      duration: 2,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = Math.round(v).toLocaleString("en-US") + suffix;
      },
    });
    return () => c.stop();
  }, [inView, to, suffix]);
  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}

/** Element that is gently pulled towards the pointer. */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Pill/rect button in the festival style. */
export function FestButton({
  children,
  color,
  variant = "solid",
  className,
  onClick,
  href,
  type = "button",
}: {
  children: React.ReactNode;
  color: string;
  variant?: "solid" | "outline";
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
}) {
  const solid = variant === "solid";
  const Tag = href ? motion.a : motion.button;
  const extra = href
    ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" }
    : { type };
  return (
    <Magnetic strength={0.25}>
      <Tag
        {...(extra as object)}
        onClick={onClick}
        whileHover={{ y: -3, boxShadow: `0 14px 30px -10px ${color}` }}
        whileTap={{ scale: 0.95 }}
        className={`btn-shine font-display inline-block rounded-[3px] px-6 pt-[0.55em] pb-[0.4em] text-lg uppercase tracking-wide transition-colors ${className ?? ""}`}
        style={
          solid
            ? { background: color, color: "#fff" }
            : { border: `2px solid ${color}`, color }
        }
      >
        {children}
      </Tag>
    </Magnetic>
  );
}

/** Each line rises out of its own mask (editorial headline reveal). */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  play,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const on = play ?? inView;
  return (
    <span ref={ref} className={className}>
      {lines.map((l, i) => (
        <span
          key={i}
          className="block overflow-hidden"
          style={{ paddingBottom: "0.1em", marginBottom: "-0.1em" }}
        >
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            initial={{ transform: "translate(0, 105%)" }}
            animate={on ? { transform: "translate(0, 0%)" } : undefined}
            transition={{ duration: 1, delay: delay + i * stagger, ease: EASE }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Rounded pill link with a sliding arrow (editorial CTA). */
export function Pill({
  children,
  href,
  onClick,
  color = "var(--ake-orange)",
  text = "#fff",
  className,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  color?: string;
  text?: string;
  className?: string;
}) {
  const ext = href?.startsWith("http");
  // internal paths use next/link (client-side navigation); external ones a plain <a>
  const Tag = href ? (ext ? "a" : Link) : "button";
  return (
    <Magnetic strength={0.2}>
      <Tag
        {...((href ? { href, target: ext ? "_blank" : undefined, rel: ext ? "noreferrer" : undefined } : { type: "button" as const }) as unknown as { href: string })}
        onClick={onClick}
        className={`group/pill relative inline-flex items-center gap-3 overflow-hidden rounded-full py-3 pl-6 pr-3 text-[15px] font-medium transition-transform duration-300 active:scale-95 ${className ?? ""}`}
        style={{ background: color, color: text }}
      >
        <span className="absolute inset-0 origin-left scale-x-0 bg-black/15 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:scale-x-100" />
        <span className="relative">{children}</span>
        <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white/20">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:-translate-y-6 group-hover/pill:translate-x-6" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:translate-x-0 group-hover/pill:translate-y-0" />
        </span>
      </Tag>
    </Magnetic>
  );
}

/** Underlined text link with the up-right arrow, like "About the studio ↗". */
export function ArrowLink({
  children,
  href,
  onClick,
  className,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const ext = href?.startsWith("http");
  // internal paths use next/link (client-side navigation); external ones a plain <a>
  const Tag = href ? (ext ? "a" : Link) : "button";
  return (
    <Tag
      {...((href ? { href, target: ext ? "_blank" : undefined, rel: ext ? "noreferrer" : undefined } : { type: "button" as const }) as unknown as { href: string })}
      onClick={onClick}
      className={`group/al relative inline-flex items-center gap-1.5 text-[14px] font-medium ${className ?? ""}`}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/al:origin-left group-hover/al:scale-x-100" />
      </span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/al:-translate-y-0.5 group-hover/al:translate-x-0.5" />
    </Tag>
  );
}
