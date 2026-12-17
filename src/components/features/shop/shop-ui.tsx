"use client";

/*
  The Aké shop's shared pieces.

  ProductVisual  a product's picture: the drawn piece in a colour, a real
                 photo, or an Aké Review cover.
  ProductCard    one product in the grid: picture on light grey, name with
                 the colour in grey, price, colour dots that change the
                 picture, and a quick "Add" (tees ask for a size first).
  ShopGrid       the filter tabs (All, T-shirts, Mugs…) with counts, a sort,
                 and the grid; the chosen filter is kept in the URL (?cat=).
  CartButton     the header's cart: a count badge that nudges on each add;
                 it opens the drawer, it does not leave the page.
  CartDrawer     the cart on a panel at the right of the screen: lines with
                 steppers, the subtotal, "View cart" and "Checkout".
  CartLines      the cart's lines, shared by the drawer and the cart page.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { cart, MAX_QTY, useCart, type Line } from "@/lib/shop/cart";
import { freeFrom, kinds, money, priceIn, productById, products, type Colour, type Kind, type Product } from "@/lib/shop/catalog";
import { storeState, stores, useStore, type Store } from "@/lib/shop/currency";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { routes } from "@/lib/site";
import { ProductArt, type View } from "./product-art";

const ease = [0.22, 1, 0.36, 1] as const;
const noop = () => () => {};
/** what a product costs in the visitor's shop, formatted */
export function usePrice() {
  const store = useStore();
  return { store, price: (p: Product, qty = 1) => money(priceIn(p, store) * qty, store), fmt: (n: number) => money(n, store) };
}

export const productHref = (p: Product) => (p.kind === "review" ? `${routes.review}/${p.id.replace("ake-review-", "")}` : `${routes.shop}/${p.id}`);

/* ---------- a product's picture ---------- */
export function ProductVisual({ p, colour, view = "front", photo, sizes = "300px", priority }: { p: Product; colour?: Colour; view?: View; photo?: string; sizes?: string; priority?: boolean }) {
  if (p.cover) return <Image src={p.cover} alt={p.name} fill sizes={sizes} className="sh-cover" priority={priority} draggable={false} />;
  if (photo) return <Image src={photo} alt={`${p.name}, ${colour?.name ?? ""} (photo)`} fill sizes={sizes} className="sh-photo" priority={priority} />;
  return <ProductArt p={p} colour={colour} view={view} className="sh-art" />;
}

/* ---------- arrows and icons ---------- */
export function Arr({ back, out }: { back?: boolean; out?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d={out ? "M5 11 11 5M6 5h5v5" : "M3 8h9M8.5 4.5 12 8l-3.5 3.5"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function BagIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 8h14l-1.2 11.2A2 2 0 0 1 15.8 21H8.2a2 2 0 0 1-2-1.8Z" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
    </svg>
  );
}

/* ---------- quantity stepper ---------- */
export function Qty({ value, onChange, label, small }: { value: number; onChange: (v: number) => void; label: string; small?: boolean }) {
  return (
    <span className={`sh-qty${small ? " sm" : ""}`}>
      <button type="button" aria-label={`One fewer ${label}`} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`One more ${label}`} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  );
}

/* ---------- one product in the grid ---------- */
export function ProductCard({ p }: { p: Product }) {
  const { price } = usePrice();
  const [ci, setCi] = useState(0);
  const c = p.colours[ci];
  const href = productHref(p);
  const needsSize = !!p.sizes?.length;
  return (
    <article className="sh-card">
      <Link href={href} className="sh-card-pic" aria-label={`${p.name}${c ? `, ${c.name}` : ""}, ${price(p)}`}>
        <span className="sh-card-art">
          <ProductVisual p={p} colour={c} sizes="(max-width: 600px) 45vw, (max-width: 1100px) 30vw, 22vw" />
        </span>
        {p.colours.length > 0 && (
          <span className="sh-card-alt" aria-hidden="true">
            <ProductVisual p={p} colour={c} view="back" />
          </span>
        )}
        {p.badge && <span className="sh-badge">{p.badge}</span>}
      </Link>
      <div className="sh-card-foot">
        <div className="sh-card-t">
          <Link href={href}>
            {p.name} {c && <span>({c.name})</span>}
          </Link>
          <b>{price(p)}</b>
        </div>
        {p.colours.length > 1 && (
          <div className="sh-dots" role="group" aria-label={`${p.name} colours`}>
            {p.colours.map((col, i) => (
              <button
                key={col.name}
                type="button"
                className={i === ci ? "on" : ""}
                style={{ "--dot": col.hex } as React.CSSProperties}
                aria-label={col.name}
                aria-pressed={i === ci}
                onClick={() => setCi(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setCi(i)}
              />
            ))}
          </div>
        )}
        {needsSize ? (
          <Link className="sh-quick" href={`${href}?colour=${encodeURIComponent(c?.name ?? "")}`}>
            Choose size <Arr />
          </Link>
        ) : (
          <button type="button" className="sh-quick" onClick={() => cart.add(p.id, { colour: c?.name })}>
            Add to cart <BagIcon size={15} />
          </button>
        )}
      </div>
    </article>
  );
}

/* ---------- filter tabs and grid ---------- */
type Sort = "featured" | "low" | "high";
export function ShopGrid({ only, initial = "all" }: { only?: Kind[]; initial?: Kind | "all" }) {
  const store = useStore();
  const list = useMemo(() => products.filter((p) => !only || only.includes(p.kind)), [only]);
  const tabs = kinds.filter((k) => list.some((p) => p.kind === k.key));
  const [cat, setCat] = useState<Kind | "all">(tabs.some((t) => t.key === initial) ? initial : "all");
  const [sort, setSort] = useState<Sort>("featured");
  const shown = useMemo(() => {
    const l = list.filter((p) => cat === "all" || p.kind === cat);
    if (sort === "low") return [...l].sort((a, b) => priceIn(a, store) - priceIn(b, store));
    if (sort === "high") return [...l].sort((a, b) => priceIn(b, store) - priceIn(a, store));
    return l;
  }, [list, cat, sort, store]);

  const pick = (k: Kind | "all") => {
    setCat(k);
    const url = new URL(window.location.href);
    if (k === "all") url.searchParams.delete("cat");
    else url.searchParams.set("cat", k);
    window.history.replaceState(window.history.state, "", url);
  };

  return (
    <div className="sh-shop">
      <div className="sh-bar">
        <div className="sh-tabs" role="tablist" aria-label="Filter the shop">
          {[{ key: "all" as const, label: "All" }, ...tabs].map((t) => {
            const n = t.key === "all" ? list.length : list.filter((p) => p.kind === t.key).length;
            return (
              <button key={t.key} type="button" role="tab" aria-selected={cat === t.key} className={cat === t.key ? "on" : ""} onClick={() => pick(t.key)}>
                {t.label} <sup>{n}</sup>
                {cat === t.key && <motion.span className="sh-tab-line" layoutId={`sh-tab-${only?.join("") ?? "all"}`} transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              </button>
            );
          })}
        </div>
        <label className="sh-sort">
          <span>Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      <motion.ul className="sh-grid" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
              transition={{ duration: 0.4, ease }}
            >
              <ProductCard p={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

/* ---------- Shop Aké Lagos / Shop Aké London ---------- */
/**
 * The two shops side by side; the chosen one sets the currency of every
 * price on the site. `force` opens a shop from the address (?store= or the
 * /london/shop copy) instead of from the visitor's location.
 */
export function StoreSwitch({ force }: { force?: Store }) {
  const store = useStore();
  useEffect(() => {
    if (force && storeState.get() !== force) storeState.set(force);
  }, [force]);
  return (
    <div className="sh-stores" role="tablist" aria-label="Choose a shop">
      {stores.map((s) => {
        const on = store === s.key;
        return (
          <button key={s.key} type="button" role="tab" aria-selected={on} className={`sh-store ${s.key}${on ? " on" : ""}`} onClick={() => storeState.set(s.key)}>
            {on && <motion.span layoutId="sh-store" className="sh-store-bg" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
            <span className="sh-store-sign" aria-hidden="true">
              {s.sign}
            </span>
            <span className="sh-store-t">
              <b>{s.label}</b>
              <small>{s.note}</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- cart maths ---------- */
export function useCartTotals() {
  const { lines } = useCart();
  const store = useStore();
  const rows = lines.map((l) => ({ l, p: productById(l.id) })).filter((r): r is { l: Line; p: Product } => !!r.p);
  const count = rows.reduce((n, r) => n + r.l.qty, 0);
  // in the visitor's shop's currency
  const subtotal = rows.reduce((n, r) => n + r.l.qty * priceIn(r.p, store), 0);
  return { rows, count, subtotal, store };
}

/* ---------- the cart's lines ---------- */
export function CartLines({ compact }: { compact?: boolean }) {
  const { rows } = useCartTotals();
  const { price } = usePrice();
  return (
    <ul className={`sh-lines${compact ? " compact" : ""}`}>
      <AnimatePresence initial={false}>
        {rows.map(({ l, p }) => {
          const colour = p.colours.find((c) => c.name === l.colour);
          return (
            <motion.li key={l.key} layout initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40, height: 0, paddingTop: 0, paddingBottom: 0 }} transition={{ duration: 0.3, ease }}>
              <Link href={productHref(p)} className="sh-line-pic" onClick={() => cart.close()}>
                <ProductVisual p={p} colour={colour} sizes="96px" />
              </Link>
              <div className="sh-line-t">
                <Link href={productHref(p)} onClick={() => cart.close()}>
                  {p.name}
                </Link>
                <small>{[l.colour, l.size && `Size ${l.size}`, p.kind === "review" && "Print issue"].filter(Boolean).join(" · ")}</small>
                <div className="sh-line-ctl">
                  <Qty small value={l.qty} label={p.name} onChange={(v) => cart.setQty(l.key, v)} />
                  <button type="button" className="sh-remove" onClick={() => cart.remove(l.key)}>
                    Remove
                  </button>
                </div>
              </div>
              <b className="sh-line-price">{price(p, l.qty)}</b>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}

/** how far the cart is from free delivery */
export function FreeBar({ subtotal }: { subtotal: number }) {
  const store = useStore();
  const from = freeFrom[store];
  const where = store === "london" ? "in the UK" : "in Nigeria";
  const left = Math.max(0, from - subtotal);
  return (
    <div className="sh-free">
      <p>{left ? <>Add {money(left, store)} more for free delivery {where}</> : <>Your order has free delivery {where}</>}</p>
      <span>
        <i style={{ transform: `scaleX(${Math.min(1, subtotal / from)})` }} />
      </span>
    </div>
  );
}

/* ---------- the header's cart button ---------- */
export function CartButton({ active }: { active?: boolean }) {
  const { count } = useCartTotals();
  const { added } = useCart();
  return (
    <span className="navcart-wrap">
      <button type="button" className={`navcart fx${active ? " on" : ""}`} aria-label={`Your cart, ${count} ${count === 1 ? "item" : "items"}`} onClick={() => cart.open()}>
        <motion.span key={added} className="navcart-ic" initial={added ? { scale: 0.7, rotate: -12 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
          <BagIcon />
        </motion.span>
      </button>
      {/* outside the button, whose hover fill clips anything that overhangs it */}
      <AnimatePresence>
        {count > 0 && (
          <motion.span className="navcart-n" key="n" aria-hidden="true" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 500, damping: 24 }}>
            {count > 99 ? "99+" : count}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/* ---------- the cart drawer ---------- */
export function CartDrawer() {
  const { open } = useCart();
  const { rows, count, subtotal, store } = useCartTotals();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const path = usePathname();
  useScrollLock(open, ".sh-drawer-body");

  // close on Esc, and whenever the page changes
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => cart.close(), [path]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="sh-drawer-wrap" key="drawer">
          <motion.div className="sh-veil" onClick={() => cart.close()} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
          <motion.aside
            className="sh-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <header className="sh-drawer-head">
              <h2>
                Your cart <span>{count}</span>
              </h2>
              <button type="button" className="sh-x" onClick={() => cart.close()} aria-label="Close the cart" autoFocus>
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                  <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            {rows.length === 0 ? (
              <div className="sh-empty">
                <span className="sh-empty-ic">
                  <BagIcon size={30} />
                </span>
                <h3>Your cart is empty</h3>
                <p>Festival books, tees, mugs, bottles, key holders and every issue of Aké Review.</p>
                <Link className="sh-btn" href={routes.shop} onClick={() => cart.close()}>
                  Go to the shop <Arr />
                </Link>
              </div>
            ) : (
              <>
                <FreeBar subtotal={subtotal} />
                <div className="sh-drawer-body">
                  <CartLines compact />
                </div>
                <footer className="sh-drawer-foot">
                  <p className="sh-sub">
                    <span>Subtotal</span>
                    <b>{money(subtotal, store)}</b>
                  </p>
                  <p className="sh-fine">Delivery is worked out at checkout.</p>
                  <Link className="sh-btn" href={`${routes.cart}#checkout`} onClick={() => cart.close()}>
                    Checkout <Arr />
                  </Link>
                  <Link className="sh-btn ghost" href={routes.cart} onClick={() => cart.close()}>
                    View cart
                  </Link>
                  <button type="button" className="sh-keep" onClick={() => cart.close()}>
                    Keep shopping
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
