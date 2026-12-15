/*
  News › Social: Aké's latest posts from its own accounts, as a wall of
  cards, refreshed about hourly on the server (src/lib/social/feed.ts).
  The posts load inside Suspense, so the rest of the page never waits.
*/
import { Suspense } from "react";
import { getSocialPosts } from "@/lib/social/feed";
import { SocialWall, SocialWallSkeleton } from "./social-wall";

export function SocialSection() {
  return (
    <Suspense fallback={<SocialWallSkeleton />}>
      <Posts />
    </Suspense>
  );
}

async function Posts() {
  const posts = await getSocialPosts();
  return <SocialWall posts={posts} />;
}
