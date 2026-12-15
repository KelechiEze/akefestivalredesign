import type { Metadata } from "next";
import { Suspense } from "react";
import { MerchPage } from "@/components/features/shop/merch-page";

export const metadata: Metadata = {
  title: "Merch",
  description: "Aké festival tees, mugs, water bottles and key holders. Every sale supports Book Buzz Foundation.",
};

/* Merch: the products straight away, filtered by ?cat= (read inside Suspense). */
export default function Page({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  return (
    <Suspense fallback={<MerchPage />}>
      <Content searchParams={searchParams} />
    </Suspense>
  );
}

async function Content({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  return <MerchPage key={cat ?? "all"} initial={cat} />;
}
