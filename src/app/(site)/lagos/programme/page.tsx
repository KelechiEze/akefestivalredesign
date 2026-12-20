import type { Metadata } from "next";
import { ProgrammeBlock } from "@/components/features/lagos/sections";
import { LagosSubHead } from "@/components/features/lagos/subpages";

export const metadata: Metadata = { title: "Programme · Aké Lagos" };

/* Aké Lagos › Programme: the three days (the venue has its own page, /lagos/venue). */
export default function Page() {
  return (
    <div className="lg">
      <LagosSubHead compact title="Programme" />
      <ProgrammeBlock />
    </div>
  );
}
