import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /press-pass  ·  Media → Press Pass
  Replaces: https://akefestival.org/press-pass/
*/
const route = routes.pressPass;

export const metadata: Metadata = { title: route.title };

export default function PressPassPage() {
  return <PagePlaceholder route={route} />;
}
