import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/guests  ·  Festival → Guests
  Replaces: https://akefestival.org/festival/guests/
*/
const route = routes.guests;

export const metadata: Metadata = { title: route.title };

export default function GuestsPage() {
  return <PagePlaceholder route={route} />;
}
