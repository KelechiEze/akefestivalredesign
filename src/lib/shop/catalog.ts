/*
  The Aké shop: festival books first, then the merch, then Aké Review.
  There are two shops, Shop Aké Lagos (prices in naira) and Shop Aké London
  (prices in pounds), with the same range (see currency.ts for which one a
  visitor sees). Book prices and every pound price are placeholders for Aké
  to confirm: pounds are worked out from the naira price until then.

  The only Aké merch on sale today is the black "Ake Shirt" at Ouida Books,
  Lagos (₦10,000, with a small chest logo): the Classic Tee below is that
  shirt, with its photo. The other pieces (mugs, water bottles, key holders
  and the other tees) are the range the menu names, drawn on the site until
  product photos exist; their prices are placeholders for Aké to confirm.
  Aké Review issues come from the shelf in content.ts, at Ouida's prices.
*/
import type { StaticImageData } from "next/image";
import { festivalBooks, reviewShelf } from "@/lib/site";
import type { Store } from "./currency";

export type Kind = "books" | "tshirts" | "mugs" | "bottles" | "keyholders" | "review";
export const kinds: { key: Kind; label: string; one: string }[] = [
  { key: "books", label: "Books", one: "Book" },
  { key: "tshirts", label: "T-shirts", one: "T-shirt" },
  { key: "mugs", label: "Mugs", one: "Mug" },
  { key: "bottles", label: "Water bottles", one: "Water bottle" },
  { key: "keyholders", label: "Key holders", one: "Key holder" },
  { key: "review", label: "Aké Review", one: "Aké Review" },
];
export const merchKinds = kinds.filter((k) => k.key !== "review" && k.key !== "books");

/** a colour of a product, and whether the Aké mark on it is printed light */
export type Colour = { name: string; hex: string; light?: boolean };
/** which print a drawn product carries */
export type Print = "chest" | "theme" | "london" | "wordmark" | "rings";

export type Product = {
  id: string;
  kind: Kind;
  name: string;
  /** price in naira (Shop Aké Lagos) */
  price: number;
  /** price in pounds (Shop Aké London); worked out from the naira price when not set */
  gbp?: number;
  colours: Colour[];
  sizes?: string[];
  print?: Print;
  /** for Aké Review: the cover (a path, or an imported image) */
  cover?: string | StaticImageData;
  /** real product photos, by colour name */
  photos?: Record<string, string[]>;
  blurb: string;
  details: string[];
  badge?: string;
};

const SIZES = ["S", "M", "L", "XL", "XXL"];
const black: Colour = { name: "Black", hex: "#17171a", light: true };
const white: Colour = { name: "White", hex: "#f7f6f2" };
const red: Colour = { name: "Aké red", hex: "#ad1f1f", light: true };

/** a placeholder price for each festival book, until Aké sets them */
const BOOK_PRICE = 15000;
const seen = new Set<string>();

export const products: Product[] = [
  /* ---------- Books: the festival books (the covers on the home page) ---------- */
  ...festivalBooks
    .filter((b) => !seen.has(b.id) && seen.add(b.id))
    .map(
      (b): Product => ({
        id: `book-${b.id}`,
        kind: "books",
        name: b.title,
        price: BOOK_PRICE,
        colours: [],
        cover: b.cover,
        blurb: `${b.author}. ${b.about}`,
        details: [`By ${b.author}`, `Discussed at Aké ${b.year}: ${b.session}`, ...(b.host ? [`Hosted by ${b.host}`] : [])],
        badge: b.year === festivalBooks[0].year ? `Aké ${b.year}` : undefined,
      }),
    ),

  /* ---------- T-shirts ---------- */
  {
    id: "classic-tee",
    kind: "tshirts",
    name: "Aké Classic Tee",
    price: 10000,
    colours: [black, white, red],
    sizes: SIZES,
    print: "chest",
    photos: { Black: ["/images/shop/ake-shirt.jpg"] },
    blurb: "The festival shirt: soft cotton with the Aké rings and wordmark embroidered small on the chest.",
    details: ["100% cotton, mid-weight", "Embroidered chest logo", "Regular fit", "Machine wash cold, inside out"],
    badge: "Bestseller",
  },
  {
    id: "native-intelligence-tee",
    kind: "tshirts",
    name: "Native Intelligence Tee",
    price: 12000,
    colours: [white, { name: "Sand", hex: "#e8dcc8" }, black],
    sizes: SIZES,
    print: "theme",
    blurb: "The 2026 theme, printed large: for readers who keep deep reading, memory and original thought close.",
    details: ["100% cotton", "Front print: Native Intelligence, Aké 2026", "Relaxed fit", "Machine wash cold, inside out"],
    badge: "2026 theme",
  },
  {
    id: "london-tee",
    kind: "tshirts",
    name: "Aké London Tee",
    price: 12000,
    colours: [{ name: "Logo blue", hex: "#0a229d", light: true }, white],
    sizes: SIZES,
    print: "london",
    blurb: "Made for the first Aké London: Saturday 3 July 2027, Gateway House, Woolwich.",
    details: ["100% cotton", "Front print: Aké London, 3 July 2027", "Regular fit", "Machine wash cold, inside out"],
    badge: "New",
  },
  {
    id: "wordmark-tee",
    kind: "tshirts",
    name: "Aké Wordmark Tee",
    price: 11000,
    colours: [{ name: "Bone", hex: "#efe9dc" }, { name: "Orange", hex: "#f38a32" }, black],
    sizes: SIZES,
    print: "wordmark",
    blurb: "The full Aké Arts & Book Festival mark across the chest.",
    details: ["100% cotton", "Front print: Aké Arts & Book Festival", "Regular fit", "Machine wash cold, inside out"],
  },

  /* ---------- Mugs ---------- */
  {
    id: "logo-mug",
    kind: "mugs",
    name: "Aké Logo Mug",
    price: 7500,
    colours: [white, black],
    print: "chest",
    blurb: "A ceramic mug for the long read: the Aké rings on one side, the wordmark on the other.",
    details: ["Ceramic, 330 ml", "Printed both sides", "Dishwasher and microwave safe"],
  },
  {
    id: "theme-mug",
    kind: "mugs",
    name: "Native Intelligence Mug",
    price: 8000,
    colours: [{ name: "Sand", hex: "#e8dcc8" }, white],
    print: "theme",
    blurb: "The 2026 theme on a mug, for the reader who brings their own tea to the book chat.",
    details: ["Ceramic, 330 ml", "Wrap-around print", "Dishwasher and microwave safe"],
  },
  {
    id: "enamel-mug",
    kind: "mugs",
    name: "Aké Enamel Camp Mug",
    price: 8500,
    colours: [white, { name: "Navy", hex: "#061566", light: true }],
    print: "rings",
    blurb: "A light enamel mug with a steel rim: for the festival grounds, the garden and the road.",
    details: ["Enamel on steel, 350 ml", "Steel rim", "Hand wash"],
  },

  /* ---------- Water bottles ---------- */
  {
    id: "steel-bottle",
    kind: "bottles",
    name: "Aké Steel Water Bottle",
    price: 12000,
    colours: [black, white, red],
    print: "wordmark",
    blurb: "A double-walled steel bottle that keeps water cold through a full day of sessions.",
    details: ["Stainless steel, 750 ml", "Double-walled: cold for 24 hours", "Leak-proof screw cap", "Hand wash"],
    badge: "Bestseller",
  },
  {
    id: "sports-bottle",
    kind: "bottles",
    name: "Aké Sports Bottle",
    price: 8000,
    colours: [{ name: "Orange", hex: "#f38a32" }, { name: "Logo blue", hex: "#0a229d", light: true }],
    print: "rings",
    blurb: "A light, BPA-free bottle with a flip spout, made for festival days in the Lagos heat.",
    details: ["BPA-free plastic, 600 ml", "Flip-top spout", "Dishwasher safe (top rack)"],
  },

  /* ---------- Key holders ---------- */
  {
    id: "rings-keyholder",
    kind: "keyholders",
    name: "Aké Rings Key Holder",
    price: 3500,
    colours: [red, { name: "Orange", hex: "#f38a32" }],
    print: "rings",
    blurb: "The three Aké rings in acrylic, on a steel ring: a small piece of the festival for your keys.",
    details: ["Acrylic, 5 cm", "Steel split ring", "Printed both sides"],
  },
  {
    id: "leather-keyholder",
    kind: "keyholders",
    name: "Aké Leather Key Holder",
    price: 5000,
    colours: [{ name: "Tan", hex: "#b7783f", light: true }, black],
    print: "wordmark",
    blurb: "A leather tag with the Aké wordmark pressed in, that wears in the longer you carry it.",
    details: ["Leather tag, 8 cm", "Debossed wordmark", "Brass ring"],
  },

  /* ---------- Aké Review ---------- */
  ...reviewShelf.map(
    (iss): Product => ({
      id: `ake-review-${iss.year}`,
      kind: "review",
      name: `Aké Review ${iss.year}`,
      price: Number(iss.price.replace(/[^\d]/g, "")),
      colours: [],
      cover: iss.cover,
      blurb: iss.volume ? `${iss.volume} of the festival's journal of new writing and art.` : "The festival's journal of new writing and art.",
      details: (iss.lines ?? []).slice(0, 6),
      badge: iss.year === reviewShelf[0].year ? "Latest issue" : undefined,
    }),
  ),
];

export const productById = (id: string) => products.find((p) => p.id === id);
export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
export const pounds = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
/** a product's price in a shop's currency */
export const priceIn = (p: Product, store: Store) => (store === "london" ? (p.gbp ?? Math.max(1, Math.round(p.price / 500))) : p.price);
/** an amount in a shop's currency, formatted */
export const money = (n: number, store: Store) => (store === "london" ? pounds(n) : naira(n));
export const kindLabel = (k: Kind) => kinds.find((x) => x.key === k)?.label ?? "";
/** Aké Review issue's product id, for "Add to cart" on the Review pages */
export const reviewId = (year: string) => `ake-review-${year}`;

/** delivery, set at checkout: flat rates for Aké to confirm, per shop */
export type Delivery = { key: string; label: string; price: number; note: string };
export const deliveriesFor: Record<Store, Delivery[]> = {
  lagos: [
    { key: "lagos", label: "Delivery in Lagos", price: 2500, note: "2 to 4 working days" },
    { key: "nigeria", label: "Delivery elsewhere in Nigeria", price: 4500, note: "3 to 7 working days" },
    { key: "pickup", label: "Collect at Aké Lagos", price: 0, note: "Free · at the festival bookshop" },
  ],
  london: [
    { key: "uk", label: "Delivery in the UK", price: 5, note: "3 to 5 working days" },
    { key: "pickup", label: "Collect at Aké London", price: 0, note: "Free · 3 July 2027, Gateway House" },
  ],
};
/** spend this much and delivery is free (in the shop's currency) */
export const freeFrom: Record<Store, number> = { lagos: 30000, london: 60 };
