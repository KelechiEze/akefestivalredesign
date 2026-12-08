import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /theme  ·  Festival → Theme
  Replaces: https://akefestival.org/theme/
*/
const route = routes.theme;

export const metadata: Metadata = { title: route.title };

export default function ThemePage() {
  return <PagePlaceholder route={route} />;
}
