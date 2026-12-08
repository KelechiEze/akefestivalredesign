import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/apply/volunteering  ·  Festival → Volunteering
  Replaces: https://akefestival.org/festival/apply/volunteering/
*/
const route = routes.volunteering;

export const metadata: Metadata = { title: route.title };

export default function VolunteeringPage() {
  return <PagePlaceholder route={route} />;
}
