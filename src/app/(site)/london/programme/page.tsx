import type { Metadata } from "next";
import { LondonProgrammePage } from "@/components/features/london/london-subpages";

export const metadata: Metadata = { title: "Programme · Aké London" };

/* Aké London › Programme: the day, 09:00 to 21:00. */
export default function Page() {
  return <LondonProgrammePage />;
}
