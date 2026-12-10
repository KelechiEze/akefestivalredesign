import type { Metadata } from "next";
import { LondonPartnersPage } from "@/components/features/london/partners-page";

export const metadata: Metadata = { title: "Partners · Aké London" };

/* Aké London — partnership packages and stand applications. */
export default function Page() {
  return <LondonPartnersPage />;
}
