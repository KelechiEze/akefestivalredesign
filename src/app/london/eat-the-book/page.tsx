import type { Metadata } from "next";
import { routes } from "@/lib/site";
import { Btn, IconCard, Photo } from "@/components/ui/wire";

export const metadata: Metadata = { title: "Eat the Book · Aké London" };

/* Aké London — Eat the Book, the food-from-novels lunch. */
export default function EatTheBookPage() {
  return (
    <>
      <div className="hero blue">
        <div className="wrap">
          <div>
            <h1>Eat the Book</h1>
            <p>
              Chefs from Southern, East and West Africa cook dishes described in African novels. Lunch is served with readings
              from the books the food comes from.
            </p>
            <div className="meta">
              Saturday 3 July 2027 · at lunchtime<span>Limited places · add it to a day ticket</span>
            </div>
            <div className="btns">
              <Btn href={routes.londonTickets} variant="blue">
                Add Eat the Book
              </Btn>
            </div>
          </div>
          <Photo london label="A plate from a novel, read aloud" />
        </div>
      </div>

      <section className="band">
        <div className="wrap g3">
          <IconCard icon="book" title="From the page">
            Each dish starts as a passage in a novel. You hear the passage, then you taste it.
          </IconCard>
          <IconCard icon="plate" title="Three regions">
            Chefs from Southern, East and West Africa, each cooking from a different book.
          </IconCard>
          <IconCard icon="cal" title="Book early">
            Seats are limited. Chefs and books are announced with the line-up.
          </IconCard>
        </div>
      </section>
    </>
  );
}
