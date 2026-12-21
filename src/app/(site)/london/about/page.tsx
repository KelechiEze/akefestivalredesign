import type { Metadata } from "next";
import { AboutPage } from "@/components/features/about/about-page";

export const metadata: Metadata = { title: "About Us · Aké London" };

/* Aké London › About Us: as /about, with Aké London's collaborators and its own contact section (in blue). */
export default function Page() {
  return <AboutPage city="London" />;
}
