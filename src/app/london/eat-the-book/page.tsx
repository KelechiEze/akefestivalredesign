import type { Metadata } from "next";
import { EatPage } from "@/components/features/london/eat-the-book-page";

export const metadata: Metadata = { title: "Eat the Book · Aké London" };

/* Aké London — Eat the Book, the food-from-novels lunch. */
export default function Page() {
  return <EatPage />;
}
