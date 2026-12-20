import type { Metadata } from "next";
import { Suspense } from "react";
import { MerchPage } from "@/components/features/shop/merch-page";

export const metadata: Metadata = { title: "Merch · Aké London" };

type Params = { cat?: string; store?: string };

/* Aké London › Merch: opened on Shop Aké London (prices in pounds) unless ?store= says otherwise. */
export default function Page({ searchParams }: { searchParams: Promise<Params> }) {
  return (
    <Suspense fallback={<MerchPage store="london" />}>
      <Content searchParams={searchParams} />
    </Suspense>
  );
}

async function Content({ searchParams }: { searchParams: Promise<Params> }) {
  const { cat, store } = await searchParams;
  return <MerchPage key={cat ?? "all"} initial={cat} store={store === "lagos" ? "lagos" : "london"} />;
}
