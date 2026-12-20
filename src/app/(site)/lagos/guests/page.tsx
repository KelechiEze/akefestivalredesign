import type { Metadata } from "next";
import { GuestsBlock } from "@/components/features/lagos/sections";
import { LagosSubHead } from "@/components/features/lagos/subpages";

export const metadata: Metadata = { title: "Guests · Aké Lagos" };

/* Aké Lagos › Guests. */
export default function Page() {
  return (
    <div className="lg">
      <LagosSubHead compact title="Guests" />
      <GuestsBlock />
    </div>
  );
}
