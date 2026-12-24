/*
  Development only: the About page's journey timeline on its own, at the
  top of the page, so it can be checked quickly. "Not found" in production.
*/
import { notFound } from "next/navigation";
import { Journey } from "@/components/features/about/journey";

export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="lg pg">
      <section className="lg-sec ab-story" style={{ paddingTop: 120 }}>
        <div className="lg-wrap">
          <Journey />
        </div>
      </section>
    </div>
  );
}
