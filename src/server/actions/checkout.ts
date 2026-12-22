"use server";
/*
  Checkout for both shops: bot check, honeypot, validation (a Nigerian or a
  UK address, depending on the shop), rate limit, then the server prices the
  cart. Shop Aké Lagos then saves a pending order and asks Paystack for the
  payment page. Shop Aké London is checked the same way, then told its
  payment isn't switched on yet (nothing saved) until Phase 5.
  The browser sends only the cart lines, deliver-or-collect and the address;
  prices and the delivery charge come from the server (src/server/orders.ts).
*/
import "server-only";
import { headers } from "next/headers";
import { after } from "next/server";
import { logEvent } from "../admin/events";
import { z } from "zod";
import { verifyTurnstile } from "../turnstile";
import { checkRateLimit } from "../rate-limit";
import { siteOrigin } from "../env";
import { createPendingOrder, getOrder, MAX_QTY, priceCart } from "../orders";
import { initialize } from "../paystack";
import { fieldErrors } from "../forms/schemas";
import { HONEYPOT } from "./form-state";
import type { CheckoutState } from "./checkout-state";
import { COUNTRY, formatPostcode, normalisePhone, stateName, type Address } from "@/lib/shop/address";
import type { Store } from "@/lib/shop/currency";

/** One line of text: trimmed, length-limited, no line breaks or control characters. */
const text = (label: string, max: number) =>
  z
    .string({ error: `Please enter your ${label}.` })
    .trim()
    .min(1, `Please enter your ${label}.`)
    .max(max, `Please keep your ${label} under ${max} characters.`)
    .regex(/^[^\p{Cc}]*$/u, `Please check your ${label}.`);
const optionalText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep your ${label} under ${max} characters.`)
    .regex(/^[^\p{Cc}]*$/u, `Please check your ${label}.`)
    .optional();

const details = z.object({
  store: z.enum(["lagos", "london"]),
  name: text("full name", 100),
  email: z.string({ error: "Please enter your email." }).trim().min(1, "Please enter your email.").max(200, "That email address is too long.").pipe(z.email("Please enter a valid email address.")),
  phone: z.string({ error: "Please enter your phone number." }).trim().min(1, "Please enter your phone number.").max(30, "Please check your phone number."),
  method: z.enum(["deliver", "pickup"], { error: "Please choose delivery or collection." }),
});

const lagosAddress = z.object({
  line1: text("street address", 150),
  line2: optionalText("landmark", 150),
  city: text("town or city", 60),
  state: z.string({ error: "Please choose your state." }).refine((c) => !!stateName(c), "Please choose your state."),
});

const londonAddress = z.object({
  line1: text("address", 150),
  line2: optionalText("address line 2", 150),
  city: text("town or city", 60),
  postcode: z
    .string({ error: "Please enter your postcode." })
    .trim()
    .min(1, "Please enter your postcode.")
    .refine((p) => !!formatPostcode(p), "Please enter a UK postcode, like SW1A 1AA. We deliver in the UK only."),
});

const lineSchema = z
  .array(
    z.object({
      id: z.string().max(100),
      colour: z.string().max(60).optional(),
      size: z.string().max(10).optional(),
      qty: z.number().int().min(1).max(MAX_QTY),
    }),
  )
  .min(1)
  .max(50);

const str = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() !== "" ? v : undefined;
};
const CHECK = "Please check the highlighted fields.";

export async function createOrder(_prev: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const at = Date.now();
  const sorry = "Sorry, something went wrong and your order wasn't placed. Please try again in a moment, or email office@akefestival.org.";
  try {
    const h = await headers();
    const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;

    if (!(await verifyTurnstile(str(formData, "cf-turnstile-response") ?? null, ip))) {
      after(() => logEvent("spam.turnstile", "Checkout: failed the bot check", { form: "checkout" }));
      return { ok: false, at, message: "We couldn't confirm you're not a robot. Please wait a second and try again." };
    }
    if (str(formData, HONEYPOT)) {
      after(() => logEvent("spam.honeypot", "Checkout: bot filled the hidden field", { form: "checkout" }));
      return { ok: false, at, message: sorry };
    }

    /* ---- the customer and how they want it ---- */
    const d = details.safeParse({
      store: str(formData, "store"),
      name: str(formData, "name"),
      email: str(formData, "email"),
      phone: str(formData, "phone"),
      method: str(formData, "method"),
    });
    if (!d.success) return { ok: false, at, message: CHECK, errors: fieldErrors(d.error) };
    const store: Store = d.data.store;
    const phone = normalisePhone(d.data.phone, store);
    if (!phone) return { ok: false, at, message: CHECK, errors: { phone: "Please enter a phone number the courier can call, e.g. " + (store === "lagos" ? "0803 123 4567." : "07700 900123.") } };

    /* ---- the address (only when delivering) ---- */
    let address: Address | null = null;
    let stateCode: string | undefined;
    if (d.data.method === "deliver") {
      const raw = { line1: str(formData, "line1"), line2: str(formData, "line2"), city: str(formData, "city") };
      if (store === "lagos") {
        const a = lagosAddress.safeParse({ ...raw, state: str(formData, "state") });
        if (!a.success) return { ok: false, at, message: CHECK, errors: fieldErrors(a.error) };
        stateCode = a.data.state;
        address = { line1: a.data.line1, ...(a.data.line2 ? { line2: a.data.line2 } : {}), city: a.data.city, state: stateName(a.data.state)!, country: COUNTRY.lagos };
      } else {
        const a = londonAddress.safeParse({ ...raw, postcode: str(formData, "postcode") });
        if (!a.success) return { ok: false, at, message: CHECK, errors: fieldErrors(a.error) };
        address = { line1: a.data.line1, ...(a.data.line2 ? { line2: a.data.line2 } : {}), city: a.data.city, postcode: formatPostcode(a.data.postcode)!, country: COUNTRY.london };
      }
    }

    /* ---- the cart ---- */
    let lines: unknown;
    try {
      lines = JSON.parse(str(formData, "lines") ?? "[]");
    } catch {
      lines = null;
    }
    const cartLines = lineSchema.safeParse(lines);
    if (!cartLines.success) return { ok: false, at, message: "Your cart couldn't be read. Please refresh the page and try again." };

    if (!(await checkRateLimit("checkout", ip, 10))) {
      after(() => logEvent("spam.rate-limit", "Checkout: too many attempts from one visitor", { form: "checkout" }));
      return { ok: false, at, message: "Too many checkout attempts. Please try again in an hour, or email office@akefestival.org." };
    }

    const price = await priceCart(cartLines.data, store, d.data.method, stateCode);
    if (!price.ok) return { ok: false, at, message: price.message };

    if (store === "london") {
      return {
        ok: false,
        at,
        notice: "info",
        message: "Thanks, your details are all fine. Online payment for Shop Aké London isn't switched on yet, so nothing has been charged. Your cart is saved. For now, write to office@akefestival.org to order.",
      };
    }

    const reference = await createPendingOrder({ priced: price.priced, customer: { name: d.data.name, email: d.data.email, phone }, address });
    const order = await getOrder(reference);
    if (!order) throw new Error(`Order ${reference} vanished after saving.`);

    const payUrl = await initialize(order, siteOrigin(h.get("host")));
    after(() => logEvent("checkout.started", `${reference} sent to Paystack (${order.currency} ${order.total})`, { reference }));
    return { ok: true, at, payUrl };
  } catch (err) {
    console.error("[checkout] failed", err);
    after(() => logEvent("checkout.failed", "Checkout failed: the order wasn't placed", { reason: String(err).slice(0, 200) }));
    return { ok: false, at, message: sorry };
  }
}
