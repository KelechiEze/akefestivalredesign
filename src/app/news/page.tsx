import type { Metadata } from "next";
import { NewsPage } from "@/components/features/news/news-page";

export const metadata: Metadata = { title: "News" };

/* News — filterable stories, video interviews, and the Ten Questions series. */
export default function Page() {
  return <NewsPage />;
}
