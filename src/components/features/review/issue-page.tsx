/*
  One Aké Review issue (/review/<year>): kept plain on purpose. The cover on
  the left; beside it the issue's details as printed on the cover, the price,
  and Add to cart (issues are sold on the site, through the shop's cart).
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { routes, type ShelfIssue } from "@/lib/site";
import { Arrow } from "@/components/shared/motion-kit";
import { IssueBuy } from "./issue-buy";

function about(iss: ShelfIssue) {
  const what = iss.volume ? `${iss.volume} of The Aké Review, the official journal of the Aké Arts and Book Festival, published in ${iss.year}.` : `The Aké Review, the official journal of the Aké Arts and Book Festival, published in ${iss.year}.`;
  if (iss.who) return `${what} The cover story is an interview with ${iss.who.replace(/^Interview with /, "")}.`;
  if (iss.quote) return `${what} This issue is ${iss.quote.charAt(0).toLowerCase()}${iss.quote.slice(1)}.`;
  return `${what} It carries the festival guide alongside new writing and art.`;
}

export function IssuePage({ iss }: { iss: ShelfIssue }) {
  return (
    <div className="lg pg">
      <section className="lg-sec rv-one" aria-labelledby="rv-one-t">
        <div className="lg-wrap">
          <Link className="rv-one-back" href={`${routes.review}#past-issues`}>
            <Arrow back /> Past issues
          </Link>

          <div className="rv-one-grid">
            <div className="rv-one-cover">
              <Image src={iss.cover} alt={`The Aké Review ${iss.year} cover`} fill priority sizes="(max-width: 800px) 80vw, 420px" quality={92} draggable={false} />
            </div>

            <div className="rv-one-text">
              <p className="rv-one-vol">{iss.volume ? `${iss.volume} · ${iss.year}` : iss.year}</p>
              <h1 id="rv-one-t">The Aké Review {iss.year}</h1>

              <p className="rv-one-about">{about(iss)}</p>

              {iss.who && iss.quote && (
                <blockquote className="rv-one-q">
                  <p>“{iss.quote}”</p>
                  <footer>{iss.who}</footer>
                </blockquote>
              )}

              {iss.lines && (
                <div className="rv-one-block">
                  <h2>Inside</h2>
                  <p>{iss.lines.join(" · ")}</p>
                </div>
              )}

              {iss.also && (
                <div className="rv-one-block">
                  <h2>Also in this issue</h2>
                  <ul>
                    {iss.also.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}

              <IssueBuy year={iss.year} price={iss.price} />
              <p className="rv-one-fine">Delivered in Nigeria, or collect your copy at Aké Lagos or Aké London.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
