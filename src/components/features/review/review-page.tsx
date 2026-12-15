"use client";

/*
  The Aké Review: the festival's journal. The page opens on Past issues:
  every cover, each with its own page and "Add to cart". Issues are bought
  on the site, through the shop's cart (the earlier "Buy back copies" order
  form that handed off to Ouida Books is removed).
*/
import { PastIssues } from "./past-issues";

export function ReviewPage() {
  return (
    <div className="lg pg">
      <PastIssues />
    </div>
  );
}
