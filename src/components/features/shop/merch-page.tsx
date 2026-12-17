"use client";

/*
  Merch (/merch): straight into the products. The filter tabs (All,
  T-shirts, Mugs, Water bottles, Key holders) and the grid, four to a row,
  then a band pointing to Aké Review issues in the shop.
*/
import Link from "@/components/shared/site-link";
import { merchKinds, type Kind } from "@/lib/shop/catalog";
import { routes } from "@/lib/site";
import type { Store } from "@/lib/shop/currency";
import { Arr, ShopGrid, StoreSwitch } from "./shop-ui";

/** `store`: open on Shop Aké Lagos or Shop Aké London (else the visitor's location decides). */
export function MerchPage({ initial, store }: { initial?: string; store?: Store }) {
  const only = merchKinds.map((k) => k.key) as Kind[];
  const start = only.includes(initial as Kind) ? (initial as Kind) : "all";
  return (
    <div className="sh-page mc">
      <section className="sh-wrap mc-shop" id="products" aria-labelledby="mc-shop-t">
        <div className="mc-shop-head">
          <h1 id="mc-shop-t">The collection</h1>
          <p>Tees, mugs, water bottles and key holders, made for Aké. Every sale supports Book Buzz Foundation.</p>
        </div>
        <StoreSwitch force={store} />
        <ShopGrid only={only} initial={start} />
      </section>
      <section className="sh-wrap mc-review" aria-label="Aké Review">
        <Link href={`${routes.shop}?cat=review`} className="mc-review-in">
          <span>
            <small>Also in the shop</small>
            <b>Every issue of Aké Review, from 2014 to 2026</b>
          </span>
          <span className="mc-review-go">
            Browse the issues <Arr />
          </span>
        </Link>
      </section>
    </div>
  );
}
