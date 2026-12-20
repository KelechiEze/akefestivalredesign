/*
  /cart/resume?ref=AKE-…&t=…: the "Return to your cart" / "Try again" link
  in the failed, reminder and cancelled emails. The cart lives in the
  browser, so this refills it from the order (on any device) and opens the
  cart. The token proves the link came from our email; only orders that
  were never paid can be resumed. A new order is made at checkout.
*/
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "@/components/shared/site-link";
import { routes } from "@/lib/site";
import { checkOrderLinkToken, getOrder } from "@/server/orders";
import { RefillCart } from "./refill-cart";

export const metadata: Metadata = { title: "Your cart", robots: { index: false, follow: false } };

const RESUMABLE = new Set(["pending", "failed", "cancelled"]);

async function Resume({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const ref = typeof sp.ref === "string" ? sp.ref.trim().toUpperCase() : "";
  const token = typeof sp.t === "string" ? sp.t.trim() : "";
  const order = ref && token && checkOrderLinkToken(ref, token) ? await getOrder(ref) : null;

  if (order && RESUMABLE.has(order.status)) {
    return <RefillCart lines={order.lines.map((l) => ({ id: l.productId, colour: l.colour ?? undefined, size: l.size ?? undefined, qty: l.qty }))} />;
  }
  const paid = !!order;
  return (
    <div className="sh-empty big">
      <h1>{paid ? "This order is already paid" : "This link doesn’t work any more"}</h1>
      <p>
        {paid
          ? "There's nothing left to pay. Check your email for the receipt, or write to office@akefestival.org with your order number."
          : "It may have been copied incompletely. You can still find everything in the shop."}
      </p>
      <div className="sh-empty-btns">
        <Link className="sh-btn" href={routes.shop}>
          Go to the shop
        </Link>
      </div>
    </div>
  );
}

export default function Page({ searchParams }: PageProps<"/cart/resume">) {
  return (
    <div className="sh-page">
      <div className="sh-wrap">
        <Suspense
          fallback={
            <div className="sh-empty big" role="status">
              <h1>Getting your cart…</h1>
            </div>
          }
        >
          <Resume searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
