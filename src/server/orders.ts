/*
  Shop orders. The browser sends only what's in the cart (product, colour,
  size, quantity), how they want it (deliver or collect) and the address;
  every price, the delivery charge (from the state, for Lagos) and the total
  are worked out here from src/lib/shop/catalog.ts and address.ts, so
  editing a price in the browser changes nothing. Only Shop Aké Lagos
  (naira, Paystack) saves orders for now; Shop Aké London is checked the
  same way but not saved until its payment is chosen (Phase 5).

  An order is saved as `pending`. Only Paystack's confirmation makes it
  `paid` (markPaid, used by the webhook, the confirmation page and the daily
  clean-up, so a payment is processed once whichever arrives first).

  Firestore: orders/{reference} (the reference is the document id),
  inventory/{productId__colour__size}. See docs/backend/README.md §4.
*/
import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { FieldValue, type Transaction } from "firebase-admin/firestore";
import { db } from "./firebase";
import { paystackSecret } from "./env";
import { productById, priceIn } from "@/lib/shop/catalog";
import { deliveryFor, type Address, type DeliveryMethod } from "@/lib/shop/address";
import type { Store } from "@/lib/shop/currency";

/** Most of one item per line; the same as MAX in src/lib/shop/cart.ts. */
export const MAX_QTY = 20;

/**
  Until go-live (Phase 6), a product with no inventory document counts as
  available, so staging works before stock is entered. At go-live this
  becomes false: no document means not stocked.
*/
const MISSING_STOCK_MEANS_AVAILABLE = true;

export type CartLine = { id: string; colour?: string; size?: string; qty: number };
export type OrderLine = { productId: string; name: string; colour: string | null; size: string | null; qty: number; unitPrice: number };
export type OrderStatus = "pending" | "paid" | "failed" | "cancelled" | "packed" | "shipped" | "ready_for_collection" | "completed" | "refunded";

export type Order = {
  reference: string;
  status: OrderStatus;
  store: Store;
  lines: OrderLine[];
  subtotal: number;
  delivery: { key: string; label: string; price: number };
  total: number;
  /** amounts are whole units of this currency (naira; pounds once London is on) */
  currency: "NGN" | "GBP";
  customer: { name: string; email: string; phone: string };
  /** null when collecting */
  address: Address | null;
  /** amount = what the customer paid; fee = what Paystack kept (null = not recorded) */
  payment: { provider: "paystack"; reference: string; channel: string | null; paidAt: string | null; amount: number; fee?: number | null } | null;
  note?: string;
  reminderSentAt?: unknown;
};

export type Priced = { lines: OrderLine[]; subtotal: number; delivery: Order["delivery"]; total: number };
export type PriceResult = { ok: true; priced: Priced } | { ok: false; message: string };

export const inventoryId = (productId: string, colour?: string | null, size?: string | null) => `${productId}__${colour || "-"}__${size || "-"}`;

/** Merges repeated variants and checks each line against the catalog. */
function checkLines(lines: CartLine[], store: Store): { ok: true; lines: OrderLine[] } | { ok: false; message: string } {
  const merged = new Map<string, CartLine>();
  for (const l of lines) {
    const key = inventoryId(l.id, l.colour, l.size);
    const had = merged.get(key);
    merged.set(key, had ? { ...had, qty: had.qty + l.qty } : { ...l });
  }
  const out: OrderLine[] = [];
  for (const l of merged.values()) {
    const p = productById(l.id);
    if (!p) return { ok: false, message: "Something in your cart is no longer sold. Please remove it and try again." };
    const colour = p.colours.length ? p.colours.find((c) => c.name === l.colour)?.name : undefined;
    if (p.colours.length && !colour) return { ok: false, message: `Please choose a colour for ${p.name} again.` };
    const size = p.sizes?.length ? p.sizes.find((s) => s === l.size) : undefined;
    if (p.sizes?.length && !size) return { ok: false, message: `Please choose a size for ${p.name} again.` };
    if (!Number.isInteger(l.qty) || l.qty < 1 || l.qty > MAX_QTY) return { ok: false, message: `You can order up to ${MAX_QTY} of ${p.name}.` };
    out.push({ productId: p.id, name: p.name, colour: colour ?? null, size: size ?? null, qty: l.qty, unitPrice: priceIn(p, store) });
  }
  if (!out.length) return { ok: false, message: "Your cart is empty." };
  return { ok: true, lines: out };
}

/**
  Prices the cart and delivery from the catalog, and checks stock. The
  delivery price comes from the method and (Lagos) the address's state,
  never from the browser.
*/
export async function priceCart(cartLines: CartLine[], store: Store, method: DeliveryMethod, stateCode?: string): Promise<PriceResult> {
  const checked = checkLines(cartLines, store);
  if (!checked.ok) return checked;
  const subtotal = checked.lines.reduce((n, l) => n + l.qty * l.unitPrice, 0);
  const quote = deliveryFor(store, method, { stateCode, subtotal });
  if (!quote) return { ok: false, message: "Please choose your state for delivery." };

  const refs = checked.lines.map((l) => db().collection("inventory").doc(inventoryId(l.productId, l.colour, l.size)));
  const snaps = await db().getAll(...refs);
  for (const [i, snap] of snaps.entries()) {
    const l = checked.lines[i];
    const stock = snap.exists ? Number(snap.get("stock") ?? 0) : MISSING_STOCK_MEANS_AVAILABLE ? Infinity : 0;
    const what = [l.name, l.colour, l.size && `size ${l.size}`].filter(Boolean).join(", ");
    if (stock <= 0) return { ok: false, message: `Sorry, ${what} has just sold out. Please remove it from your cart.` };
    if (stock < l.qty) return { ok: false, message: `Sorry, only ${stock} of ${what} ${stock === 1 ? "is" : "are"} left. Please lower the quantity.` };
  }

  const delivery = { key: quote.key, label: quote.label, price: quote.price };
  return { ok: true, priced: { lines: checked.lines, subtotal, delivery, total: subtotal + delivery.price } };
}

/* ---------- references ---------- */

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O or 1/I
export const REFERENCE_RE = /^AKE-\d{6}-[A-HJ-NP-Z2-9]{4}$/;

function newReference(now = new Date()): string {
  const d = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", year: "2-digit", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = (t: string) => d.find((x) => x.type === t)?.value ?? "00";
  const tail = Array.from({ length: 4 }, () => CHARS[randomInt(CHARS.length)]).join("");
  return `AKE-${part("year")}${part("month")}${part("day")}-${tail}`;
}

/** Saves a new pending order and returns its reference. */
export async function createPendingOrder(o: { priced: Priced; customer: Order["customer"]; address: Order["address"] }): Promise<string> {
  // Shop Aké Lagos only: London orders are saved once its payment exists (Phase 5)
  for (let attempt = 0; attempt < 5; attempt++) {
    const reference = newReference();
    const order: Order = {
      reference,
      status: "pending",
      store: "lagos",
      ...o.priced,
      currency: "NGN",
      customer: o.customer,
      address: o.address,
      payment: null,
    };
    try {
      await db()
        .collection("orders")
        .doc(reference)
        .create({
          ...order,
          statusHistory: [{ status: "pending", at: new Date(), by: "system" }],
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        });
      return reference;
    } catch (err) {
      // 6 = ALREADY_EXISTS: that reference is taken, pick another
      if ((err as { code?: number }).code !== 6) throw err;
    }
  }
  throw new Error("Couldn't find a free order reference.");
}

export async function getOrder(reference: string): Promise<Order | null> {
  if (!REFERENCE_RE.test(reference)) return null;
  const snap = await db().collection("orders").doc(reference).get();
  return snap.exists ? (snap.data() as Order) : null;
}

/* ---------- payment results ---------- */

/** What Paystack reports about a transaction (verify response or webhook data). */
export type PaystackTxn = { reference: string; status: string; amount: number; currency: string; channel?: string | null; paid_at?: string | null; fees?: number | null };

/** Paystack's fee in kobo/pence → whole units, or null when Paystack didn't say. */
const feeOf = (txn: PaystackTxn) => (typeof txn.fees === "number" && Number.isFinite(txn.fees) && txn.fees >= 0 ? txn.fees / 100 : null);

/** What reaches the bank after Paystack's fee, or null when the fee isn't known. */
export function received(payment: Order["payment"]): number | null {
  if (!payment || typeof payment.fee !== "number") return null;
  return Math.round((payment.amount - payment.fee) * 100) / 100;
}

export type MarkPaidResult =
  | { result: "paid"; order: Order; oversold: string[] } // newly paid now: send the emails
  | { result: "already"; order: Order } // processed before: do nothing
  | { result: "mismatch"; order: Order } // amount or currency doesn't match: not paid
  | { result: "not-ours" }; // no such order (e.g. another Book Buzz Foundation payment)

const PAID_OR_LATER: OrderStatus[] = ["paid", "packed", "shipped", "ready_for_collection", "completed", "refunded"];

/**
  Marks an order paid after Paystack confirmed it, in one transaction:
  checks the amount and currency, records the payment, reduces stock. Safe to
  call more than once: only the first call returns "paid".
*/
export async function markPaid(txn: PaystackTxn): Promise<MarkPaidResult> {
  if (!REFERENCE_RE.test(txn.reference)) return { result: "not-ours" };
  const ref = db().collection("orders").doc(txn.reference);

  return db().runTransaction(async (tx: Transaction) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { result: "not-ours" } as const;
    const order = snap.data() as Order;
    if (PAID_OR_LATER.includes(order.status)) {
      // paid before fees were recorded: fill the fee in, nothing else changes
      const fee = feeOf(txn);
      if (order.payment && typeof order.payment.fee !== "number" && fee !== null && txn.reference === order.payment.reference) {
        tx.update(ref, { "payment.fee": fee, updatedAt: FieldValue.serverTimestamp() });
        return { result: "already", order: { ...order, payment: { ...order.payment, fee } } } as const;
      }
      return { result: "already", order } as const;
    }

    if (txn.status !== "success" || txn.amount !== order.total * 100 || txn.currency !== order.currency) {
      tx.update(ref, {
        note: `Payment didn't match the order (Paystack: ${txn.status}, ${txn.currency} ${txn.amount / 100}). Not marked paid; check in Paystack.`,
        updatedAt: FieldValue.serverTimestamp(),
      });
      return { result: "mismatch", order } as const;
    }

    // every read before any write (Firestore transactions require it)
    const invRefs = order.lines.map((l) => db().collection("inventory").doc(inventoryId(l.productId, l.colour, l.size)));
    const invSnaps = await Promise.all(invRefs.map((r) => tx.get(r)));
    const oversold: string[] = [];
    invSnaps.forEach((s, i) => {
      const l = order.lines[i];
      if (!s.exists) {
        if (!MISSING_STOCK_MEANS_AVAILABLE) oversold.push(`${l.name} (no stock entered)`);
        return;
      }
      const stock = Number(s.get("stock") ?? 0);
      if (stock < l.qty) oversold.push(`${l.name}${l.colour ? `, ${l.colour}` : ""}${l.size ? `, size ${l.size}` : ""} (${stock} left, ${l.qty} ordered)`);
      tx.update(invRefs[i], { stock: Math.max(0, stock - l.qty), updatedAt: FieldValue.serverTimestamp() });
    });

    const payment: Order["payment"] = { provider: "paystack", reference: txn.reference, channel: txn.channel ?? null, paidAt: txn.paid_at ?? null, amount: txn.amount / 100, fee: feeOf(txn) };
    tx.update(ref, {
      status: "paid",
      payment,
      ...(oversold.length ? { note: `oversold: refund or restock (${oversold.join("; ")})` } : {}),
      statusHistory: FieldValue.arrayUnion({ status: "paid", at: new Date(), by: "system" }),
      updatedAt: FieldValue.serverTimestamp(),
    });
    return { result: "paid", order: { ...order, status: "paid", payment }, oversold } as const;
  });
}

/** Moves a still-pending order to failed (declined) or cancelled (abandoned). */
export async function closePendingOrder(reference: string, status: "failed" | "cancelled"): Promise<boolean> {
  if (!REFERENCE_RE.test(reference)) return false;
  const ref = db().collection("orders").doc(reference);
  return db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists || snap.get("status") !== "pending") return false;
    tx.update(ref, {
      status,
      statusHistory: FieldValue.arrayUnion({ status, at: new Date(), by: "system" }),
      updatedAt: FieldValue.serverTimestamp(),
    });
    return true;
  });
}

/** Sets reminderSentAt once; true only for the call that set it (so one reminder per order). */
export async function claimReminder(reference: string): Promise<boolean> {
  if (!REFERENCE_RE.test(reference)) return false;
  const ref = db().collection("orders").doc(reference);
  return db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists || snap.get("status") !== "pending" || snap.get("reminderSentAt")) return false;
    tx.update(ref, { reminderSentAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    return true;
  });
}

/* ---------- "Return to your cart" links in emails ---------- */

function linkKey(): Buffer {
  // derived from the Paystack secret, so no extra setting is needed
  return createHmac("sha256", paystackSecret()).update("ake-order-link-v1").digest();
}

/** A token that proves a resume link came from one of our emails. */
export function orderLinkToken(reference: string): string {
  return createHmac("sha256", linkKey()).update(reference).digest("base64url").slice(0, 32);
}

export function checkOrderLinkToken(reference: string, token: string): boolean {
  if (!REFERENCE_RE.test(reference) || !/^[\w-]{32}$/.test(token)) return false;
  const a = Buffer.from(orderLinkToken(reference));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}
