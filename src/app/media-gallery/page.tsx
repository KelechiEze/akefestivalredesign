import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { routes } from "@/lib/routes";

/*
  /media-gallery  ·  Media → Gallery
  Replaces: https://akefestival.org/media-gallery/
*/
const route = routes.gallery;

export const metadata: Metadata = { title: route.title };

export default function GalleryPage() {
  return <PagePlaceholder route={route} />;
}
