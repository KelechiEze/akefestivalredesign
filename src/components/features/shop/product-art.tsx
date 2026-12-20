/*
  Drawn product shots for the Aké shop: each product in the colour chosen,
  with its print, on the shop's light grey ground, so every colour of every
  piece has a clean picture until real product photography exists.

  AkeMark is the Aké logo redrawn as vector (the three stacked rings and the
  wordmark), in brand colours on light goods and in light colours on dark.
  Views: "front", "back" (the other side) and "detail" (a close-up of the print).
*/
import { useId } from "react";
import type { Colour, Print, Product } from "@/lib/shop/catalog";

export type View = "front" | "back" | "detail";

/* ---------- the Aké mark ---------- */
function Rings({ light, x = 0, y = 0, s = 1 }: { light?: boolean; x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
      <ellipse cx="22" cy="12" rx="13" ry="7" stroke="#f38a32" strokeWidth="4" />
      <ellipse cx="25" cy="32" rx="19" ry="9" stroke={light ? "#ff7468" : "#c4302a"} strokeWidth="4.5" />
      <ellipse cx="30" cy="57" rx="28" ry="12" stroke={light ? "#ffe3dc" : "#6e1010"} strokeWidth="5" />
    </g>
  );
}
/** the full mark, 200 × 80 at scale 1, drawn from its top-left corner */
export function AkeMark({ light, x = 0, y = 0, s = 1, sub = true }: { light?: boolean; x?: number; y?: number; s?: number; sub?: boolean }) {
  const ink = light ? "#ffffff" : "#ad1f1f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Rings light={light} />
      <text x="68" y="58" fill={ink} fontSize="56" fontWeight="500" letterSpacing="2" fontFamily="var(--font-inter), Arial, sans-serif">
        AKÉ
      </text>
      {sub && (
        <text x="70" y="77" fill={ink} fontSize="10.5" fontWeight="700" letterSpacing="0.6" fontFamily="var(--font-inter), Arial, sans-serif">
          ARTS &amp; BOOK FESTIVAL
        </text>
      )}
    </g>
  );
}

/* ---------- prints, centred on (cx, cy), about w wide ---------- */
function PrintArt({ print, light, cx, cy, w, side }: { print: Print; light: boolean; cx: number; cy: number; w: number; side: "front" | "back" }) {
  const ink = light ? "#fff" : "#1d1515";
  const accent = light ? "#ffb27a" : "#ad1f1f";
  const font = "var(--font-inter), Arial, sans-serif";
  if (side === "back") {
    return (
      <text x={cx} y={cy} textAnchor="middle" fill={ink} opacity="0.75" fontSize={w * 0.09} fontWeight="700" letterSpacing="1" fontFamily={font}>
        akefestival.org
      </text>
    );
  }
  switch (print) {
    case "chest":
      return <AkeMark light={light} x={cx - (w * 0.5) / 2} y={cy - (w * 0.5 * 0.4) / 2} s={(w * 0.5) / 200} />;
    case "wordmark":
      return <AkeMark light={light} x={cx - w / 2} y={cy - (w * 0.4) / 2} s={w / 200} />;
    case "rings":
      return <Rings light={light} x={cx - w * 0.22} y={cy - w * 0.2} s={(w * 0.44) / 60} />;
    case "theme":
      return (
        <g fontFamily={font} textAnchor="middle">
          <Rings light={light} x={cx - w * 0.09} y={cy - w * 0.42} s={(w * 0.18) / 60} />
          <text x={cx} y={cy + w * 0.02} fill={ink} fontSize={w * 0.17} fontWeight="900" letterSpacing="-0.5">
            NATIVE
          </text>
          <text x={cx} y={cy + w * 0.19} fill={accent} fontSize={w * 0.117} fontWeight="900">
            INTELLIGENCE
          </text>
          <text x={cx} y={cy + w * 0.31} fill={ink} opacity="0.7" fontSize={w * 0.055} fontWeight="700" letterSpacing="2">
            AKÉ 2026 · LAGOS
          </text>
        </g>
      );
    case "london":
      return (
        <g fontFamily={font} textAnchor="middle">
          <text x={cx} y={cy} fill={ink} fontSize={w * 0.3} fontWeight="500" letterSpacing="2">
            AKÉ
          </text>
          <text x={cx} y={cy + w * 0.15} fill={accent} fontSize={w * 0.12} fontWeight="900" letterSpacing="4">
            LONDON
          </text>
          <text x={cx} y={cy + w * 0.26} fill={ink} opacity="0.7" fontSize={w * 0.055} fontWeight="700" letterSpacing="2">
            3 · 7 · 2027 · WOOLWICH
          </text>
        </g>
      );
  }
}

/* ---------- the pieces ---------- */
const TEE =
  "M142 58 L98 72 L38 122 L72 182 L106 164 L106 362 L294 362 L294 164 L328 182 L362 122 L302 72 L258 58 C248 84 226 98 200 98 C174 98 152 84 142 58 Z";

function Shade({ id, clip }: { id: string; clip: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sh`} x1="0" x2="1" y1="0" y2="0.3">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <path d={clip} fill={`url(#${id}-sh)`} />
    </>
  );
}

function Tee({ c, print, side, id }: { c: Colour; print: Print; side: "front" | "back"; id: string }) {
  const light = !!c.light;
  return (
    <g>
      <ellipse cx="200" cy="372" rx="120" ry="8" fill="#000" opacity="0.07" />
      <path d={TEE} fill={c.hex} stroke="rgba(0,0,0,.14)" strokeWidth="1.2" strokeLinejoin="round" />
      <Shade id={id} clip={TEE} />
      {/* collar, sleeve hems and a soft fold */}
      <path
        d={side === "front" ? "M142 58 C152 84 174 98 200 98 C226 98 248 84 258 58" : "M142 58 C160 70 180 74 200 74 C220 74 240 70 258 58"}
        fill="none"
        stroke="rgba(0,0,0,.22)"
        strokeWidth="5"
      />
      <path d="M72 182 L106 164 M328 182 L294 164" stroke="rgba(0,0,0,.12)" strokeWidth="2" />
      <path d="M150 230 C170 250 160 300 172 350" fill="none" stroke="rgba(0,0,0,.05)" strokeWidth="10" strokeLinecap="round" />
      {side === "front" && print === "chest" ? (
        <PrintArt print="chest" light={light} cx={244} cy={142} w={100} side="front" />
      ) : side === "front" ? (
        <PrintArt print={print} light={light} cx={200} cy={205} w={print === "wordmark" ? 150 : 170} side="front" />
      ) : (
        <PrintArt print={print} light={light} cx={200} cy={120} w={120} side="back" />
      )}
    </g>
  );
}

function Mug({ c, print, side, id, enamel }: { c: Colour; print: Print; side: "front" | "back"; id: string; enamel?: boolean }) {
  const light = !!c.light;
  const body = enamel ? "M100 150 L100 300 Q100 322 122 322 L258 322 Q280 322 280 300 L280 150 Z" : "M108 112 L108 316 Q108 336 128 336 L252 336 Q272 336 272 316 L272 112 Z";
  const top = enamel ? 150 : 112;
  const handle = enamel ? "M280 180 C340 180 340 270 280 270" : "M272 150 C338 150 338 272 272 272";
  const hx = side === "back" ? -1 : 1;
  return (
    <g transform={side === "back" ? "translate(400 0) scale(-1 1)" : undefined}>
      <ellipse cx="190" cy={enamel ? 330 : 344} rx="105" ry="9" fill="#000" opacity="0.08" />
      <path d={handle} fill="none" stroke={c.hex} strokeWidth="20" strokeLinecap="round" />
      <path d={handle} fill="none" stroke="rgba(0,0,0,.14)" strokeWidth="20" strokeLinecap="round" strokeDasharray="1 0" opacity="0.35" />
      <path d={body} fill={c.hex} stroke="rgba(0,0,0,.12)" strokeWidth="1.2" />
      <Shade id={id} clip={body} />
      <ellipse cx="190" cy={top} rx={enamel ? 90 : 82} ry="10" fill={enamel ? "#c9c9cc" : c.hex} stroke="rgba(0,0,0,.18)" strokeWidth={enamel ? 4 : 1.5} />
      <ellipse cx="190" cy={top + 1} rx={enamel ? 82 : 76} ry="7" fill="#3a2a22" opacity="0.55" />
      {enamel && <path d={`M100 316 Q100 324 112 326 L268 326 Q280 324 280 316`} fill="none" stroke="#c9c9cc" strokeWidth="4" />}
      <g transform={side === "back" ? `translate(380 0) scale(${hx} 1)` : undefined}>
        {side === "front" ? (
          <PrintArt print={print === "chest" ? "rings" : print} light={light} cx={190} cy={enamel ? 238 : 226} w={print === "theme" ? 140 : 120} side="front" />
        ) : (
          <PrintArt print="wordmark" light={light} cx={190} cy={enamel ? 238 : 226} w={130} side="front" />
        )}
      </g>
    </g>
  );
}

function SteelBottle({ c, print, side, id }: { c: Colour; print: Print; side: "front" | "back"; id: string }) {
  const light = !!c.light;
  const body = "M150 120 Q150 104 166 100 L234 100 Q250 104 250 120 L250 344 Q250 366 228 366 L172 366 Q150 366 150 344 Z";
  return (
    <g>
      <ellipse cx="200" cy="370" rx="62" ry="7" fill="#000" opacity="0.08" />
      <rect x="168" y="44" width="64" height="48" rx="9" fill="#2a2a2e" />
      <rect x="176" y="34" width="48" height="16" rx="6" fill="#38383d" />
      <rect x="172" y="88" width="56" height="16" rx="4" fill="#9a9aa1" />
      <path d={body} fill={c.hex} stroke="rgba(0,0,0,.14)" strokeWidth="1.2" />
      <Shade id={id} clip={body} />
      <rect x="160" y="116" width="10" height="236" rx="5" fill="#fff" opacity="0.16" />
      {side === "front" ? (
        <g transform="rotate(-90 200 236)">
          <PrintArt print={print} light={light} cx={200} cy={236} w={150} side="front" />
        </g>
      ) : (
        <PrintArt print="rings" light={light} cx={200} cy={236} w={70} side="front" />
      )}
    </g>
  );
}

function SportsBottle({ c, side, id }: { c: Colour; side: "front" | "back"; id: string }) {
  const light = !!c.light;
  const body = "M156 132 Q156 116 170 112 L230 112 Q244 116 244 132 L252 340 Q252 366 228 366 L172 366 Q148 366 148 340 Z";
  return (
    <g>
      <ellipse cx="200" cy="370" rx="64" ry="7" fill="#000" opacity="0.08" />
      <path d="M186 40 L214 40 L218 66 L182 66 Z" fill="#f4f1ea" stroke="rgba(0,0,0,.15)" />
      <rect x="166" y="62" width="68" height="52" rx="10" fill="#f4f1ea" stroke="rgba(0,0,0,.15)" />
      <path d="M234 74 C262 78 262 104 234 106" fill="none" stroke="#f4f1ea" strokeWidth="7" />
      <path d={body} fill={c.hex} stroke="rgba(0,0,0,.14)" strokeWidth="1.2" />
      <Shade id={id} clip={body} />
      <path d="M154 190 L246 190 M154 196 L246 196" stroke="rgba(0,0,0,.12)" strokeWidth="2" />
      {side === "front" ? (
        <PrintArt print="rings" light={light} cx={200} cy={270} w={92} side="front" />
      ) : (
        <PrintArt print="wordmark" light={light} cx={200} cy={270} w={86} side="front" />
      )}
    </g>
  );
}

function RingsKeyholder({ c, side }: { c: Colour; side: "front" | "back" }) {
  return (
    <g>
      <circle cx="200" cy="78" r="34" fill="none" stroke="#b8b8bf" strokeWidth="7" />
      <circle cx="200" cy="78" r="34" fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" strokeDasharray="30 200" />
      <path d="M200 112 L200 136" stroke="#9e9ea6" strokeWidth="6" strokeLinecap="round" />
      <circle cx="200" cy="142" r="8" fill="none" stroke="#9e9ea6" strokeWidth="4" />
      <g transform={side === "back" ? "translate(400 0) scale(-1 1)" : undefined}>
        {/* the three rings, cut in acrylic */}
        <g fill="none" strokeLinecap="round">
          <ellipse cx="196" cy="176" rx="34" ry="18" stroke="#f38a32" strokeWidth="13" />
          <ellipse cx="203" cy="226" rx="52" ry="24" stroke={c.hex} strokeWidth="14" />
          <ellipse cx="212" cy="292" rx="76" ry="32" stroke="#6e1010" strokeWidth="15" />
          <ellipse cx="203" cy="226" rx="52" ry="24" stroke="#fff" strokeWidth="2" opacity="0.35" strokeDasharray="40 300" />
        </g>
      </g>
      <ellipse cx="212" cy="352" rx="80" ry="7" fill="#000" opacity="0.07" />
    </g>
  );
}

function LeatherKeyholder({ c, side, id }: { c: Colour; side: "front" | "back"; id: string }) {
  const light = !!c.light;
  const tag = "M158 150 Q158 128 180 128 L220 128 Q242 128 242 150 L242 336 Q242 352 226 352 L174 352 Q158 352 158 336 Z";
  return (
    <g>
      <circle cx="200" cy="72" r="32" fill="none" stroke="#c9a24d" strokeWidth="7" />
      <path d="M200 104 L200 132" stroke="#b58e3c" strokeWidth="6" strokeLinecap="round" />
      <path d={tag} fill={c.hex} stroke="rgba(0,0,0,.2)" strokeWidth="1.5" />
      <Shade id={id} clip={tag} />
      <path d="M170 142 L230 142 L230 340 L170 340 Z" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1.6" strokeDasharray="4 5" />
      <circle cx="200" cy="148" r="7" fill="#c9a24d" />
      <g opacity={light ? 0.75 : 0.55}>
        {side === "front" ? (
          <g transform="rotate(-90 200 250)">
            <AkeMark light={light} x={200 - 75} y={250 - 30} s={0.75} sub={false} />
          </g>
        ) : (
          <Rings light={light} x={176} y={218} s={0.8} />
        )}
      </g>
      <ellipse cx="200" cy="362" rx="56" ry="6" fill="#000" opacity="0.08" />
    </g>
  );
}

/** One product, drawn. `zoom` frames the print for the detail view. */
export function ProductArt(props: { p: Product; colour?: Colour; view?: View; className?: string }) {
  const id = useId().replace(/:/g, "");
  return drawProduct({ ...props, id });
}

/** The drawing itself, without hooks, so the server can also turn it into a PNG for emails (src/server/email/product-png.ts). */
export function drawProduct({ p, colour, view = "front", className, id }: { p: Product; colour?: Colour; view?: View; className?: string; id: string }) {
  const c = colour ?? p.colours[0];
  const side = view === "back" ? "back" : "front";
  const print = p.print ?? "chest";
  // the detail view zooms on where the print sits
  const box =
    view !== "detail"
      ? "0 0 400 400"
      : p.kind === "tshirts"
        ? print === "chest"
          ? "184 92 120 120"
          : "100 110 200 200"
        : p.kind === "mugs"
          ? "100 140 180 180"
          : p.kind === "bottles"
            ? "130 150 140 140"
            : "120 140 160 160";
  return (
    <svg className={className} viewBox={box} role="img" aria-label={`${p.name}${c ? `, ${c.name}` : ""}`} preserveAspectRatio="xMidYMid meet">
      {p.kind === "tshirts" && <Tee c={c} print={print} side={side} id={id} />}
      {p.kind === "mugs" && <Mug c={c} print={print} side={side} id={id} enamel={p.id === "enamel-mug"} />}
      {p.kind === "bottles" && (p.id === "sports-bottle" ? <SportsBottle c={c} side={side} id={id} /> : <SteelBottle c={c} print={print} side={side} id={id} />)}
      {p.kind === "keyholders" && (p.id === "rings-keyholder" ? <RingsKeyholder c={c} side={side} /> : <LeatherKeyholder c={c} side={side} id={id} />)}
    </svg>
  );
}
