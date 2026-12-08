import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /whats-on/poetry  ·  What's On → Poetry
  Replaces: https://akefestival.org/whats-on/poetry/
*/
const route = routes.poetry;

export const metadata: Metadata = { title: route.title };

export default function PoetryPage() {
  return <PagePlaceholder route={route} />;
}
