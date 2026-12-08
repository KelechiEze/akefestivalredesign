import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/programme  ·  Festival → Programme
  Replaces: https://akefestival.org/festival/programme/
*/
const route = routes.programme;

export const metadata: Metadata = { title: route.title };

export default function ProgrammePage() {
  return <PagePlaceholder route={route} />;
}
