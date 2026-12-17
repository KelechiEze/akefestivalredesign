/*
  The shop page (server): Shop Aké Lagos (₦) and Shop Aké London (£), then
  books, the merch and Aké Review, in that order, filtered by ?cat=. Which
  shop opens comes from ?store=, the London copy of the page (`store`), or
  else the visitor's location (see src/lib/shop/currency.ts).
*/
import { Suspense } from "react";
import { ShopGrid, StoreSwitch } from "./shop-ui";
import type { Kind } from "@/lib/shop/catalog";
import type { Store } from "@/lib/shop/currency";

export type ShopParams = { cat?: string; store?: string };
type Params = ShopParams;

export function ShopPage({ searchParams, store }: { searchParams: Promise<Params>; store?: Store }) {
  return (
    <div className="sh-page">
      <div className="sh-wrap">
        <header className="sh-shop-head">
          <p className="sh-k">Aké shop</p>
          <h1>Shop</h1>
          <p>Festival books, merch and every issue of Aké Review. Choose your shop: Aké Lagos in naira, Aké London in pounds.</p>
        </header>
        <Suspense fallback={<StoreSwitch force={store} />}>
          <Switch searchParams={searchParams} store={store} />
        </Suspense>
        <Suspense fallback={<ShopGrid />}>
          <Grid searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function Switch({ searchParams, store }: { searchParams: Promise<Params>; store?: Store }) {
  const q = (await searchParams).store;
  // ?store= wins (the Lagos column links to ?store=lagos, even from London pages)
  const force = q === "lagos" || q === "london" ? q : store;
  return <StoreSwitch force={force} />;
}

async function Grid({ searchParams }: { searchParams: Promise<Params> }) {
  const { cat } = await searchParams;
  return <ShopGrid key={cat ?? "all"} initial={(cat as Kind) ?? "all"} />;
}
