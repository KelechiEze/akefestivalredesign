import type { Metadata } from "next";
import { LondonApplyPage } from "@/components/features/london/london-subpages";

export const metadata: Metadata = { title: "Apply · Aké London" };

/* Aké London › Apply: volunteering, vendors and partners. */
export default function Page() {
  return <LondonApplyPage />;
}
