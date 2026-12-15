"use client";

/* Share a story: copy its link, or post it to X, Facebook, WhatsApp or LinkedIn. */
import { useState } from "react";

export function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => window.location.href;
  const open = (u: string) => window.open(u, "_blank", "noopener,noreferrer");
  const enc = encodeURIComponent;
  const items = [
    { k: "X", go: () => open(`https://x.com/intent/post?text=${enc(title)}&url=${enc(url())}`) },
    { k: "Facebook", go: () => open(`https://www.facebook.com/sharer/sharer.php?u=${enc(url())}`) },
    { k: "WhatsApp", go: () => open(`https://wa.me/?text=${enc(`${title} ${url()}`)}`) },
    { k: "LinkedIn", go: () => open(`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url())}`) },
  ];
  return (
    <div className="ns-share">
      <p className="ns-side-h">Share this story</p>
      <div className="ns-share-row">
        {items.map((i) => (
          <button key={i.k} type="button" onClick={i.go}>
            {i.k}
          </button>
        ))}
        <button
          type="button"
          className={copied ? "on" : undefined}
          onClick={async () => {
            await navigator.clipboard.writeText(url());
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          }}
        >
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
