import type { Metadata } from "next";
import { TicketsPage } from "@/components/features/london/tickets-page";

export const metadata: Metadata = { title: "Tickets · Aké London" };

/* Aké London — Tickets. Prices stay £[price] until confirmed. */
export default function Page() {
  return <TicketsPage />;
}
