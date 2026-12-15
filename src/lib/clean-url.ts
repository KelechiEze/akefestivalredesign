"use client";

/*
  Clean addresses: section links (/lagos#programme, #products) still land on
  their section, but the "#…" never stays in the address bar.

  scrollToSection  scrolls a section into view (smoothly unless the reader
                   prefers reduced motion) and leaves the URL as it is.
  dropHash         takes the hash off the current address without a
                   navigation, keeping Next's history state.
  useCleanHashes   on every page: same-page section links scroll without
                   adding a hash, and a hash that arrives with a page (a link
                   from another page, or a pasted address) is followed, then
                   removed.
*/
import { useEffect } from "react";

export function dropHash() {
  if (!window.location.hash) return;
  window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
}

export function scrollToSection(id: string, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return false;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth && !calm ? "smooth" : "instant", block: "start" });
  return true;
}

/** follow the hash the page arrived with, then clear it */
export function settleHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  scrollToSection(id, false);
  dropHash();
}

export function useCleanHashes() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (!url.hash || url.origin !== window.location.origin) return;
      // only links to a section of this very page; other pages go through the router
      if (url.pathname !== window.location.pathname || url.search !== window.location.search) return;
      const id = decodeURIComponent(url.hash.slice(1));
      if (!document.getElementById(id)) return;
      e.preventDefault();
      scrollToSection(id);
      dropHash();
    };
    const onHash = () => settleHash();
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
}
