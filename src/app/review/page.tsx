import type { Metadata } from "next";
import { at, routes, sec } from "@/lib/site";
import { BackCopiesForm } from "@/components/features/interactive";
import { Btn, Photo } from "@/components/ui/wire";

export const metadata: Metadata = { title: "The Aké Review" };

/* Aké Review — the journal: past issues and the back-copies order (paid at Ouida Books). */
export default function ReviewPage() {
  return (
    <>
      <div className="hero red">
        <div className="wrap">
          <div>
            <h1>The Aké Review</h1>
            <p>The festival&apos;s journal of new writing and art. Read past issues and see who has written for it.</p>
            <div className="btns">
              <Btn>Read the latest issue</Btn>
              <Btn href={at(routes.review, sec.review.backCopies)} ghost>
                Buy back copies
              </Btn>
            </div>
          </div>
          <div className="g3" style={{ gridTemplateColumns: "repeat(3,minmax(0,1fr))" }}>
            <div className="cover" style={{ background: "#AD1F1F" }}>
              <small>The Aké Review</small>
              <b>Issue cover</b>
            </div>
            <div className="cover" style={{ background: "#60100F" }}>
              <small>The Aké Review</small>
              <b>Issue cover</b>
            </div>
            <div className="cover" style={{ background: "#F38A32", color: "#2b1300" }}>
              <small>The Aké Review</small>
              <b>Issue cover</b>
            </div>
          </div>
        </div>
      </div>

      <section className="band" id="past-issues">
        <div className="wrap">
          <h2>Past issues</h2>
          <p className="muted">
            One card per issue: cover, year, contributors and a read or download link. Covers come from the current Aké Review
            pages.
          </p>
          <div className="g4">
            <Photo label="Cover" />
            <Photo label="Cover" />
            <Photo label="Cover" />
            <Photo label="Cover" />
          </div>
        </div>
      </section>

      <section className="band tint" id={sec.review.backCopies}>
        <div className="wrap">
          <h2>Buy back copies</h2>
          <p>
            Choose the issues you want and we send you to Ouida Books in Lagos to pay. Ouida handles payment and delivery.
          </p>
          <BackCopiesForm />
        </div>
      </section>
    </>
  );
}
