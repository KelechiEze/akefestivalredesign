"use client";

import { motion } from "motion/react";

/*
  Line icons that draw themselves when they scroll into view.
  `d` is a list of path strings; each path is stroked with pathLength.
*/
function Draw({
  d,
  className,
  size = 64,
  delay = 0,
  sw = 2,
}: {
  d: string[];
  className?: string;
  size?: number;
  delay?: number;
  sw?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {d.map((p, i) => (
        <motion.path
          key={i}
          d={p}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.4, delay: delay + i * 0.12, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

type P = { className?: string; size?: number; delay?: number };

export const TicketIcon = (p: P) => (
  <Draw
    {...p}
    d={[
      "M6 26 L44 10 L48 18 a5 5 0 0 0 4 8 L56 34 L18 50 L14 42 a5 5 0 0 0 -4 -8 Z",
      "M16 30 L44 18",
      "M18 36 L46 24",
      "M20 42 L40 33",
      "M36 14 L44 34",
    ]}
  />
);

export const StarTicketIcon = (p: P) => (
  <Draw
    {...p}
    d={[
      "M8 16 H56 V26 a6 6 0 0 0 0 12 V48 H8 V38 a6 6 0 0 0 0 -12 Z",
      "M32 21 L35 28 L42 28.5 L36.6 33 L38.5 40 L32 36 L25.5 40 L27.4 33 L22 28.5 L29 28 Z",
    ]}
  />
);

export const HandsIcon = (p: P) => (
  <Draw
    {...p}
    d={[
      "M32 22 C28 14 16 16 18 26 C19 32 32 40 32 40 C32 40 45 32 46 26 C48 16 36 14 32 22 Z",
      "M6 44 L18 42 L28 46 H38 a3 3 0 0 1 0 6 H26",
      "M38 52 L52 46 a3 3 0 0 1 4 4 L40 58 H18 L6 56",
    ]}
  />
);

export const PinIcon = (p: P) => (
  <Draw
    {...p}
    d={[
      "M32 58 C32 58 14 38 14 25 a18 18 0 0 1 36 0 C50 38 32 58 32 58 Z",
      "M32 18 a7 7 0 1 1 0 14 a7 7 0 1 1 0 -14",
    ]}
  />
);

export const ClipboardIcon = (p: P) => (
  <Draw
    {...p}
    d={[
      "M16 12 H48 V58 H16 Z",
      "M24 8 H40 V16 H24 Z",
      "M23 26 H41",
      "M23 34 H41",
      "M23 42 H41",
      "M23 50 H34",
    ]}
  />
);

export const BedIcon = (p: P) => (
  <Draw
    {...p}
    d={[
      "M6 48 V16",
      "M6 40 H58 V48",
      "M58 40 V30 a6 6 0 0 0 -6 -6 H28 V40",
      "M12 30 a5 5 0 1 1 10 0 a5 5 0 1 1 -10 0",
      "M6 48 H58",
    ]}
  />
);

export const BookIcon = (p: P) => (
  <Draw
    {...p}
    d={[
      "M32 16 C24 10 14 10 6 12 V52 C14 50 24 50 32 56 C40 50 50 50 58 52 V12 C50 10 40 10 32 16 Z",
      "M32 16 V56",
      "M12 22 C17 21 22 21 26 23",
      "M38 23 C42 21 47 21 52 22",
    ]}
  />
);

export const NewsIcon = (p: P) => (
  <Draw
    {...p}
    sw={2.4}
    d={[
      "M10 8 H54 V56 H10 Z",
      "M16 16 H30 V28 H16 Z",
      "M36 16 H48",
      "M36 22 H48",
      "M36 28 H48",
      "M16 36 H48",
      "M16 42 H48",
      "M16 48 H40",
    ]}
  />
);

// ---- tiny solid icons ----
export const Fb = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.2 15.7 2 14.6 2 12.2 2 10.6 3.4 10.6 6.1v2.4H8v3.6h2.6V22H14v-9.9h2.7l.4-3.6H14z" />
  </svg>
);
export const Ig = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);
export const Xi = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
  </svg>
);
export const Yt = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z" />
  </svg>
);
export const UserIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="10" r="3" />
    <path d="M6.5 18.5a7 7 0 0 1 11 0" />
  </svg>
);
export const ClockIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);
export const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
export const Play = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M7 4.5v15l13-7.5z" />
  </svg>
);
export const ArrowUpRight = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const CloseIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Chevron = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m9 5 7 7-7 7" />
  </svg>
);
