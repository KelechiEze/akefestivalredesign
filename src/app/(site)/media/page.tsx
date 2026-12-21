import type { Metadata } from "next";
import { MediaPage } from "@/components/features/media/media-page";

export const metadata: Metadata = { title: "Watch on demand" };

/* Media › Watch on demand (Gallery and Press have pages of their own). */
export default function Page() {
  return <MediaPage />;
}
