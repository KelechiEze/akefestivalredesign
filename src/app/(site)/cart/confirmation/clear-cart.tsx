"use client";

/* Shown only once an order is paid: empties the cart in this browser. */
import { useEffect } from "react";
import { cart } from "@/lib/shop/cart";

export function ClearCart() {
  useEffect(() => {
    cart.clear();
  }, []);
  return null;
}
