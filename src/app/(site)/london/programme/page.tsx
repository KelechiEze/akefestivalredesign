import type { Metadata } from "next";
import { LondonProgrammePage } from "@/components/features/london/london-subpages";

export const metadata: Metadata = { title: "Programme · Aké London" };

/*
  Aké London › Programme: the one-day programme as a table, and its PDF.
  Hidden until launch: while PROGRAMME_LIVE (src/lib/site/flags.ts) is
  false, next.config.ts sends this address to About the day.
*/
export default function Page() {
  return <LondonProgrammePage />;
}
