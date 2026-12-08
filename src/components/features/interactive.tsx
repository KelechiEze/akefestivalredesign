"use client";

/*
  Interactive pieces of the wireframe. Forms are not connected to any service
  yet: they confirm on screen and send nothing (see the build spec's Forms table).
*/
import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { at, photos, books, goodToKnow, issueColors, LONDON_DATE, newsFilters, posts, reviewIssues, routes, sec } from "@/lib/site";
import { PostRow } from "@/components/features/post";
import { Accordion, Photo } from "@/components/ui/wire";

/* ---------- pill tabs (visual selection only, as in the wireframe) ---------- */
export function Tabs({ labels, style }: { labels: React.ReactNode[]; style?: React.CSSProperties }) {
  const [on, setOn] = useState(0);
  return (
    <div className="tabs" style={style}>
      {labels.map((l, i) => (
        <button key={i} type="button" aria-pressed={on === i} onClick={() => setOn(i)}>
          {l}
        </button>
      ))}
    </div>
  );
}

/* ---------- festival books shelf ---------- */
export function BookShelf() {
  const [f, setF] = useState<"all" | "lagos" | "london">("all");
  const shelf = useRef<HTMLDivElement>(null);
  const list = books.filter((b) => f === "all" || b.f === f);
  const scroll = (left: number) => shelf.current?.scrollBy({ left, behavior: "smooth" });
  return (
    <>
      <div className="sechead">
        <h2>Festival books</h2>
        <div className="tabs" role="group" aria-label="Filter books">
          {(["all", "lagos", "london"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
              {k === "all" ? "All" : k === "lagos" ? "Lagos" : "London"}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={shelf}
        className="shelf"
        tabIndex={0}
        aria-label="Festival books"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") shelf.current?.scrollBy({ left: 200 });
          if (e.key === "ArrowLeft") shelf.current?.scrollBy({ left: -200 });
        }}
      >
        {f === "london" ? (
          <div className="empty">London festival books appear here as guests confirm.</div>
        ) : (
          list.map((b) => (
            <div className="book" key={b.t}>
              <div className="cover" style={{ background: b.c }}>
                <small>Aké books</small>
                <b>{b.t}</b>
                <small>{b.a}</small>
              </div>
              <p>
                <em>{b.t}</em>
                <br />
                <span className="muted">{b.a}</span>
              </p>
            </div>
          ))
        )}
      </div>
      <div className="sechead" style={{ margin: "10px 0 0" }}>
        <p className="small muted" style={{ margin: 0 }}>
          Sample shelf to show the layout. The real list comes from the festival books, each linking to where it is on sale.
        </p>
        <div className="shelfnav">
          <button type="button" aria-label="Previous books" onClick={() => scroll(-400)}>
            ‹
          </button>
          <button type="button" aria-label="Next books" onClick={() => scroll(400)}>
            ›
          </button>
        </div>
      </div>
    </>
  );
}

/* ---------- news list with filters ---------- */
export function NewsFilterTabs({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="tabs">
      {newsFilters.map((c) => (
        <button key={c} type="button" aria-pressed={value === c} onClick={() => onChange(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}

/** News page hero (with filters) + story list: they share the filter state. */
export function NewsHeroAndList() {
  const [c, setC] = useState("All");
  const list = posts.filter((p) =>
    c === "All" ? true : c === "Video" ? p.v : c === "Ten Questions" ? p.q : p.c === c,
  );
  return (
    <>
      <div className="hero red">
        <div className="wrap">
          <div>
            <h1>News</h1>
            <p>News, video interviews with guests, and round-ups from Aké Lagos, Aké London and the Aké Review.</p>
            <NewsFilterTabs value={c} onChange={setC} />
          </div>
          <Photo wide label="Feature photo" src={photos.newsFeature} />
        </div>
      </div>
      <section className="band">
        <div className="wrap">
          <div>
            {list.map((p) => (
              <PostRow key={p.t} p={p} />
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 14 }}>
            Sample stories to show the layout. Each story gets an author, a date and a photo; video interviews get a YouTube
            player and a short summary.
          </p>
        </div>
      </section>
    </>
  );
}

/* ---------- generic form: confirms on screen ---------- */
export function SiteForm({ className, children }: { className?: string; children: React.ReactNode }) {
  const [msg, setMsg] = useState("");
  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const n = e.currentTarget.querySelector<HTMLInputElement>("input[type=text]")?.value.trim();
        setMsg(`Thanks${n ? `, ${n}` : ""}. This form isn't connected yet, so nothing was sent.`);
      }}
    >
      {children}
      {msg && (
        <div className="thanks" role="status">
          {msg}
        </div>
      )}
    </form>
  );
}

/* ---------- Aké Review back-copies order ---------- */
const SHIP = {
  ng: "Delivery in Nigeria",
  uk: "Delivery to the UK",
  lagos: "Collect at Aké Lagos",
  london: "Collect at Aké London",
} as const;

export function BackCopiesForm() {
  const [qty, setQty] = useState(() => reviewIssues.map(() => 0));
  const [del, setDel] = useState<keyof typeof SHIP>("ng");
  const [msg, setMsg] = useState("");
  const n = qty.reduce((a, b) => a + b, 0);
  const bump = (k: number, d: number) => setQty((q) => q.map((v, i) => (i === k ? Math.max(0, Math.min(10, v + d)) : v)));

  return (
    <form
      className="ordergrid"
      onSubmit={(e) => {
        e.preventDefault();
        setMsg(
          n
            ? "On the live site you would now go to Ouida Books to pay. This order form isn't connected yet, so nothing was sent."
            : "Choose at least one issue first.",
        );
      }}
    >
      <div className="card">
        <h3>1. Choose issues</h3>
        <div id="issues">
          {reviewIssues.map((iss, k) => (
            <div className="iss" key={iss.name}>
              <div className="cover" style={{ background: issueColors[k % issueColors.length], padding: 6 }}>
                <small style={{ fontSize: 10 }}>Aké Review</small>
              </div>
              <div>
                <b>{iss.name}</b>
                <span className="small muted">{iss.year}</span>
              </div>
              <div className="qty">
                <button type="button" aria-label={`One fewer ${iss.name}`} onClick={() => bump(k, -1)}>
                  −
                </button>
                <output>{qty[k]}</output>
                <button type="button" aria-label={`One more ${iss.name}`} onClick={() => bump(k, 1)}>
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ margin: "10px 0 0" }}>
          All 13 issues. Years and stock to be confirmed. Prices are set by Ouida Books.
        </p>
      </div>
      <div className="card">
        <h3>2. Your details</h3>
        <div className="row">
          <div>
            <label htmlFor="o-name">Full name</label>
            <input id="o-name" type="text" required />
          </div>
          <div>
            <label htmlFor="o-email">Email</label>
            <input id="o-email" type="email" required />
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <label htmlFor="o-phone">Phone (for the courier)</label>
          <input id="o-phone" type="text" />
        </div>
        <fieldset>
          <legend>Delivery</legend>
          <div className="radios">
            {(
              [
                ["ng", "Nigeria"],
                ["uk", "United Kingdom"],
                ["lagos", "Collect at Aké Lagos"],
                ["london", "Collect at Aké London"],
              ] as const
            ).map(([v, l]) => (
              <label key={v}>
                <input type="radio" name="o-del" value={v} checked={del === v} onChange={() => setDel(v)} /> {l}
              </label>
            ))}
          </div>
        </fieldset>
        {(del === "ng" || del === "uk") && (
          <div style={{ marginTop: 12 }}>
            <label htmlFor="o-addr">Delivery address</label>
            <textarea id="o-addr" style={{ minHeight: 80 }} />
          </div>
        )}
        <div className="sum">
          {n ? (
            <>
              {reviewIssues.map((iss, k) =>
                qty[k] ? (
                  <div key={iss.name}>
                    <span>{iss.name}</span>
                    <b>× {qty[k]}</b>
                  </div>
                ) : null,
              )}
              <div className="tot">
                <span>
                  {n} cop{n > 1 ? "ies" : "y"} · {SHIP[del]}
                </span>
              </div>
              <p className="small muted" style={{ margin: "6px 0 0" }}>
                Price and delivery cost shown on the Ouida Books page.
              </p>
            </>
          ) : (
            <p className="small muted" style={{ margin: 0 }}>
              Choose at least one issue.
            </p>
          )}
        </div>
        <div className="btns">
          <button className="btn red" type="submit">
            Continue to Ouida Books to pay
          </button>
        </div>
        <p className="small muted" style={{ margin: "8px 0 0" }}>
          Your choice of issues goes with you, so you do not have to pick them again.
        </p>
        {msg && (
          <div className="thanks" role="status">
            {msg}
          </div>
        )}
      </div>
    </form>
  );
}

/* ---------- days to go (computed in the browser, never stale) ---------- */
const noop = () => () => {};
export function Countdown() {
  const days = useSyncExternalStore(
    noop,
    () => {
      const t = new Date();
      t.setHours(0, 0, 0, 0);
      const [y, m, d] = LONDON_DATE.split("-").map(Number);
      return Math.max(0, Math.round((new Date(y, m - 1, d).getTime() - t.getTime()) / 864e5));
    },
    () => null,
  );
  return <b>{days ?? "—"}</b>;
}

/* ---------- London tickets: price cards + checkout share the selection ---------- */
export function TicketsBody() {
  const [picked, setPicked] = useState("");
  const pick = (name: string) => (
    <button className="btn blue" type="button" onClick={() => setPicked(name)}>
      {name === "Day pass" || name === "Evening only" ? "Select" : "Add"}
    </button>
  );
  return (
    <>
      <section className="band tint">
        <div className="wrap">
          <h1 style={{ color: "var(--navy)" }}>Tickets</h1>
          <p className="meta" style={{ margin: "0 0 26px" }}>
            Saturday 3 July 2027 · Gateway House, Woolwich
          </p>
          <div className="g4" style={{ alignItems: "stretch" }}>
            <div className="card price hl">
              <h3>Day pass</h3>
              <div className="p">£[price]</div>
              <ul>
                <li>All book chats and panels</li>
                <li>Word and Song evening</li>
                <li>Early bird: £[price]</li>
              </ul>
              {pick("Day pass")}
            </div>
            <div className="card price">
              <h3>Add-on: Eat the Book</h3>
              <div className="p">+ £[price]</div>
              <ul>
                <li>Lunch from three chefs, with readings</li>
                <li>Add to a day pass</li>
                <li>Limited places</li>
              </ul>
              <button className="btn blue ghost" type="button" onClick={() => setPicked("Eat the Book add-on")}>
                Add
              </button>
            </div>
            <div className="card price">
              <h3>Evening only</h3>
              <div className="p">£[price]</div>
              <ul>
                <li>Word and Song: poetry and live music</li>
                <li>Closes the day</li>
              </ul>
              <button className="btn blue ghost" type="button" onClick={() => setPicked("Evening only")}>
                Select
              </button>
            </div>
            <div className="card price">
              <h3>Groups and book clubs</h3>
              <div className="p" style={{ fontSize: 28 }}>
                Ask us
              </div>
              <ul>
                <li>Book clubs, schools</li>
                <li>Groups of 10 or more</li>
              </ul>
              <Link className="btn blue ghost" href={at(routes.about, sec.about.contact)}>
                Enquire
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap g2" style={{ alignItems: "start" }}>
          <div className="embed" id="checkout">
            <h3>Checkout</h3>
            <p>{picked ? `Selected: ${picked}. The checkout would open here.` : "Choose a ticket above."}</p>
            <p className="small muted">
              The ticketing service&apos;s checkout sits here, in pounds sterling: ticket type, Eat the Book add-on, quantity
              and payment. Provider not chosen yet (Eventbrite, Ticket Tailor and TicketSource to compare on fees).
            </p>
          </div>
          <div id="good-to-know">
            <h2>Good to know</h2>
            <Accordion items={goodToKnow} />
          </div>
        </div>
      </section>
    </>
  );
}
