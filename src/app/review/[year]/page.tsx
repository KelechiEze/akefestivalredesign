import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IssuePage } from "@/components/features/review/issue-page";
import { reviewShelf, shelfIssue } from "@/lib/site";

/* One Aké Review issue: /review/2022 and so on, one page per issue on the shelf;
   any other year is a 404. */

export function generateStaticParams() {
  return reviewShelf.map((i) => ({ year: i.year }));
}

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const { year } = await params;
  return { title: `The Aké Review ${year}` };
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
  const iss = shelfIssue(year);
  if (!iss) notFound();
  return <IssuePage iss={iss} />;
}
