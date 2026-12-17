"use client";

/* One Aké Review issue: quantity and Add to cart (issues are sold on the site, through the shop's cart). */
import { useState } from "react";
import { cart } from "@/lib/shop/cart";
import { productById, reviewId } from "@/lib/shop/catalog";
import { BagIcon, Qty, usePrice } from "@/components/features/shop/shop-ui";

export function IssueBuy({ year, price }: { year: string; price: string }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { price: priceOf } = usePrice();
  const p = productById(reviewId(year));
  return (
    <div className="rv-one-buy">
      <p className="rv-one-price">{p ? priceOf(p) : price}</p>
      <Qty value={qty} label={`Aké Review ${year}`} onChange={(v) => setQty(Math.max(1, v))} />
      <button
        type="button"
        className={`sh-add${added ? " done" : ""}`}
        onClick={() => {
          cart.add(reviewId(year), { qty });
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1600);
        }}
      >
        <BagIcon size={18} /> {added ? "Added to your cart" : "Add to cart"}
      </button>
    </div>
  );
}
