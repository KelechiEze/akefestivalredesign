import type { Metadata } from "next";
import { GalleryPage } from "@/components/features/media/gallery-page";

export const metadata: Metadata = { title: "Gallery" };

/* Media › Gallery: the photo cloud, then every festival year as a photo tile. */
export default function Page() {
  return <GalleryPage />;
}
