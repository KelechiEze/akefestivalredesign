"use client";

/*
  The social wall: a follow strip with each Aké account. Instagram, TikTok
  and X posts join below as a masonry of cards once a feed is connected
  (src/lib/social/feed.ts), each opening the original. (The embedded
  Facebook timeline is removed.)
*/
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { socialAccounts } from "@/lib/site";
import { SocialIcon } from "@/components/ui/icons";
import { Arrow, Reveal, SectionHead } from "@/components/shared/page-kit";
import type { Platform, SocialPost } from "@/lib/social/feed";

const NAME: Record<Platform, string> = { youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", x: "X" };
const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Head() {
  return (
    <>
      <SectionHead id="nw-social-t" eyebrow="@akefestival" title="On our socials" side="Follow Aké for festival news, sessions, photos and guest interviews." />
      <ul className="sw-follow">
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
    </>
  );
}

export function SocialWall({ posts }: { posts: SocialPost[] }) {
  const platforms = [...new Set(posts.map((p) => p.platform))];
  const [only, setOnly] = useState<Platform | "all">("all");
  const list = posts.filter((p) => only === "all" || p.platform === only);

  return (
    <section className="lg-sec nw-social" id="social" aria-labelledby="nw-social-t">
      <div className="lg-wrap">
        <Head />
        {platforms.length > 1 && (
          <div className="md-kinds sw-chips" role="group" aria-label="Platform">
            {(["all", ...platforms] as const).map((k) => (
              <button key={k} type="button" aria-pressed={only === k} onClick={() => setOnly(k)}>
                {k === "all" ? "All" : NAME[k]}
              </button>
            ))}
          </div>
        )}
        {posts.length > 0 && (
        <div className="sw-live">
          <motion.ul className="sw-wall" layout>
            <AnimatePresence initial={false}>
              {list.map((p, i) => (
                <motion.li
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] } }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                >
                  <a className={`sw-post ${p.platform} ${p.shape}`} href={p.url} target="_blank" rel="noopener noreferrer">
                    <span className="sw-post-top">
                      <span className="sw-avatar" aria-hidden="true">
                        <Image src="/images/brand/ake-logo.png" alt="" width={451} height={180} />
                      </span>
                      <span className="sw-who">
                        <b>akefestival</b>
                        <small>{fmt(p.date)}</small>
                      </span>
                      <span className={`sw-plat ${p.platform}`} title={NAME[p.platform]}>
                        <SocialIcon name={NAME[p.platform]} size={16} />
                      </span>
                    </span>
                    {p.image && (
                      <span className="sw-media">
                        <Image src={p.image} alt="" fill sizes="(max-width: 700px) 90vw, 30vw" unoptimized={p.platform !== "youtube"} />
                        {(p.platform === "youtube" || p.platform === "tiktok") && (
                          <span className="sw-play" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="18" height="18">
                              <path d="M8 5.5v13l11-6.5Z" fill="currentColor" />
                            </svg>
                          </span>
                        )}
                      </span>
                    )}
                    {p.text && <span className="sw-text">{p.text}</span>}
                    <span className="sw-foot">
                      View on {NAME[p.platform]} <Arrow out />
                    </span>
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
        )}
      </div>
    </section>
  );
}

export function SocialWallSkeleton() {
  return (
    <section className="lg-sec nw-social" id="social" aria-labelledby="nw-social-t" aria-busy="true">
      <div className="lg-wrap">
        <Head />
        <ul className="sw-wall">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i}>
              <span className={`sw-post sw-ghost ${i % 3 === 1 ? "square" : "wide"}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
