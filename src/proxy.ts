/*
  The visitor's country, for the shop's currency: on a first page visit,
  the country Vercel reads from the request (x-vercel-ip-country) goes into
  the `ake-geo` cookie, which the browser reads (src/lib/shop/currency.ts):
  Nigeria opens Shop Aké Lagos in naira, anywhere else Shop Aké London in
  pounds. Nothing else is stored; locally (no header) nothing is set.
*/
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  if (request.cookies.has("ake-geo")) return res;
  const country = request.headers.get("x-vercel-ip-country");
  if (country && /^[A-Z]{2}$/.test(country)) {
    res.cookies.set("ake-geo", country, { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  }
  return res;
}

export const config = {
  // pages only: not static files, images or API routes
  matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico|.*\\.[a-z0-9]+$).*)"],
};
