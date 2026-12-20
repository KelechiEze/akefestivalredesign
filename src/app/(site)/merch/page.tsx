import type { Metadata } from "next";
import { Suspense } from "react";
import { MerchPage } from "@/components/features/shop/merch-page";
import type { Store } from "@/lib/shop/currency";

export const metadata: Metadata = {
  title: "Merch",
  description: "Aké festival tees, mugs, water bottles and key holders. Every sale supports Book Buzz Foundation.",
};

type Params = { cat?: string; store?: string };

/* Merch: the products straight away, filtered by ?cat=, in the shop chosen by ?store= (read inside Suspense). */
export default function Page({ searchParams }: { searchParams: Promise<Params> }) {
  return (
    <Suspense fallback={<MerchPage />}>
      <Content searchParams={searchParams} />
    </Suspense>
  );
}

async function Content({ searchParams }: { searchParams: Promise<Params> }) {
  const { cat, store } = await searchParams;
  const s: Store | undefined = store === "lagos" || store === "london" ? store : undefined;
  return <MerchPage key={cat ?? "all"} initial={cat} store={s} />;
}
