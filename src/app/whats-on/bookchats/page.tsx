import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /whats-on/bookchats  ·  What's On → Bookchats
  Replaces: https://akefestival.org/whats-on/bookchats/
*/
const route = routes.bookchats;

export const metadata: Metadata = { title: route.title };

export default function BookchatsPage() {
  return <PagePlaceholder route={route} />;
}
