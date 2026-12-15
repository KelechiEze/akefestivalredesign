import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StoryPage } from "@/components/features/news/story-page";
import { pressStories, pressStory } from "@/lib/site";

/* One news story: /news/<slug>; any other slug is a 404. */
export function generateStaticParams() {
  return pressStories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = pressStory(slug);
  return s ? { title: s.headline, description: s.dek } : {};
}

/* the slug is read inside Suspense, so every link to this route shares one prefetched shell */
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = pressStory(slug);
  if (!s) notFound();
  return <StoryPage s={s} />;
}
