import type { Metadata } from "next";
import { ProgrammeBlock } from "@/components/features/lagos/sections";
import { LagosSubHead } from "@/components/features/lagos/subpages";
import { VenueBlock } from "@/components/features/lagos/venue";
import { SectionDock } from "@/components/shared/section-dock";

export const metadata: Metadata = { title: "Programme · Aké Lagos" };

/* Aké Lagos › Programme: the three days, then the venue and where to stay. */
export default function Page() {
  return (
    <div className="lg">
      <LagosSubHead compact title="Programme" />
      <ProgrammeBlock />
      <VenueBlock />
      <SectionDock
        items={[
          { id: "programme", label: "Programme" },
          { id: "venue", label: "Venue" },
        ]}
      />
    </div>
  );
}
