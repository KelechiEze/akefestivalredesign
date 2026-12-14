"use client";

/*
  Past issues: the real Aké Review covers, as sold by Ouida Books in Lagos,
  laid out as the earlier shelf of drawn covers was: a numbered card per
  issue that lifts and catches a band of light on hover. Under each cover,
  the year, the volume and Ouida's price; the card opens that issue's own
  page (/review/<year>), which links on to Ouida Books.

  (The earlier grid of drawn covers is kept, commented out, in review-page.tsx.)
*/
import Image from "next/image";
import Link from "next/link";
import { reviewShelf, routes } from "@/lib/site";
import { Arrow } from "@/components/shared/motion-kit";
import { Reveal, SectionHead } from "@/components/shared/page-kit";

export function PastIssues() {
  return (
    <section className="lg-sec rv-issues" id="past-issues" aria-labelledby="rv-issues-t">
      <div className="lg-wrap">
        <SectionHead
          id="rv-issues-t"
          eyebrow="The archive"
          title="Past issues"
          side="One card per issue: cover, year, contributors and a read or download link. Covers come from the current Aké Review pages."
        />
        <ol className="rv-grid rv-real">
          {reviewShelf.map((iss, k) => (
            <Reveal as="li" key={iss.year} delay={(k % 3) * 0.08}>
              <Link className="rv-card" href={`${routes.review}/${iss.year}`} aria-label={`The Aké Review ${iss.year}, ${iss.price}`}>
                <span className="rv-card-n" aria-hidden="true">
                  {String(k + 1).padStart(2, "0")}
                </span>
                <span className="rv-card-cover">
                  <span className="rv-real-cover">
                    <Image src={iss.cover} alt="" fill sizes="(max-width: 700px) 30vw, 420px" quality={92} />
                    <span className="rv-sheen" aria-hidden="true" />
                  </span>
                </span>
                <span className="rv-card-foot">
                  <span>
                    <b>{iss.year}</b>
                    <small>{iss.volume ?? "The Aké Review"}</small>
                  </span>
                  <span className="rv-price">
                    {iss.price} <Arrow />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
