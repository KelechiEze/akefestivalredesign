import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /whats-on/festival-bookshop  ·  What's On → Bookstore
  Replaces: https://akefestival.org/whats-on/festival-bookshop/
*/
const route = routes.bookstore;

export const metadata: Metadata = { title: route.title };

export default function BookstorePage() {
  return <PagePlaceholder route={route} />;
}
