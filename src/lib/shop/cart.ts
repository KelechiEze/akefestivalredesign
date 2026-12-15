"use client";

/*
  The cart: one small store shared by the header button, the side drawer, the
  shop and the cart page. Lines are kept in localStorage, so the cart survives
  a reload and stays in step across tabs. Read it with useCart(); change it
  with the `cart` actions.
*/
import { useSyncExternalStore } from "react";

export type Line = {
  /** product id, colour and size together: one line per variant */
  key: string;
  id: string;
  colour?: string;
  size?: string;
  qty: number;
};
type State = { lines: Line[]; open: boolean; /** bumps when something is added, for the button's nudge */ added: number };

const KEY = "ake-cart";
const MAX = 20;
const EMPTY: State = { lines: [], open: false, added: 0 };
let state: State = EMPTY;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...state, lines: (JSON.parse(raw) as Line[]).filter((l) => l && l.id && l.qty > 0) };
  } catch {
    /* a broken saved cart starts empty */
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    try {
      state = { ...state, lines: e.newValue ? (JSON.parse(e.newValue) as Line[]) : [] };
    } catch {
      state = { ...state, lines: [] };
    }
    subs.forEach((f) => f());
  });
}

function set(next: Partial<State>) {
  const lines = next.lines;
  state = { ...state, ...next };
  if (lines) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* private mode: the cart still works for this visit */
    }
  }
  subs.forEach((f) => f());
}

const subscribe = (f: () => void) => {
  load();
  subs.add(f);
  return () => subs.delete(f);
};
const get = () => {
  load();
  return state;
};
const server = () => EMPTY;

export function useCart() {
  return useSyncExternalStore(subscribe, get, server);
}

export const lineKey = (id: string, colour?: string, size?: string) => [id, colour ?? "", size ?? ""].join("|");

export const cart = {
  add(id: string, opts: { colour?: string; size?: string; qty?: number; open?: boolean } = {}) {
    const key = lineKey(id, opts.colour, opts.size);
    const qty = opts.qty ?? 1;
    const has = state.lines.find((l) => l.key === key);
    const lines = has
      ? state.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX, l.qty + qty) } : l))
      : [...state.lines, { key, id, colour: opts.colour, size: opts.size, qty: Math.min(MAX, qty) }];
    set({ lines, open: opts.open ?? true, added: state.added + 1 });
  },
  setQty(key: string, qty: number) {
    if (qty <= 0) return cart.remove(key);
    set({ lines: state.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX, qty) } : l)) });
  },
  remove(key: string) {
    set({ lines: state.lines.filter((l) => l.key !== key) });
  },
  clear() {
    set({ lines: [] });
  },
  open() {
    set({ open: true });
  },
  close() {
    set({ open: false });
  },
};

export const MAX_QTY = MAX;
