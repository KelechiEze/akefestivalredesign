import type { Metadata } from "next";
import { NewsPage } from "@/components/features/news/news-page";
import { SocialSection } from "@/components/features/news/social";

export const metadata: Metadata = { title: "News · Aké Lagos" };

/* Aké Lagos › News: Lagos stories only, with Ten Questions. */
export default function Page() {
  return <NewsPage city="Lagos" social={<SocialSection />} />;
}
