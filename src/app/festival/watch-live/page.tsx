import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/watch-live  ·  Festival → Watch Live
  Replaces: https://akefestival.org/festival/watch-live/
*/
const route = routes.watchLive;

export const metadata: Metadata = { title: route.title };

export default function WatchLivePage() {
  return <PagePlaceholder route={route} />;
}
