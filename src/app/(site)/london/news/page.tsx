import type { Metadata } from "next";
import { NewsPage } from "@/components/features/news/news-page";
import { SocialSection } from "@/components/features/news/social";

export const metadata: Metadata = { title: "News · Aké London" };

/* Aké London › News: London stories only. */
export default function Page() {
  return <NewsPage city="London" social={<SocialSection />} />;
}
