import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /whats-on/panel-discussions  ·  What's On → Panel Discussions
  Replaces: https://akefestival.org/whats-on/panel-discussions/
*/
const route = routes.panels;

export const metadata: Metadata = { title: route.title };

export default function PanelsPage() {
  return <PagePlaceholder route={route} />;
}
