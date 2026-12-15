"use client";

/*
  next/link, aware of which festival you are in: on an Aké London page, links
  to the pages both festivals share (Media, News, About, Merch, Shop, Cart)
  go to their London copies, so you stay in London. Use it in place of
  next/link everywhere.
*/
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { isLondon, londonHref } from "@/lib/site/routes";

export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const path = usePathname();
  const to = typeof href === "string" && isLondon(path) ? londonHref(href) : href;
  return <NextLink href={to} {...rest} />;
}
