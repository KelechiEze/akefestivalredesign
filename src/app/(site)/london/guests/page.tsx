import type { Metadata } from "next";
import { LondonGuestsPage } from "@/components/features/london/london-subpages";

export const metadata: Metadata = { title: "Guests · Aké London" };

/* Aké London › Guests (line-up announced soon). */
export default function Page() {
  return <LondonGuestsPage />;
}
