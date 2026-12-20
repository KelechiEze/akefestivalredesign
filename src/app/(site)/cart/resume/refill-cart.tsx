"use client";

/* Puts an unpaid order's items back in the cart (Shop Aké Lagos) and opens it. */
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { cart } from "@/lib/shop/cart";
import { storeState } from "@/lib/shop/currency";

export function RefillCart({ lines }: { lines: { id: string; colour?: string; size?: string; qty: number }[] }) {
  const router = useRouter();
  useEffect(() => {
    // the order was in naira, so show the Lagos shop
    if (storeState.get() !== "lagos") storeState.set("lagos");
    cart.clear();
    for (const l of lines) cart.add(l.id, { colour: l.colour, size: l.size, qty: l.qty, open: false });
    router.replace("/cart");
  }, [lines, router]);

  return (
    <div className="sh-empty big" role="status">
      <h1>Getting your cart…</h1>
    </div>
  );
}
