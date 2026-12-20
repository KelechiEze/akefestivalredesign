import type { Metadata } from "next";
import { LagosSubHead } from "@/components/features/lagos/subpages";
import { VenueBlock } from "@/components/features/lagos/venue";

export const metadata: Metadata = { title: "Venue · Aké Lagos" };

/* Aké Lagos › Venue: the venue and where to stay. */
export default function Page() {
  return (
    <div className="lg">
      <LagosSubHead compact title="Venue" />
      <VenueBlock />
    </div>
  );
}
