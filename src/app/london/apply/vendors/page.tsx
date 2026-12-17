import type { Metadata } from "next";
import { LondonStayTunedPage } from "@/components/features/london/london-subpages";

export const metadata: Metadata = { title: "Vendors · Aké London" };

/* Aké London › Apply › Vendors: not taking applications yet, so follow Aké's socials. */
export default function Page() {
  return <LondonStayTunedPage kind="vendors" />;
}
