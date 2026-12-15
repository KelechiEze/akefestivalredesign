import type { Metadata } from "next";
import { ApplyPage } from "@/components/features/lagos/subpages";

export const metadata: Metadata = { title: "Vendors · Aké Lagos" };

/* Aké Lagos › Apply › Vendors. */
export default function Page() {
  return (
    <div className="lg">
      <ApplyPage kind="vendors" />
    </div>
  );
}
