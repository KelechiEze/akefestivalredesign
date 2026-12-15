import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopGrid } from "@/components/features/shop/shop-ui";
import type { Kind } from "@/lib/shop/catalog";

export const metadata: Metadata = { title: "Shop" };

/* The whole shop: merch and the Aké Review, filtered by ?cat= (read inside Suspense). */
export default function Page({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  return (
    <div className="sh-page">
      <div className="sh-wrap">
        <header className="sh-shop-head">
          <p className="sh-k">Aké shop</p>
          <h1>Shop</h1>
          <p>Festival merch and every issue of the Aké Review, delivered in Nigeria or collected at the festival.</p>
        </header>
        <Suspense fallback={<ShopGrid />}>
          <Grid searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function Grid({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  return <ShopGrid key={cat ?? "all"} initial={(cat as Kind) ?? "all"} />;
}
