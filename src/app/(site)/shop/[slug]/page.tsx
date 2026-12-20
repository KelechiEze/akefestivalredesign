import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductPage } from "@/components/features/shop/product-page";
import { productById, products } from "@/lib/shop/catalog";

/* One merch product: /shop/classic-tee and so on. Aké Review issues keep their own pages (/review/<year>). */
const merch = products.filter((p) => p.kind !== "review");

export function generateStaticParams() {
  return merch.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: productById(slug)?.name ?? "Shop" };
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productById(slug);
  if (!p || p.kind === "review") notFound();
  return <ProductPage p={p} />;
}
