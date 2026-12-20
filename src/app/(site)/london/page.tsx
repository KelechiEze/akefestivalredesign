import type { Metadata } from "next";
import { LondonPage } from "@/components/features/london/london-page";

export const metadata: Metadata = { title: "Aké London · Saturday 3 July 2027" };

/* Aké London — About the day. */
export default function Page() {
  return <LondonPage />;
}
