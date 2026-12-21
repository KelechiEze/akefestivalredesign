import type { Metadata } from "next";
import { PressPage } from "@/components/features/media/press-page";

export const metadata: Metadata = { title: "Press" };

/* Media › Press: the press release, the press pass and the press FAQs. */
export default function Page() {
  return <PressPage />;
}
