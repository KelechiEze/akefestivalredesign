import Link from "next/link";
import type { Route } from "@/lib/routes";
import { routes } from "@/lib/routes";

/**
 * Temporary body for pages that haven't been built yet.
 * Replace a page's <PagePlaceholder /> with its real content when you work on it.
 */
export function PagePlaceholder({ route }: { route: Route }) {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-white px-6 text-center text-[var(--ake-ink-night)]">
      <span className="mb-6 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--ake-red)]">
        <span className="h-2 w-2 rotate-45 bg-[var(--ake-orange)]" />
        {route.section}
      </span>
      <h1 className="font-grotesk text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[0.95]">{route.title}</h1>
      <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--ake-ink)]">
        This page is being rebuilt. The current version lives at{" "}
        <a href={route.live} className="text-[var(--ake-red)] underline underline-offset-4">
          {route.live.replace("https://", "")}
        </a>
        .
      </p>
      <Link
        href={routes.home.path}
        className="mt-10 rounded-full bg-[var(--ake-orange)] px-6 py-3 text-[15px] font-medium text-white transition-transform active:scale-95"
      >
        ← Back to the festival
      </Link>
    </main>
  );
}
