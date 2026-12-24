"use client";

/*
  The footer's newsletter block ("Stay close to the story") shows only on the
  home page and the contact page (About, Lagos and London). Elsewhere the
  footer starts with its link columns; newsletter links go to the News page's
  sign-up (NEWSLETTER in src/lib/site/routes.ts).
*/
import { usePathname } from "next/navigation";

const SHOWN_ON = new Set(["/", "/about", "/london/about"]);

export function FooterSignup({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return SHOWN_ON.has(path) ? <>{children}</> : null;
}
