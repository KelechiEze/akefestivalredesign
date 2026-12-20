/*
  Which status an order may move to from the admin (backend plan §4, status
  flow). Shared by the admin's buttons and the server action that checks
  them. pending, failed and cancelled are set by payments, not by hand.
*/
export type Status = "pending" | "paid" | "failed" | "cancelled" | "packed" | "shipped" | "ready_for_collection" | "completed" | "refunded";

export const STATUS_LABEL: Record<Status, string> = {
  pending: "Awaiting payment",
  paid: "Paid",
  failed: "Payment failed",
  cancelled: "Abandoned",
  packed: "Packed",
  shipped: "Shipped",
  ready_for_collection: "Ready to collect",
  completed: "Completed",
  refunded: "Refunded",
};

export function nextStatuses(current: Status, collecting: boolean): Status[] {
  switch (current) {
    case "paid":
      return collecting ? ["packed", "ready_for_collection", "refunded"] : ["packed", "shipped", "refunded"];
    case "packed":
      return collecting ? ["ready_for_collection", "refunded"] : ["shipped", "refunded"];
    case "shipped":
    case "ready_for_collection":
      return ["completed", "refunded"];
    case "completed":
      return ["refunded"];
    default:
      return [];
  }
}

/** Moving to these emails the customer. */
export const EMAILS_CUSTOMER: Status[] = ["shipped", "ready_for_collection", "refunded"];
