import type { IconName } from "@/lib/site";

/* Stroke icons from the wireframe (32×32, stroked in the page accent via .card .ico svg). */
const paths: Record<IconName, React.ReactNode> = {
  book: <path d="M5 8h9a3 3 0 0 1 3 3v15a3 3 0 0 0-3-3H5zM27 8h-9a3 3 0 0 0-3 3v15a3 3 0 0 1 3-3h9z" />,
  panel: (
    <>
      <circle cx="9" cy="11" r="3" />
      <circle cx="23" cy="11" r="3" />
      <circle cx="16" cy="9" r="3" />
      <path d="M4 26v-4a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v4" />
    </>
  ),
  film: (
    <>
      <rect x="4" y="8" width="24" height="16" rx="2" />
      <path d="M4 13h24M4 19h24M10 8v16M22 8v16" />
    </>
  ),
  poem: <path d="M8 26c8-2 14-9 16-20-7 2-13 7-16 20zM8 26l8-10" />,
  shop: <path d="M5 12h22l-2 14H7zM11 12V9a5 5 0 0 1 10 0v3" />,
  music: (
    <>
      <path d="M12 24V8l14-3v16" />
      <circle cx="9" cy="24" r="3" />
      <circle cx="23" cy="21" r="3" />
    </>
  ),
  quiz: (
    <>
      <circle cx="16" cy="16" r="11" />
      <path d="M12.5 13a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.3-1.5 2.3M16 22.5v.5" />
    </>
  ),
  moon: <path d="M22 21A10 10 0 0 1 13 6a10 10 0 1 0 13 13 10 10 0 0 1-4 2z" />,
  plate: (
    <>
      <circle cx="16" cy="18" r="9" />
      <path d="M4 18h2M26 18h2M16 5v4" />
    </>
  ),
  mic: (
    <>
      <rect x="12" y="4" width="8" height="14" rx="4" />
      <path d="M8 15a8 8 0 0 0 16 0M16 23v5M11 28h10" />
    </>
  ),
  cal: <path d="M6 10h20v14H6zM6 15h20M11 10V6M21 10V6" />,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden>
      {paths[name]}
    </svg>
  );
}

/* ---------- social icons (stroke style, 24px grid, currentColor) ---------- */
export type SocialName = "Instagram" | "X" | "Facebook" | "YouTube" | "TikTok" | "WhatsApp" | "Newsletter";

export function SocialIcon({ name, size = 18 }: { name: SocialName | string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "Instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "X":
      return (
        <svg {...common}>
          <path d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5" />
        </svg>
      );
    case "Facebook":
      return (
        <svg {...common}>
          <path d="M14.5 8.5h2.5V5h-2.5A3.5 3.5 0 0 0 11 8.5V11H8.5v3.5H11V21h3.5v-6.5H17l.5-3.5h-3V9a.5.5 0 0 1 .5-.5Z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...common}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="m10.5 9.5 4 2.5-4 2.5Z" fill="currentColor" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg {...common}>
          <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4Z" />
          <path d="M9 8.6c.1-.4.4-.6.7-.6h.6c.2 0 .4.1.5.3l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.5 1 1.4 1.9 2.4 2.4l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.2.1.3.3.3.5v.6c0 .3-.2.6-.6.7-2.9.6-7.4-3.9-6.8-6.8Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "TikTok":
      return (
        <svg {...common}>
          <path d="M14 3.5v11.2a3.8 3.8 0 1 1-3.8-3.8" />
          <path d="M14 3.5c.4 2.6 2.2 4.4 5 4.7" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      );
  }
}
