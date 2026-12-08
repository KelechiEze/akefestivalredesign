import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /about-the-festival  ·  About Us → About the Festival
  Replaces: https://akefestival.org/about-the-festival/
*/
const route = routes.about;

export const metadata: Metadata = { title: route.title };

export default function AboutPage() {
  return <PagePlaceholder route={route} />;
}
