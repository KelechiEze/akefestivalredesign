import type { Metadata } from "next";
import { NewsPage } from "@/components/features/news/news-page";
import { SocialSection } from "@/components/features/news/social";

export const metadata: Metadata = { title: "News" };

/* News — stories, the newsletter, the social wall (loaded on the server, refreshed hourly) and Ten Questions. */
export default function Page() {
  return <NewsPage social={<SocialSection />} />;
}
