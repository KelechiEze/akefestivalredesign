/* Formatting for the admin (works on the server and in the browser). Times are Lagos time. */
import type { Status } from "@/lib/admin/order-flow";

export const money = (n: number, currency: string = "NGN") =>
  currency === "GBP" ? `£${n.toLocaleString("en-GB", { maximumFractionDigits: 2 })}` : `₦${Math.round(n).toLocaleString("en-NG")}`;

const dt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const dtYear = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export function when(t: number): string {
  if (!t) return "—";
  const sameYear = new Date(t).getFullYear() === new Date().getFullYear();
  return (sameYear ? dt : dtYear).format(t);
}

export function ago(t: number, now = Date.now()): string {
  if (!t) return "—";
  const s = Math.max(0, Math.round((now - t) / 1000));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d} day${d === 1 ? "" : "s"} ago`;
  return when(t);
}

export function initials(name: string): string {
  const parts = name.replace(/[^\p{L}\p{N}@ ]/gu, " ").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const AVATAR_COLOURS = ["#ad1f1f", "#c2453d", "#f5884e", "#8f2f29", "#60100f", "#d9663f", "#b8433d", "#c27a07"];
export function avatarColour(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return AVATAR_COLOURS[h % AVATAR_COLOURS.length];
}

export const STATUS_TONE: Record<Status, string> = {
  pending: "amber",
  paid: "green",
  failed: "red",
  cancelled: "grey",
  packed: "blue",
  shipped: "purple",
  ready_for_collection: "teal",
  completed: "ink",
  refunded: "purple",
};

export const PAYMENT_TONE: Record<string, string> = { successful: "green", pending: "amber", failed: "red", abandoned: "grey", refunded: "purple" };
export const PAYMENT_LABEL: Record<string, string> = { successful: "Successful", pending: "Pending", failed: "Failed", abandoned: "Abandoned", refunded: "Refunded" };
