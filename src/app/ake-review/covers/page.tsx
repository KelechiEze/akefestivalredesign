import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /ake-review/covers  ·  Aké Review → Aké Review Covers
  Replaces: https://akefestival.org/ake-review/covers/
*/
const route = routes.covers;

export const metadata: Metadata = { title: route.title };

export default function CoversPage() {
  return <PagePlaceholder route={route} />;
}
