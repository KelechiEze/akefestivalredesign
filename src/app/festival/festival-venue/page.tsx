import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/festival-venue  ·  Festival → Festival Venue
  Replaces: https://akefestival.org/festival/festival-venue/
*/
const route = routes.venue;

export const metadata: Metadata = { title: route.title };

export default function VenuePage() {
  return <PagePlaceholder route={route} />;
}
