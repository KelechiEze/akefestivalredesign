/*
  Addresses, phone numbers and delivery for the two shops. Used by both the
  checkout page and the server, so the price the customer sees is the price
  the server charges.

    Shop Aké Lagos   Nigerian addresses: street, landmark, town, state.
                     Delivery price comes from the state: Lagos State or
                     anywhere else in Nigeria (rates in catalog.ts).
    Shop Aké London  UK addresses only: two lines, town, postcode.
  Either shop: collect at the festival, free, no address.
*/
import { deliveriesFor, freeFrom } from "./catalog";
import type { Store } from "./currency";

/** The 36 states and the FCT, with their ISO codes (Vercel's region header uses these). */
export const NIGERIA_STATES: { code: string; name: string }[] = [
  { code: "AB", name: "Abia" },
  { code: "FC", name: "Abuja (FCT)" },
  { code: "AD", name: "Adamawa" },
  { code: "AK", name: "Akwa Ibom" },
  { code: "AN", name: "Anambra" },
  { code: "BA", name: "Bauchi" },
  { code: "BY", name: "Bayelsa" },
  { code: "BE", name: "Benue" },
  { code: "BO", name: "Borno" },
  { code: "CR", name: "Cross River" },
  { code: "DE", name: "Delta" },
  { code: "EB", name: "Ebonyi" },
  { code: "ED", name: "Edo" },
  { code: "EK", name: "Ekiti" },
  { code: "EN", name: "Enugu" },
  { code: "GO", name: "Gombe" },
  { code: "IM", name: "Imo" },
  { code: "JI", name: "Jigawa" },
  { code: "KD", name: "Kaduna" },
  { code: "KN", name: "Kano" },
  { code: "KT", name: "Katsina" },
  { code: "KE", name: "Kebbi" },
  { code: "KO", name: "Kogi" },
  { code: "KW", name: "Kwara" },
  { code: "LA", name: "Lagos" },
  { code: "NA", name: "Nasarawa" },
  { code: "NI", name: "Niger" },
  { code: "OG", name: "Ogun" },
  { code: "ON", name: "Ondo" },
  { code: "OS", name: "Osun" },
  { code: "OY", name: "Oyo" },
  { code: "PL", name: "Plateau" },
  { code: "RI", name: "Rivers" },
  { code: "SO", name: "Sokoto" },
  { code: "TA", name: "Taraba" },
  { code: "YO", name: "Yobe" },
  { code: "ZA", name: "Zamfara" },
];
export const stateName = (code: string) => NIGERIA_STATES.find((s) => s.code === code)?.name;

export const COUNTRY: Record<Store, string> = { lagos: "Nigeria", london: "United Kingdom" };
export const PICKUP_LABEL: Record<Store, string> = { lagos: "Collect at Aké Lagos", london: "Collect at Aké London" };

/* ---------- UK postcodes ---------- */

const POSTCODE = /^(GIR ?0AA|[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})$/;
/** "sw1a1aa" → "SW1A 1AA", or null when it isn't a UK postcode. */
export function formatPostcode(raw: string): string | null {
  const s = raw.toUpperCase().replace(/\s+/g, "");
  if (!POSTCODE.test(s)) return null;
  return `${s.slice(0, -3)} ${s.slice(-3)}`;
}

/* ---------- phone numbers ---------- */

/**
  To one international form the courier can call from anywhere:
  Lagos shop "0803 123 4567" → "+2348031234567"; London shop "07700 900123"
  → "+447700900123"; anything already starting with + or 00 is kept.
  Null when it can't be a phone number.
*/
export function normalisePhone(raw: string, store: Store): string | null {
  let s = raw.trim().replace(/[\s().-]/g, "");
  if (s.startsWith("00")) s = `+${s.slice(2)}`;
  if (!s.startsWith("+")) {
    const cc = store === "lagos" ? "234" : "44";
    if (s.startsWith(cc)) s = `+${s}`;
    else if (s.startsWith("0")) s = `+${cc}${s.slice(1)}`;
    else return null;
  }
  return /^\+[1-9]\d{6,14}$/.test(s) ? s : null;
}

/* ---------- addresses ---------- */

export type Address = {
  line1: string;
  /** Lagos: landmark or directions; London: flat, building */
  line2?: string;
  city: string;
  /** Lagos: the state's name */
  state?: string;
  /** London: formatted UK postcode */
  postcode?: string;
  country: string;
};

/** The address as lines, for emails and screens. */
export function formatAddress(a: Address): string {
  const nigeria = a.country === "Nigeria";
  return [
    a.line1,
    a.line2 ? (nigeria ? `Landmark: ${a.line2}` : a.line2) : "",
    nigeria ? `${a.city}, ${a.state ?? ""} State`.replace("(FCT) State", "(FCT)") : a.city,
    a.postcode ?? "",
    a.country,
  ]
    .filter(Boolean)
    .join("\n");
}

/* ---------- delivery ---------- */

export type DeliveryMethod = "deliver" | "pickup";
export type DeliveryQuote = { key: string; label: string; price: number; /** before free delivery */ fullPrice: number; free: boolean };

/**
  What delivery costs. Lagos shop: the state decides (Lagos State or
  elsewhere in Nigeria); null until a state is chosen. Delivery is free
  from freeFrom[store]; collecting is always free.
*/
export function deliveryFor(store: Store, method: DeliveryMethod, opts: { stateCode?: string; subtotal: number }): DeliveryQuote | null {
  const rates = deliveriesFor[store];
  let key: string;
  if (method === "pickup") key = "pickup";
  else if (store === "london") key = "uk";
  else if (!opts.stateCode || !stateName(opts.stateCode)) return null;
  else key = opts.stateCode === "LA" ? "lagos" : "nigeria";
  const rate = rates.find((r) => r.key === key);
  if (!rate) return null;
  const free = key !== "pickup" && opts.subtotal >= freeFrom[store];
  return { key, label: rate.label, price: free ? 0 : rate.price, fullPrice: rate.price, free };
}

/** The cheapest delivery to an address, for "from ₦2,500" before a state is picked. */
export function deliveryFrom(store: Store): number {
  return Math.min(...deliveriesFor[store].filter((r) => r.key !== "pickup").map((r) => r.price));
}

/* ---------- the rough location guess (the ake-place cookie, set in src/proxy.ts) ---------- */

/** Reads "LA|Ikeja" from the ake-place cookie: a guess for pre-filling, never trusted. */
export function readPlaceGuess(cookie: string): { region?: string; city?: string } {
  const raw = cookie.match(/(?:^|;\s*)ake-place=([^;]*)/)?.[1];
  if (!raw) return {};
  try {
    const [region, city] = decodeURIComponent(raw).split("|");
    return {
      region: /^[A-Z0-9]{1,3}$/.test(region ?? "") ? region : undefined,
      city: city && city.length <= 60 && /^[\p{L}\p{M} .'-]+$/u.test(city) ? city : undefined,
    };
  } catch {
    return {};
  }
}
