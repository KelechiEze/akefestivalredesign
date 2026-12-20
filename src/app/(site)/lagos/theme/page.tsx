import type { Metadata } from "next";
import { ThemeBlock } from "@/components/features/lagos/sections";
import { LagosSubHead } from "@/components/features/lagos/subpages";

export const metadata: Metadata = { title: "Theme · Aké Lagos" };

/* Aké Lagos › Theme: the 2026 theme, Native Intelligence. */
export default function Page() {
  return (
    <div className="lg">
      <LagosSubHead compact title="Theme" />
      <ThemeBlock />
    </div>
  );
}
