import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/apply/vendors  ·  Festival → Vendors
  Replaces: https://akefestival.org/festival/apply/vendors/
*/
const route = routes.vendors;

export const metadata: Metadata = { title: route.title };

export default function VendorsPage() {
  return <PagePlaceholder route={route} />;
}
