/*
  Shared building blocks from the wireframe. All server-safe (no client JS).
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { elizabethLine, type IconName } from "@/lib/site";
import { Icon } from "@/components/ui/icons";

/* ---------- the three stacked rings (logo mark) ---------- */
const RINGS = { lagos: ["#F38A32", "#AD1F1F", "#60100F"], london: ["#F38A32", "#4A63D6", "#0A229D"], ticket: ["#F38A32", "#7F93F0", "#3A54D0"] };

export function RingEllipses({ c }: { c: string[] }) {
  return (
    <>
      <ellipse cx="120" cy="42" rx="58" ry="32" transform="rotate(22 120 42)" strokeWidth="9" stroke={c[0]} fill="none" />
      <ellipse cx="150" cy="112" rx="96" ry="44" transform="rotate(-16 150 112)" strokeWidth="11" stroke={c[1]} fill="none" />
      <ellipse cx="150" cy="200" rx="142" ry="56" strokeWidth="15" stroke={c[2]} fill="none" />
    </>
  );
}

/** Large ring artwork for the home split panels. */
export function PanelRings({ city }: { city: "lagos" | "london" }) {
  return (
    <div className="art">
      <svg viewBox="0 0 420 230" preserveAspectRatio="xMaxYMax meet" className="ringsa" aria-hidden>
        <g transform="translate(110,8)">
          <RingEllipses c={RINGS[city]} />
        </g>
      </svg>
    </div>
  );
}

export function TicketRings() {
  return (
    <svg viewBox="0 0 300 270" aria-hidden>
      <g transform="translate(0,6)">
        <RingEllipses c={RINGS.ticket} />
      </g>
    </svg>
  );
}

/* ---------- photo slot ---------- */
/**
 * A photo slot. Without `src` it is the wireframe placeholder (dotted tint,
 * faint rings, a label naming the photo wanted). Pass `src` to show the real photo.
 */
export function Photo({
  label,
  wide,
  london,
  src,
  fit = "cover",
  sizes = "(min-width: 900px) 50vw, 100vw",
  className,
  style,
}: {
  label?: string;
  wide?: boolean;
  london?: boolean;
  /** A real photo for this slot (in /public). */
  src?: string;
  /** "contain" shows artwork whole, centred on the slot's tint. */
  fit?: "cover" | "contain";
  /** Rendered width hint for the image optimiser. */
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [c1, c2, c3] = london ? ["#F38A32", "#7F93F0", "#0A229D"] : ["#F38A32", "#d9645c", "#60100F"];
  const pid = london ? "dots-ld" : "dots-lg";
  return (
    <div className={`photo${wide ? " wide" : ""}${className ? ` ${className}` : ""}`} style={style}>
      {src ? (
        <Image
          src={src}
          alt={label ?? ""}
          fill
          sizes={sizes}
          style={{ objectFit: fit, padding: fit === "contain" ? "4%" : undefined }}
        />
      ) : (
        <>
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <defs>
              <pattern id={pid} width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="2" fill={c3} opacity=".18" />
              </pattern>
            </defs>
            <rect width="400" height="300" fill={`url(#${pid})`} />
            <g transform="translate(150,70) scale(.9)" opacity=".55">
              <RingEllipses c={[c1, c2, c3]} />
            </g>
          </svg>
          {label && <span>Photo: {label}</span>}
        </>
      )}
    </div>
  );
}

/* ---------- video slot ---------- */
/** A video slot. With `thumb` + `href` it shows the real recording's thumbnail and opens it on YouTube. */
export function Video({ caption, thumb, href }: { caption: string; thumb?: string; href?: string }) {
  const inner = (
    <>
      {thumb && (
        <>
          <Image src={thumb} alt="" fill sizes="(min-width: 900px) 33vw, 100vw" style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,6,6,.75), rgba(20,6,6,.15) 55%)" }} />
        </>
      )}
      <div className="play" style={{ position: "relative" }} />
      <span>{caption}</span>
    </>
  );
  return href ? (
    <a className="video" href={href} target="_blank" rel="noreferrer" aria-label={`Watch on YouTube: ${caption}`}>
      {inner}
    </a>
  ) : (
    <div className="video">{inner}</div>
  );
}

/* ---------- buttons ---------- */
/**
 * A pill button. Internal hrefs use next/link; `#newsletter` and other plain
 * anchors stay native; no href = a not-yet-wired button (does nothing, like the wireframe).
 */
export function Btn({
  href,
  variant = "red",
  ghost,
  children,
  style,
}: {
  href?: string;
  variant?: "red" | "blue" | "plain";
  ghost?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const cls = `btn${variant === "plain" ? "" : ` ${variant}`}${ghost ? " ghost" : ""}`;
  if (!href) {
    return (
      <button type="button" className={cls} style={style}>
        {children}
      </button>
    );
  }
  if (href.startsWith("http")) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer" style={style}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a className={cls} href={href} style={style}>
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} href={href} style={style}>
      {children}
    </Link>
  );
}

/* ---------- cards ---------- */
export function IconCard({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <div className="ico">
        <Icon name={icon} />
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export function Logos({ names }: { names: string[] }) {
  return (
    <div className="logos">
      {names.map((n, i) => (
        <div key={i}>{n}</div>
      ))}
    </div>
  );
}

/* ---------- accordion ---------- */
export function Accordion({ items }: { items: [string, string][] }) {
  return (
    <div>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------- Elizabeth line strip ---------- */
export function LineStrip() {
  return (
    <div className="line">
      {elizabethLine.map((s) => (
        <div key={s} className={`stop${s === "Woolwich" ? " me" : ""}`}>
          <i />
          {s}
        </div>
      ))}
    </div>
  );
}
