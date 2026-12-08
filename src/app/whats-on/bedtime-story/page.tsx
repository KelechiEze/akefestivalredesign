import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /whats-on/bedtime-story  ·  What's On → Bedtime Story
  Replaces: https://akefestival.org/whats-on/bedtime-story/
*/
const route = routes.bedtimeStory;

export const metadata: Metadata = { title: route.title };

export default function BedtimeStoryPage() {
  return <PagePlaceholder route={route} />;
}
