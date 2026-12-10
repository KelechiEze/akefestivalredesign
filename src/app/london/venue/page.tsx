import type { Metadata } from "next";
import { VenuePage } from "@/components/features/london/venue-page";

export const metadata: Metadata = { title: "Venue & Travel · Aké London" };

/* Aké London — Venue & Travel. */
export default function Page() {
  return <VenuePage />;
}
