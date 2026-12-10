import type { Metadata } from "next";
import { AboutPage } from "@/components/features/about/about-page";

export const metadata: Metadata = { title: "About Us" };

/* About Us — Book Buzz Foundation, partners, contact, privacy policy and site map. */
export default function Page() {
  return <AboutPage />;
}
