import type { Metadata } from "next";
import { NewsPage } from "@/components/features/news/news-page";
import { SocialSection } from "@/components/features/news/social";

export const metadata: Metadata = { title: "News" };

/* News: every story, Lagos and London, the newsletter and the social wall (loaded on the server, refreshed hourly). */
export default function Page() {
  return <NewsPage social={<SocialSection />} />;
}
