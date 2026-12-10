import type { Metadata } from "next";
import { ReviewPage } from "@/components/features/review/review-page";

export const metadata: Metadata = { title: "The Aké Review" };

/* Aké Review — the journal: past issues and the back-copies order (paid at Ouida Books). */
export default function Page() {
  return <ReviewPage />;
}
