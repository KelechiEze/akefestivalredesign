"use client";

/*
  The cart page (/cart): every line with steppers on the left; on the right
  the order summary and checkout (#checkout): contact, delivery (with the free
  delivery threshold), address, and the total. Payment is not connected yet:
  the pay button says so plainly and keeps the cart as it is.
*/
import Link from "@/components/shared/site-link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cart } from "@/lib/shop/cart";
import { deliveriesFor, freeFrom, money } from "@/lib/shop/catalog";
import { routes } from "@/lib/site";
import { Arr, BagIcon, CartLines, FreeBar, useCartTotals } from "./shop-ui";

export function CartPage() {
  const { rows, count, subtotal, store } = useCartTotals();
  const deliveries = deliveriesFor[store];
  const [picked, setDel] = useState<string>(deliveries[0].key);
  const [note, setNote] = useState(false);
  // the shop may change under the page: fall back to its first delivery option
  const d = deliveries.find((x) => x.key === picked) ?? deliveries[0];
  const del = d.key;
  const free = del !== "pickup" && subtotal >= freeFrom[store];
  const ship = free ? 0 : d.price;
  const total = subtotal + ship;
  const naira = (n: number) => money(n, store);
  const london = store === "london";

  return (
    <div className="sh-page">
      <div className="sh-wrap">
        <nav className="sh-crumbs" aria-label="Breadcrumb">
          <Link href={routes.shop}>Shop</Link>
          <i aria-hidden="true">•</i>
          <span aria-current="page">Cart</span>
        </nav>
        <header className="sh-cart-head">
          <h1>
            Your cart <span>{count}</span>
          </h1>
          <Link className="sh-link" href={routes.shop}>
            <Arr back /> Keep shopping
          </Link>
        </header>

        {rows.length === 0 ? (
          <div className="sh-empty big">
            <span className="sh-empty-ic">
              <BagIcon size={34} />
            </span>
            <h2>Your cart is empty</h2>
            <p>Festival books, tees, mugs, bottles, key holders and every issue of Aké Review are waiting in the shop.</p>
            <div className="sh-empty-btns">
              <Link className="sh-btn" href={routes.shop}>
                Go to the shop <Arr />
              </Link>
              <Link className="sh-btn ghost" href={`${routes.shop}?cat=review`}>
                Aké Review
              </Link>
            </div>
          </div>
        ) : (
          <div className="sh-cart">
            <div className="sh-cart-lines">
              <CartLines />
              <button type="button" className="sh-clear" onClick={() => cart.clear()}>
                Empty the cart
              </button>
            </div>

            <form
              className="sh-checkout"
              id="checkout"
              onSubmit={(e) => {
                e.preventDefault();
                /* clear the typed details; the cart and the delivery choice stay */
                e.currentTarget.reset();
                setNote(true);
              }}
            >
              <h2>Checkout</h2>
              <FreeBar subtotal={subtotal} />

              <fieldset className="sh-fs">
                <legend>Your details</legend>
                <label>
                  <span>Full name</span>
                  <input name="name" autoComplete="name" required placeholder="Your full name" />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
                </label>
                <label>
                  <span>Phone (for the courier)</span>
                  <input name="phone" type="tel" autoComplete="tel" required placeholder={london ? "+44…" : "+234…"} />
                </label>
              </fieldset>

              <fieldset className="sh-fs">
                <legend>Delivery</legend>
                <div className="sh-ship-opts">
                  {deliveries.map((x) => (
                    <label key={x.key} className={del === x.key ? "on" : ""}>
                      <input type="radio" name="delivery" value={x.key} checked={del === x.key} onChange={() => setDel(x.key)} />
                      <span className="sh-ship-t">
                        <b>{x.label}</b>
                        <small>{x.note}</small>
                      </span>
                      <em>{x.price === 0 ? "Free" : free ? <s>{naira(x.price)}</s> : naira(x.price)}</em>
                    </label>
                  ))}
                </div>
                <AnimatePresence initial={false}>
                  {del !== "pickup" && (
                    <motion.label className="sh-addr" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <span>Delivery address</span>
                      <textarea name="address" autoComplete="street-address" required placeholder={london ? "Street, town, postcode" : "Street, area, city, state"} />
                    </motion.label>
                  )}
                </AnimatePresence>
              </fieldset>

              <dl className="sh-sum">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{naira(subtotal)}</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>{ship === 0 ? "Free" : naira(ship)}</dd>
                </div>
                <div className="tot">
                  <dt>Total</dt>
                  <dd>{naira(total)}</dd>
                </div>
              </dl>

              <button className="sh-btn pay" type="submit">
                Pay {naira(total)} <Arr />
              </button>
              <p className="sh-fine">{london ? "Paid securely in pounds. Orders are packed by the Aké London team." : "Paid securely in naira. Orders are packed by the Aké team in Lagos."}</p>
              <AnimatePresence>
                {note && (
                  <motion.p className="sh-note" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    Online payment is not switched on yet. Once the payment provider ({london ? "Stripe" : "Paystack"}) is connected, this button takes you to pay. Your cart is saved.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
