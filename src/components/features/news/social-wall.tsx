"use client";

/*
  On our socials: Aké's latest posts from its own accounts, as a bento wall.

  Tabs        All, then each account (Instagram, YouTube, X, Facebook), with
              a count of the posts loaded from it.
  The wall    a grid where the newest post takes a big 2×2 tile and the
              rest fill in around it. Photo posts are full-bleed with the
              caption over a soft shade; text posts (X, Facebook) sit on the
              platform's colour. Every tile opens the original post.
  No feed     an account whose feed is not connected yet (see
              src/lib/social/feed.ts) gets a "see the latest" tile that opens
              the account instead: the wall never shows made-up posts.
  Follow      the accounts as a strip of follow buttons along the foot.
*/
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { socialAccounts } from "@/lib/site";
import { SocialIcon } from "@/components/ui/icons";
import { Arrow, Reveal, SectionHead } from "@/components/shared/page-kit";
import type { Platform, SocialPost } from "@/lib/social/feed";

import { SwipeHint } from "@/components/shared/swipe-hint";
const NAME: Record<Platform, string> = { youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", x: "X" };
const KEY: Record<string, Platform> = { YouTube: "youtube", Instagram: "instagram", TikTok: "tiktok", Facebook: "facebook", X: "x" };
const ago = (d: string) => {
  const days = Math.floor((Date.now() - +new Date(d)) / 864e5);
  if (days < 1) return "Today";
  if (days < 7) return `${days}d ago`;
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

function Head() {
  return <SectionHead id="nw-social-t" eyebrow="@akefestival" title="On our socials" side="What Aké is posting right now: festival news, sessions, photos and guest interviews." />;
}

function Follow() {
  return (
    <ul className="sw-follow sx-follow">
      {socialAccounts.map((a, i) => (
        <Reveal as="li" key={a.label} delay={i * 0.05}>
          <a className={`sw-acc ${a.label.toLowerCase()}`} href={a.href} target="_blank" rel="noopener noreferrer">
            <span className="sw-acc-ic">
              <SocialIcon name={a.label} size={20} />
            </span>
            <span className="sw-acc-t">
              <b>{a.label}</b>
              <small>{a.handle}</small>
            </span>
            <span className="sw-acc-go">
              Follow <Arrow out />
            </span>
          </a>
        </Reveal>
      ))}
    </ul>
  );
}

type Tile = { kind: "post"; p: SocialPost } | { kind: "open"; platform: Platform; label: string; handle: string; href: string };

export function SocialWall({ posts }: { posts: SocialPost[] }) {
  const [only, setOnly] = useState<Platform | "all">("all");
  const accounts = socialAccounts.map((a) => ({ ...a, platform: KEY[a.label] })).filter((a) => a.platform);
  const count = (pl: Platform) => posts.filter((p) => p.platform === pl).length;

  // the posts, then a "see the latest" tile for each account with none loaded
  const tiles: Tile[] = [
    ...posts.filter((p) => only === "all" || p.platform === only).map((p): Tile => ({ kind: "post", p })),
    ...accounts.filter((a) => (only === "all" || a.platform === only) && count(a.platform) === 0).map((a): Tile => ({ kind: "open", ...a })),
  ];

  return (
    <section className="lg-sec nw-social sx" id="social" aria-labelledby="nw-social-t">
      <div className="lg-wrap">
        <Head />
        <div className="sx-tabs" role="tablist" aria-label="Platform">
          {[{ platform: "all" as const, label: "All" }, ...accounts].map((a) => {
            const on = only === a.platform;
            const n = a.platform === "all" ? posts.length : count(a.platform);
            return (
              <button key={a.platform} type="button" role="tab" aria-selected={on} className={`sx-tab ${a.platform}${on ? " on" : ""}`} onClick={() => setOnly(a.platform)}>
                {on && <motion.span layoutId="sx-tab" className="sx-tab-bg" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                {a.platform !== "all" && <SocialIcon name={a.label} size={15} />}
                <span>{a.label}</span>
                {n > 0 && <sup>{n}</sup>}
              </button>
            );
          })}
        </div>

        <motion.ul className="sx-grid m-swipe" layout>
          <AnimatePresence initial={false} mode="popLayout">
            {tiles.map((t, i) => (
              <motion.li
                key={t.kind === "post" ? t.p.id : `open-${t.platform}`}
                layout
                className={i === 0 && t.kind === "post" ? "sx-big" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              >
                {t.kind === "post" ? <PostTile p={t.p} big={i === 0} /> : <OpenTile t={t} />}
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <SwipeHint />

        <Follow />
      </div>
    </section>
  );
}

function PostTile({ p, big }: { p: SocialPost; big: boolean }) {
  const name = NAME[p.platform];
  const video = p.platform === "youtube" || p.platform === "tiktok";
  return (
    <a className={`sx-post ${p.platform}${p.image ? " pic" : " txt"}`} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${name} post: ${p.text.slice(0, 80) || "open"}`}>
      {p.image && (
        <span className="sx-img">
          <Image src={p.image} alt="" fill sizes={big ? "(max-width: 700px) 92vw, 50vw" : "(max-width: 700px) 46vw, 25vw"} unoptimized={!p.image.includes("ytimg.com")} />
        </span>
      )}
      <span className="sx-top">
        <span className={`sx-plat ${p.platform}`}>
          <SocialIcon name={name} size={14} />
        </span>
        <small>{ago(p.date)}</small>
      </span>
      {video && (
        <span className="sx-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path d="M8 5.5v13l11-6.5Z" fill="currentColor" />
          </svg>
        </span>
      )}
      <span className="sx-cap">
        {p.text && <span className="sx-text">{p.text}</span>}
        <span className="sx-view">
          View on {name} <Arrow out />
        </span>
      </span>
    </a>
  );
}

function OpenTile({ t }: { t: Extract<Tile, { kind: "open" }> }) {
  return (
    <a className={`sx-open ${t.platform}`} href={t.href} target="_blank" rel="noopener noreferrer">
      <span className="sx-open-ic">
        <SocialIcon name={t.label} size={26} />
      </span>
      <span className="sx-open-t">
        <small>Latest on {t.label}</small>
        <b>{t.handle}</b>
      </span>
      <span className="sx-view">
        See the posts <Arrow out />
      </span>
    </a>
  );
}

export function SocialWallSkeleton() {
  return (
    <section className="lg-sec nw-social sx" id="social" aria-labelledby="nw-social-t" aria-busy="true">
      <div className="lg-wrap">
        <Head />
        <ul className="sx-grid m-swipe">
          {Array.from({ length: 7 }, (_, i) => (
            <li key={i} className={i === 0 ? "sx-big" : undefined}>
              <span className="sx-ghost" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
