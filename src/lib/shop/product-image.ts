/*
  The address of a product's picture for emails: the real photo for that
  colour when there is one, the Aké Review cover, or else the drawn product
  as a PNG (/api/shop/image/…). `base` is the public site address, since
  email apps need full https links.
*/
import { productById } from "./catalog";

export function productImageUrl(base: string, productId: string, colour?: string | null): string | null {
  const p = productById(productId);
  if (!p) return null;
  const abs = (path: string) => (path.startsWith("http") ? path : `${base}${path}`);
  if (p.kind === "review") {
    if (!p.cover) return null;
    return abs(typeof p.cover === "string" ? p.cover : p.cover.src);
  }
  const photo = (colour && p.photos?.[colour]?.[0]) || (!colour && p.photos ? Object.values(p.photos)[0]?.[0] : undefined);
  if (photo) return abs(photo);
  const c = colour && p.colours.some((x) => x.name === colour) ? colour : p.colours[0]?.name;
  return `${base}/api/shop/image/${encodeURIComponent(p.id)}${c ? `?colour=${encodeURIComponent(c)}` : ""}`;
}
