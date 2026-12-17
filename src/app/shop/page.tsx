import type { Metadata } from "next";
import { ShopPage, type ShopParams } from "@/components/features/shop/shop-page";

export const metadata: Metadata = { title: "Shop" };

/* The shop: Shop Aké Lagos and Shop Aké London; books, then merch, then Aké Review. */
export default function Page({ searchParams }: { searchParams: Promise<ShopParams> }) {
  return <ShopPage searchParams={searchParams} />;
}
