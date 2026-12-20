/* Status pills for orders, payments, entries and log levels. */
import { STATUS_LABEL, type Status } from "@/lib/admin/order-flow";
import { PAYMENT_LABEL, PAYMENT_TONE, STATUS_TONE } from "./format";

export function OrderBadge({ status }: { status: string }) {
  const s = status as Status;
  return <span className={`ad-st ${STATUS_TONE[s] ?? "grey"}`}>{STATUS_LABEL[s] ?? status}</span>;
}

export function PaymentBadge({ state }: { state: string }) {
  return <span className={`ad-st ${PAYMENT_TONE[state] ?? "grey"}`}>{PAYMENT_LABEL[state] ?? state}</span>;
}

const ENTRY_TONE: Record<string, string> = { new: "red", read: "blue", done: "green" };
const ENTRY_LABEL: Record<string, string> = { new: "New", read: "Read", done: "Done" };
export function EntryBadge({ status }: { status: string }) {
  return <span className={`ad-st ${ENTRY_TONE[status] ?? "grey"}`}>{ENTRY_LABEL[status] ?? status}</span>;
}

const LEVEL_TONE: Record<string, string> = { info: "blue", warn: "amber", error: "red" };
export function LevelBadge({ level, children }: { level: string; children: React.ReactNode }) {
  return <span className={`ad-st ${LEVEL_TONE[level] ?? "grey"}`}>{children}</span>;
}

export function Tone({ tone, children }: { tone: string; children: React.ReactNode }) {
  return <span className={`ad-st ${tone}`}>{children}</span>;
}
