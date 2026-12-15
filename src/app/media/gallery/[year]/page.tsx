import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MediaYear } from "@/components/features/media/media-year";
import { archive, archiveYear } from "@/lib/site";

/* Media › Gallery › one festival year: /media/gallery/2024 and so on; any other year is a 404. */
export function generateStaticParams() {
  return archive.map((a) => ({ year: a.year }));
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const { year } = await params;
  return { title: `Aké ${year} · Gallery` };
}

/* the year is read inside Suspense, so every link to this route shares one prefetched shell */
export default function Page({ params }: { params: Promise<{ year: string }> }) {
  return (
    <Suspense fallback={null}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params;
  const y = archiveYear(year);
  if (!y) notFound();
  return <MediaYear y={y} />;
}
