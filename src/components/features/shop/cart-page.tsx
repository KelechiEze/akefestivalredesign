"use client";

/*
  The cart page (/cart): every line with steppers on the left; on the right
  the order summary and checkout (#checkout): contact, deliver or collect,
  the address, and the total.

  The address depends on the shop (src/lib/shop/address.ts):
    Shop Aké Lagos   street, landmark, town, state; the state sets the
                     delivery price (Lagos State or elsewhere in Nigeria)
    Shop Aké London  UK only: two lines, town, postcode
  Fields carry autocomplete names so phones fill a saved address in one tap;
  the state and town start from a rough guess from the visitor's connection
  (the ake-place cookie, src/proxy.ts), which they can change.

  The form goes to createOrder (src/server/actions/checkout.ts) with the
  cart lines only; the server checks the address, prices everything and,
  for Lagos, returns Paystack's payment page, which the browser opens.
  Shop Aké London is checked the same way, then told its payment isn't
  switched on yet (Phase 5); the cart stays.
*/
import Link from "@/components/shared/site-link";
import { AnimatePresence, motion } from "motion/react";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { cart, type Line } from "@/lib/shop/cart";
import { storeState, type Store } from "@/lib/shop/currency";
import { createOrder } from "@/server/actions/checkout";
import { initialCheckoutState } from "@/server/actions/checkout-state";
import { HONEYPOT } from "@/server/actions/form-state";
import { Turnstile } from "@/components/ui/turnstile";
import { FormNoticeModal, type Notice } from "@/components/ui/form-notice-modal";
import { deliveriesFor, money, type Product } from "@/lib/shop/catalog";
import { COUNTRY, NIGERIA_STATES, PICKUP_LABEL, deliveryFor, deliveryFrom, readPlaceGuess, type DeliveryMethod } from "@/lib/shop/address";
import { routes } from "@/lib/site";
import { Arr, BagIcon, CartLines, FreeBar, useCartTotals } from "./shop-ui";

export function CartPage() {
  const { rows, count, subtotal, store } = useCartTotals();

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
            <p>Tees, mugs, bottles, key holders and every issue of Aké Review are waiting in the shop.</p>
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

            <Checkout store={store} subtotal={subtotal} rows={rows} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- the checkout form ---------- */

function Checkout({ store, subtotal, rows }: { store: Store; subtotal: number; rows: { l: Line; p: Product }[] }) {
  const london = store === "london";
  const fmt = (n: number) => money(n, store);
  const [method, setMethod] = useState<DeliveryMethod>("deliver");
  // the rough guess from the visitor's connection; read once (this form only exists in the browser)
  const [guess] = useState(() => (typeof document === "undefined" ? {} : readPlaceGuess(document.cookie)));
  const guessedState = guess.region && NIGERIA_STATES.some((s) => s.code === guess.region) ? guess.region : "";
  // the chosen state, kept per shop so switching shops starts clean
  const [picked, setPicked] = useState<{ store: Store; code: string } | null>(null);
  const stateCode = store === "lagos" ? (picked?.store === "lagos" ? picked.code : guessedState) : "";

  const quote = deliveryFor(store, method, { stateCode, subtotal });
  const total = subtotal + (quote?.price ?? 0);
  const rates = deliveriesFor[store];
  const pickup = rates.find((r) => r.key === "pickup")!;

  const [state, checkout, pending] = useActionState(createOrder, initialCheckoutState);
  const err = state.errors ?? {};
  // stays busy while the browser leaves for Paystack
  const leaving = state.ok && !!state.payUrl;
  const busy = pending || leaving;

  // a problem with the whole order opens a modal; a field to fix stays under the field and gets the focus
  const formRef = useRef<HTMLFormElement>(null);
  const [closedAt, setClosedAt] = useState<number | undefined>();
  const hasFieldErrors = Object.keys(err).length > 0;
  const notice: Notice | null =
    !state.ok && state.message && !hasFieldErrors && state.at !== undefined && state.at !== closedAt
      ? state.notice === "info"
        ? { tone: "info", title: "Your details are all fine", message: state.message.replace(/^Thanks, your details are all fine\. /, "") }
        : { tone: "problem", title: "Your order wasn't placed", message: state.message }
      : null;

  useEffect(() => {
    if (state.ok && state.payUrl) window.location.assign(state.payUrl);
    else if (hasFieldErrors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state, hasFieldErrors]);

  const fieldError = (name: string) =>
    err[name] ? (
      <span className="ft-err" id={`${name}-err`} role="alert">
        {err[name]}
      </span>
    ) : null;
  const aria = (name: string) => ({ "aria-invalid": !!err[name], "aria-describedby": err[name] ? `${name}-err` : undefined });

  const deliverNote = london
    ? rates.find((r) => r.key === "uk")?.note
    : `${fmt(rates.find((r) => r.key === "lagos")!.price)} in Lagos State · ${fmt(rates.find((r) => r.key === "nigeria")!.price)} elsewhere in Nigeria`;
  const deliverPrice = () => {
    if (method === "deliver" && quote) return quote.free ? <><s>{fmt(quote.fullPrice)}</s> Free</> : fmt(quote.price);
    return `from ${fmt(deliveryFrom(store))}`;
  };

  return (
    <form
      ref={formRef}
      className="sh-checkout"
      id="checkout"
      aria-busy={busy}
      onSubmit={(e) => {
        e.preventDefault();
        if (busy) return;
        const data = new FormData(e.currentTarget);
        // only what's in the cart: the server works out every price
        data.set("lines", JSON.stringify(rows.map(({ l }) => ({ id: l.id, colour: l.colour, size: l.size, qty: l.qty }))));
        data.set("store", store);
        data.set("method", method);
        startTransition(() => checkout(data));
      }}
    >
      <div className="ft-hp" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <h2>Checkout</h2>
      <FreeBar subtotal={subtotal} />

      <fieldset className="sh-fs">
        <legend>Your details</legend>
        <label>
          <span>Full name</span>
          <input name="name" autoComplete="name" required maxLength={100} placeholder="Your full name" {...aria("name")} />
          {fieldError("name")}
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} placeholder="you@example.com" {...aria("email")} />
          {fieldError("email")}
        </label>
        <label>
          <span>Phone (for the courier)</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} placeholder={london ? "07700 900123 or +44…" : "0803 123 4567 or +234…"} {...aria("phone")} />
          {fieldError("phone")}
        </label>
      </fieldset>

      <fieldset className="sh-fs">
        <legend>Delivery</legend>
        <div className="sh-ship-opts">
          <label className={method === "deliver" ? "on" : ""}>
            <input type="radio" name="method-choice" value="deliver" checked={method === "deliver"} onChange={() => setMethod("deliver")} />
            <span className="sh-ship-t">
              <b>{london ? "Deliver to a UK address" : "Deliver to my address"}</b>
              <small>{deliverNote}</small>
            </span>
            <em>{deliverPrice()}</em>
          </label>
          <label className={method === "pickup" ? "on" : ""}>
            <input type="radio" name="method-choice" value="pickup" checked={method === "pickup"} onChange={() => setMethod("pickup")} />
            <span className="sh-ship-t">
              <b>{PICKUP_LABEL[store]}</b>
              <small>{pickup.note}</small>
            </span>
            <em>Free</em>
          </label>
        </div>

        <AnimatePresence initial={false}>
          {method === "deliver" && (
            <motion.div key={store} className="sh-addr" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
              <div className="sh-addr-in">
                <label>
                  <span>{london ? "Address line 1" : "Street address"}</span>
                  <input name="line1" autoComplete="address-line1" required maxLength={150} placeholder={london ? "House number and street" : "e.g. 12 Allen Avenue"} {...aria("line1")} />
                  {fieldError("line1")}
                </label>
                <label>
                  <span>
                    {london ? "Address line 2" : "Landmark or directions"} <i className="sh-opt">optional</i>
                  </span>
                  <input name="line2" autoComplete="address-line2" maxLength={150} placeholder={london ? "Flat, building" : "e.g. opposite the filling station"} {...aria("line2")} />
                  {fieldError("line2")}
                </label>
                <div className="sh-row2">
                  <label>
                    <span>Town or city</span>
                    <input name="city" autoComplete="address-level2" required maxLength={60} defaultValue={guess.city ?? ""} placeholder={london ? "e.g. London" : "e.g. Ikeja"} {...aria("city")} />
                    {fieldError("city")}
                  </label>
                  {london ? (
                    <label>
                      <span>Postcode</span>
                      <input name="postcode" autoComplete="postal-code" autoCapitalize="characters" required maxLength={10} placeholder="SW1A 1AA" {...aria("postcode")} />
                      {fieldError("postcode")}
                    </label>
                  ) : (
                    <label>
                      <span>State</span>
                      <select name="state" autoComplete="address-level1" required value={stateCode} onChange={(e) => setPicked({ store: "lagos", code: e.target.value })} {...aria("state")}>
                        <option value="" disabled>
                          Choose your state
                        </option>
                        {NIGERIA_STATES.map((s) => (
                          <option key={s.code} value={s.code}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      {fieldError("state")}
                    </label>
                  )}
                </div>
                <p className="sh-country">
                  Country: <b>{COUNTRY[store]}</b>
                  {london && (
                    <>
                      {" "}
                      · We deliver to UK addresses only. Sending to Nigeria?{" "}
                      <button type="button" className="sh-inline" onClick={() => storeState.set("lagos")}>
                        Switch to Shop Aké Lagos
                      </button>
                    </>
                  )}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </fieldset>

      <dl className="sh-sum">
        <div>
          <dt>Subtotal</dt>
          <dd>{fmt(subtotal)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{quote ? (quote.price === 0 ? "Free" : fmt(quote.price)) : "Choose your state"}</dd>
        </div>
        <div className="tot">
          <dt>Total</dt>
          <dd>{fmt(total)}</dd>
        </div>
      </dl>

      <Turnstile resetKey={state.at} />
      <button className="sh-btn pay" type="submit" disabled={busy}>
        {busy ? (
          london ? "Checking your details…" : "Opening secure payment…"
        ) : (
          <>
            {quote ? `Pay ${fmt(total)}` : "Continue to payment"} <Arr />
          </>
        )}
      </button>
      <p className="sh-fine">
        {london
          ? "Paid securely in pounds once Shop Aké London's payment is switched on. Orders are packed by the Aké London team."
          : "Paid securely in naira through Paystack (card, bank transfer or USSD; cards from abroad work too). Orders are packed by the Aké team in Lagos."}
      </p>
      <FormNoticeModal notice={notice} onClose={() => setClosedAt(state.at)} />
    </form>
  );
}
