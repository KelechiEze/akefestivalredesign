/*
  Hero "festival dust": one layer of dots painted once as a repeating
  background and slid upward on the compositor (see @keyframes ake-dust).
*/

/* ------------------------------------------------------------------ */
/* Floating "festival dust": three layers of dots, each painted ONCE as  */
/* a repeating background and slid upward on the compositor. Three      */
/* layers at different speeds give depth for the cost of three textures.*/
/* ------------------------------------------------------------------ */
const DUST_COLORS = ["255,255,255", "255,255,255", "255,255,255", "240,120,47", "214,140,55"];

function dustLayer(seed: number, count: number, size: number, alpha: number) {
  const r = (n: number) => (((seed * 7919 + n * 104729) % 233280) + 233280) % 233280 / 233280;
  const dots = Array.from({ length: count }, (_, i) => {
    const c = DUST_COLORS[i % DUST_COLORS.length];
    const s = (size * (0.6 + r(i * 3 + 1) * 0.8)).toFixed(2);
    const a = (alpha * (0.5 + r(i * 3 + 2) * 0.5)).toFixed(2);
    return `radial-gradient(circle at ${(r(i * 3) * 100).toFixed(1)}% ${(r(i * 3 + 7) * 100).toFixed(1)}%, rgba(${c},${a}) ${s}px, transparent ${(+s + 0.8).toFixed(2)}px)`;
  });
  return dots.join(",");
}
// one layer, mixed dot sizes: a single compositor texture for the whole effect
const DUST = [{ bg: [dustLayer(1, 22, 1.1, 0.7), dustLayer(2, 14, 1.7, 0.75), dustLayer(3, 8, 2.3, 0.8)].join(","), dur: "44s" }];

export function HeroDust({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none overflow-hidden ${className ?? ""}`} aria-hidden>
      {DUST.map((l, i) => (
        <div
          key={i}
          className="anim absolute inset-x-0 top-0 h-[200%]"
          style={{
            backgroundImage: l.bg,
            backgroundSize: "100% 50%",
            backgroundRepeat: "repeat-y",
            animation: `ake-dust ${l.dur} linear infinite`,
          }}
        />
      ))}
    </div>
  );
}
