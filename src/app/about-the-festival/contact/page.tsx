import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /about-the-festival/contact  ·  About Us → Contact Us
  Replaces: https://akefestival.org/about-the-festival/contact/
*/
const route = routes.contact;

export const metadata: Metadata = { title: route.title };

export default function ContactPage() {
  return <PagePlaceholder route={route} />;
}
