import type { Metadata } from "next";
import { GuestsBlock } from "@/components/features/lagos/sections";
import { LagosSubHead } from "@/components/features/lagos/subpages";

export const metadata: Metadata = { title: "Aké Festival 2026 guests · Aké Lagos" };

/* Aké Lagos › Guests: who came to Aké Festival 2026 (no longer on the /lagos overview). */
export default function Page() {
  return (
    <div className="lg">
      <LagosSubHead compact title="Aké Festival 2026 guests" />
      <GuestsBlock />
    </div>
  );
}
