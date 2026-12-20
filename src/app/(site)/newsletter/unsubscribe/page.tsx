import type { Metadata } from "next";
import { UnsubscribePage } from "@/components/features/newsletter/unsubscribe-page";

export const metadata: Metadata = {
  title: "Unsubscribe",
  description: "Stop the Aké newsletter.",
  robots: { index: false },
};

/* Where the unsubscribe link in each newsletter lands (front end only for now). */
export default function Page() {
  return <UnsubscribePage />;
}
