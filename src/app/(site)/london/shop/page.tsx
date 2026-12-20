import type { Metadata } from "next";
import { ShopPage, type ShopParams } from "@/components/features/shop/shop-page";

export const metadata: Metadata = { title: "Shop · Aké London" };

/* Aké London › Shop: the shop, opened on Shop Aké London (prices in pounds). */
export default function Page({ searchParams }: { searchParams: Promise<ShopParams> }) {
  return <ShopPage searchParams={searchParams} store="london" />;
}
