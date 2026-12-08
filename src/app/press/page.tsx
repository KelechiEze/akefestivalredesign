import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /press  ·  Media → Press
  Replaces: https://akefestival.org/press/
*/
const route = routes.press;

export const metadata: Metadata = { title: route.title };

export default function PressPage() {
  return <PagePlaceholder route={route} />;
}
