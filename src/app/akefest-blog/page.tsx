import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /akefest-blog  ·  Blog → Blog
  Replaces: https://akefestival.org/akefest-blog/
*/
const route = routes.blog;

export const metadata: Metadata = { title: route.title };

export default function BlogPage() {
  return <PagePlaceholder route={route} />;
}
