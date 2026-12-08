import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /whats-on/films  ·  What's On → Film
  Replaces: https://akefestival.org/whats-on/films/
*/
const route = routes.film;

export const metadata: Metadata = { title: route.title };

export default function FilmPage() {
  return <PagePlaceholder route={route} />;
}
