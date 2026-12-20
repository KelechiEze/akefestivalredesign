import type { Metadata } from "next";
import { ApplyPage } from "@/components/features/lagos/subpages";

export const metadata: Metadata = { title: "Volunteering · Aké Lagos" };

/* Aké Lagos › Apply › Volunteering. */
export default function Page() {
  return (
    <div className="lg">
      <ApplyPage kind="volunteering" />
    </div>
  );
}
