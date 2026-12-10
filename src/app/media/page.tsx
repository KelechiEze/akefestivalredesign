import type { Metadata } from "next";
import { MediaPage } from "@/components/features/media/media-page";

export const metadata: Metadata = { title: "Media" };

/* Media — Watch Live, Watch on demand, Gallery, Press. */
export default function Page() {
  return <MediaPage />;
}
