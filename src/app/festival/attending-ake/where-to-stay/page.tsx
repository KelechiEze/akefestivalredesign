import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/attending-ake/where-to-stay  ·  Festival → Where To Stay
  Replaces: https://akefestival.org/festival/attending-ake/where-to-stay/
*/
const route = routes.whereToStay;

export const metadata: Metadata = { title: route.title };

export default function WhereToStayPage() {
  return <PagePlaceholder route={route} />;
}
