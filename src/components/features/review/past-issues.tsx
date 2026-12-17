"use client";

/*
  Past issues: every Aké Review cover as a card that lifts and
  catches a band of light on hover. Under each cover the year, the volume
  and the price, and "Add to cart": issues are sold on the site now, through
  the shop's cart. The cover opens the issue's own page (/review/<year>).
  A marquee closes the section.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { useState } from "react";
import { reviewShelf, routes } from "@/lib/site";
import { cart } from "@/lib/shop/cart";
import { productById, reviewId } from "@/lib/shop/catalog";
import { Arrow } from "@/components/shared/motion-kit";
import { Marquee, Reveal, SectionHead } from "@/components/shared/page-kit";
import { BagIcon, usePrice } from "@/components/features/shop/shop-ui";

export function PastIssues() {
  const { price } = usePrice();
  // the issue's price in the visitor's shop (₦ for Lagos, £ for London)
  const cost = (iss: (typeof reviewShelf)[number]) => {
    const p = productById(reviewId(iss.year));
    return p ? price(p) : iss.price;
  };
  const [just, setJust] = useState<string | null>(null);
  const add = (year: string) => {
    cart.add(reviewId(year));
    setJust(year);
    window.setTimeout(() => setJust((y) => (y === year ? null : y)), 1600);
  };
  return (
    <section className="lg-sec rv-issues" id="past-issues" aria-labelledby="rv-issues-t">
      <div className="lg-wrap">
        <SectionHead
          id="rv-issues-t"
          eyebrow="The archive"
          title="Past issues"
          side="Every issue of the festival's journal of new writing and art, from the first in 2014. Add any issue to your cart; we deliver in Nigeria, or collect yours at the festival."
        />
        <ol className="rv-grid rv-real">
          {reviewShelf.map((iss, k) => (
            <Reveal as="li" key={iss.year} delay={(k % 3) * 0.08}>
              <div className="rv-card">
                <Link className="rv-card-link" href={`${routes.review}/${iss.year}`} aria-label={`Aké Review ${iss.year}, ${cost(iss)}`}>
                  <span className="rv-card-cover">
                    <span className="rv-real-cover">
                      <Image src={iss.cover} alt="" fill sizes="(max-width: 700px) 30vw, 420px" quality={92} draggable={false} />
                      <span className="rv-sheen" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="rv-card-foot">
                    <span>
                      <b>{iss.year}</b>
                      <small>{iss.volume ?? "Aké Review"}</small>
                    </span>
                    <span className="rv-price">
                      {cost(iss)} <Arrow />
                    </span>
                  </span>
                </Link>
                <button type="button" className={`rv-addcart${just === iss.year ? " done" : ""}`} onClick={() => add(iss.year)}>
                  <BagIcon size={16} /> {just === iss.year ? "Added to your cart" : "Add to cart"}
                </button>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
      <div className="pg-light">
        <Marquee words={["Aké Review", "New writing", "Art", "Back issues", "Since 2014"]} />
      </div>
    </section>
  );
}
