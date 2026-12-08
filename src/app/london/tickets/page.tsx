import type { Metadata } from "next";
import { TicketsBody } from "@/components/features/interactive";

export const metadata: Metadata = { title: "Tickets · Aké London" };

/* Aké London — Tickets. Prices stay £[price] until confirmed. */
export default function LondonTicketsPage() {
  return (
    <>
      <div className="banner">Early bird price until a date to be set · Line-up announced soon</div>
      <TicketsBody />
    </>
  );
}
