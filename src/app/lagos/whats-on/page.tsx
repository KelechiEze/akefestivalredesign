import type { Metadata } from "next";
import { WhatsOnPage } from "@/components/features/lagos/whats-on";

export const metadata: Metadata = { title: "What's On · Aké Lagos" };

/* Aké Lagos › What's On: every strand on one page, then the Marketplace. */
export default function Page() {
  return (
    <div className="lg">
      <WhatsOnPage />
    </div>
  );
}
