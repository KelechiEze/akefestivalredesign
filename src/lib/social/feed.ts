/*
  The News page's social feed: Aké's latest posts from its own accounts,
  newest first, refreshed about once an hour (cacheLife "hours").

  Sources
    YouTube    the channel's public RSS feed: no key needed, so the wall
               always has Aké's latest videos.
    Instagram  a Behold JSON feed (behold.so), set BEHOLD_FEED_URL.
    TikTok,    a Juicer feed (juicer.io) that pulls Aké's TikTok, Instagram,
    Facebook,  Facebook and X accounts together, set JUICER_FEED_ID.
    X
  A source with no key set simply adds nothing, and a source that fails is
  skipped, so the feed never shows made-up posts. Keys live in the hosting
  settings (environment variables), never in the code.
*/
/* never sent to the browser: a client import of anything but types fails the build */
import "server-only";
import { cacheLife } from "next/cache";

export type Platform = "youtube" | "instagram" | "tiktok" | "facebook" | "x";
export type SocialPost = {
  id: string;
  platform: Platform;
  url: string;
  text: string;
  image?: string;
  /** shape of the media: 16:9 video, square photo, 9:16 short */
  shape: "wide" | "square" | "tall" | "text";
  date: string;
};

const LIMIT = 12;
/** Aké's YouTube channel (youtube.com/@AkefestivalOrg) */
const YT_CHANNEL = "UCq4cNqRlINb68Rgv5PaNu4g";
/** at most this many videos, so posts from the other accounts get room */
const YT_MAX = 6;

async function youtube(): Promise<SocialPost[]> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL}`);
  if (!res.ok) return [];
  const xml = await res.text();
  const decode = (t: string) => t.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, YT_MAX).flatMap(([, e]) => {
    const id = e.match(/<yt:videoId>([^<]+)</)?.[1];
    const title = e.match(/<title>([^<]*)</)?.[1] ?? "";
    const date = e.match(/<published>([^<]+)</)?.[1];
    if (!id || !date) return [];
    return [{ id: `yt-${id}`, platform: "youtube" as const, url: `https://www.youtube.com/watch?v=${id}`, text: decode(title), image: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, shape: "wide" as const, date }];
  });
}

type BeholdPost = { id: string; permalink: string; caption?: string; mediaType?: string; mediaUrl?: string; thumbnailUrl?: string; timestamp: string; sizes?: { medium?: { mediaUrl?: string } } };
async function instagram(): Promise<SocialPost[]> {
  const url = process.env.BEHOLD_FEED_URL;
  if (!url) return [];
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  const posts: BeholdPost[] = Array.isArray(data) ? data : (data.posts ?? []);
  return posts.map((p) => ({
    id: `ig-${p.id}`,
    platform: "instagram" as const,
    url: p.permalink,
    text: p.caption ?? "",
    image: p.sizes?.medium?.mediaUrl ?? (p.mediaType === "VIDEO" ? p.thumbnailUrl : p.mediaUrl),
    shape: "square" as const,
    date: p.timestamp,
  }));
}

type JuicerItem = { id: number | string; full_url: string; message?: string; unformatted_message?: string; image?: string; external_created_at: string; source?: { source?: string } };
const juicerPlatform: Record<string, Platform> = { TikTok: "tiktok", Instagram: "instagram", Facebook: "facebook", Twitter: "x", X: "x" };
async function juicer(): Promise<SocialPost[]> {
  const feed = process.env.JUICER_FEED_ID;
  if (!feed) return [];
  const res = await fetch(`https://www.juicer.io/api/feeds/${encodeURIComponent(feed)}?per=${LIMIT}`);
  if (!res.ok) return [];
  const data = await res.json();
  const items: JuicerItem[] = data?.posts?.items ?? [];
  return items.flatMap((p) => {
    const platform = juicerPlatform[p.source?.source ?? ""];
    if (!platform) return [];
    const text = (p.unformatted_message ?? p.message ?? "").replace(/<[^>]+>/g, " ").trim();
    return [
      {
        id: `ju-${p.id}`,
        platform,
        url: p.full_url,
        text,
        image: p.image || undefined,
        shape: !p.image ? ("text" as const) : platform === "tiktok" ? ("tall" as const) : ("square" as const),
        date: p.external_created_at,
      },
    ];
  });
}

/** Every source in parallel; any that fails adds nothing. */
export async function getSocialPosts(): Promise<SocialPost[]> {
  "use cache";
  cacheLife("hours");
  const all = await Promise.all([instagram(), juicer(), youtube()].map((p) => p.catch(() => [] as SocialPost[])));
  // when Juicer and Behold both bring Instagram, keep Behold's
  const seen = new Set<string>();
  return all
    .flat()
    .filter((p) => p.url && !seen.has(p.url) && seen.add(p.url))
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, LIMIT);
}
