/*
  The visitor's rough location, from the request (no pop-up, nothing asked):
    ake-geo    country (x-vercel-ip-country): Nigeria opens Shop Aké Lagos
               in naira, anywhere else Shop Aké London in pounds
               (src/lib/shop/currency.ts)
    ake-place  region and city (x-vercel-ip-country-region, x-vercel-ip-city),
               e.g. "LA|Ikeja": only a guess to pre-fill the checkout's
               state and town, which the customer can change
               (readPlaceGuess in src/lib/shop/address.ts)
  Set on a first page visit and kept 30 days. Locally (no headers) nothing
  is set.

  The admin dashboard (backend plan, Phase 4): its pages live in
  src/app/(admin)/ake-console/ but open only at /<ADMIN_PATH>/…, a long
  random secret kept in Vercel's settings, never in the repo. That address
  is rewritten here to /ake-console/…; /ake-console and /admin themselves
  get the normal 404, as does everything when ADMIN_PATH is missing. Admin
  responses are never cached or indexed and never send a Referer, so the
  address can't leak through a link. Hiding the address is only the outer
  layer: every admin page and action also checks the signed-in session.
*/
import { NextResponse, type NextRequest } from "next/server";

const MONTH = 60 * 60 * 24 * 30;
const INTERNAL = "/ake-console";
// same rule as ADMIN_PATH_RE in src/server/env.ts (server-only code can't be imported here)
const ADMIN_PATH_RE = /^[A-Za-z0-9_-]{32,128}$/;

const under = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

function adminCsp(): string {
  const dev = process.env.NODE_ENV !== "production";
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' https://challenges.cloudflare.com${dev ? " ws: http://localhost:*" : ""}`,
    "frame-src https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

function admin(request: NextRequest): NextResponse | null {
  const path = request.nextUrl.pathname;
  // the internal folder and the obvious guess are never served directly
  if (under(path, INTERNAL) || under(path.toLowerCase(), "/admin")) {
    return NextResponse.rewrite(new URL("/_not-found-admin", request.url));
  }
  const secret = process.env.ADMIN_PATH?.trim();
  if (!secret || !ADMIN_PATH_RE.test(secret) || !under(path, `/${secret}`)) return null;

  const url = request.nextUrl.clone();
  url.pathname = INTERNAL + path.slice(secret.length + 1);
  const res = NextResponse.rewrite(url);
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.headers.set("Cache-Control", "no-store, max-age=0");
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("Content-Security-Policy", adminCsp());
  return res;
}

export function proxy(request: NextRequest) {
  const adminRes = admin(request);
  if (adminRes) return adminRes;

  const res = NextResponse.next();
  const h = request.headers;

  if (!request.cookies.has("ake-geo")) {
    const country = h.get("x-vercel-ip-country");
    if (country && /^[A-Z]{2}$/.test(country)) res.cookies.set("ake-geo", country, { path: "/", maxAge: MONTH, sameSite: "lax" });
  }

  if (!request.cookies.has("ake-place")) {
    const region = h.get("x-vercel-ip-country-region") ?? "";
    let city = "";
    try {
      city = decodeURIComponent(h.get("x-vercel-ip-city") ?? "");
    } catch {}
    const okRegion = /^[A-Z0-9]{1,3}$/.test(region) ? region : "";
    const okCity = city.length <= 60 && /^[\p{L}\p{M} .'-]*$/u.test(city) ? city : "";
    if (okRegion || okCity) res.cookies.set("ake-place", encodeURIComponent(`${okRegion}|${okCity}`), { path: "/", maxAge: MONTH, sameSite: "lax" });
  }
  return res;
}

export const config = {
  // pages only: not static files, images or API routes
  matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico|.*\\.[a-z0-9]+$).*)"],
};
