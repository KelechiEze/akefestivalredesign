"use client";

/*
  Which shop the visitor is in, and so which currency every price shows in:
  Shop Aké Lagos prices in naira (₦), Shop Aké London in pounds (£).

  The first time, the visitor's location decides: src/proxy.ts puts the
  country from the request (Vercel's x-vercel-ip-country) in the `ake-geo`
  cookie. Nigeria opens Shop Aké Lagos; anywhere else Shop Aké London. With no
  country (local development) it stays Lagos. Picking a shop by hand is
  remembered in this browser and wins over the location from then on.

  The server always renders Lagos (it cannot know the choice), then the
  browser switches before anyone can click.
*/
import { useSyncExternalStore } from "react";

export type Store = "lagos" | "london";
export const stores: { key: Store; label: string; city: string; currency: "NGN" | "GBP"; sign: string; note: string }[] = [
  { key: "lagos", label: "Shop Aké Lagos", city: "Lagos", currency: "NGN", sign: "₦", note: "Prices in naira · delivery in Nigeria or collect at Aké Lagos" },
  { key: "london", label: "Shop Aké London", city: "London", currency: "GBP", sign: "£", note: "Prices in pounds · collect at Aké London, 3 July 2027" },
];

const PICKED = "ake-store";
const listeners = new Set<() => void>();
let current: Store | null = null;

function fromLocation(): Store {
  const geo = document.cookie.match(/(?:^|;\s*)ake-geo=([A-Z]{2})/)?.[1];
  if (!geo) return "lagos";
  return geo === "NG" ? "lagos" : "london";
}

function read(): Store {
  if (current) return current;
  let picked: string | null = null;
  try {
    picked = localStorage.getItem(PICKED);
  } catch {}
  current = picked === "lagos" || picked === "london" ? picked : fromLocation();
  return current;
}

export const storeState = {
  get: read,
  /** choose a shop by hand (remembered in this browser) */
  set(s: Store) {
    current = s;
    try {
      localStorage.setItem(PICKED, s);
    } catch {}
    listeners.forEach((l) => l());
  },
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** the visitor's shop: "lagos" on the server, then the real choice */
export function useStore(): Store {
  return useSyncExternalStore(subscribe, read, () => "lagos");
}
