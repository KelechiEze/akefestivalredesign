import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /festival/register  ·  Festival → Register
  Replaces: https://akefestival.org/festival/register/
*/
const route = routes.register;

export const metadata: Metadata = { title: route.title };

export default function RegisterPage() {
  return <PagePlaceholder route={route} />;
}
