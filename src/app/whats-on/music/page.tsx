import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /whats-on/music  ·  What's On → Music
  Replaces: https://akefestival.org/whats-on/music/
*/
const route = routes.music;

export const metadata: Metadata = { title: route.title };

export default function MusicPage() {
  return <PagePlaceholder route={route} />;
}
