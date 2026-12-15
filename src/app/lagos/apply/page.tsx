import type { Metadata } from "next";
import { InvolvedBlock, RegisterBlock } from "@/components/features/lagos/sections";
import { LagosSubHead } from "@/components/features/lagos/subpages";

export const metadata: Metadata = { title: "Apply · Aké Lagos" };

/* Aké Lagos › Apply: volunteering, vendors and press, then registration for 2027. */
export default function Page() {
  return (
    <div className="lg lg-apply">
      <LagosSubHead compact title="Apply" />
      <InvolvedBlock />
      <RegisterBlock />
    </div>
  );
}
