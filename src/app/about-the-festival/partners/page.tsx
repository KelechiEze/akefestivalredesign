import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /about-the-festival/partners  ·  About Us → Partners
  Replaces: https://akefestival.org/about-the-festival/partners/
*/
const route = routes.partners;

export const metadata: Metadata = { title: route.title };

export default function PartnersPage() {
  return <PagePlaceholder route={route} />;
}
