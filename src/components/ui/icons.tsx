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
