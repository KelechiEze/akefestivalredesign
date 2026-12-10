"use client";

/*
  Aké London · Tickets.

  Hero        navy, compact: the day and the place, doors and close.
  Banner      the orange early-bird line, running as a ticker.
  Stubs       the four options as ticket stubs, torn along a perforation.
              Each lifts on hover; choosing one (or the Eat the Book add-on)
              marks it and slides it into the checkout. Groups enquire.
  Checkout    navy, horizontal shutter. The basket shows what you chose; the
              ticketing service's checkout will sit here. Good to know beside it.
*/
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { at, goodToKnow, routes, sec } from "@/lib/site";
import { Accordion, Arrow, PageHero, Reveal, SectionHead, ease } from "@/components/shared/page-kit";

type Pick = "Day pass" | "Evening only";
const STUBS = [
  { k: "Day pass" as const, price: "£[price]", items: ["All book chats and panels", "Word and Song evening", "Early bird: £[price]"], hl: true },
  { k: "Add-on: Eat the Book" as const, price: "+ £[price]", items: ["Lunch from three chefs, with readings", "Add to a day pass", "Limited places"] },
  { k: "Evening only" as const, price: "£[price]", items: ["Word and Song: poetry and live music", "Closes the day"] },
  { k: "Groups and book clubs" as const, price: "Ask us", items: ["Book clubs, schools", "Groups of 10 or more"] },
];

export function TicketsPage() {
  const [ticket, setTicket] = useState<Pick | null>(null);
  const [addOn, setAddOn] = useState(false);
  const pickTicket = (k: Pick) => setTicket((t) => (t === k ? null : k));
  const chosen = [ticket, addOn ? "Eat the Book add-on" : null].filter(Boolean) as string[];

  return (
    <div className="lg pg blue">
      <PageHero
        photo="/images/gallery/IMG_9164.jpg"
        photoPos="50% 40%"
        tone="blue"
        compact
        eyebrow="Aké London · 3 July 2027"
        title="Tickets"
        line={
          <>
            <span>Saturday 3 July 2027 ·</span> <em>Gateway House, Woolwich</em>
          </>
        }
        facts={[
          { dt: "Doors", dd: "09:00" },
          { dt: "Last event", dd: "21:00" },
          { dt: "Paid in", dd: "Pounds sterling" },
        ]}
      />

      <div className="tk-banner" role="note">
        <span className="sr-only">Early bird price until a date to be set · Line-up announced soon</span>
        <div aria-hidden="true">
          {Array.from({ length: 4 }, (_, k) => (
            <span key={k}>
              Early bird price until a date to be set <i>✦</i> Line-up announced soon <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section className="lg-sec tk-stubs" aria-labelledby="tk-t">
        <div className="lg-wrap">
          <SectionHead id="tk-t" tone="blue" eyebrow="Choose your day" title="Your ticket" side="A day pass covers the whole day; add Eat the Book for lunch, or come for the evening only." />
          <div className="tk-grid">
            {STUBS.map((s, i) => {
              const isTicket = s.k === "Day pass" || s.k === "Evening only";
              const isAdd = s.k === "Add-on: Eat the Book";
              const on = (isTicket && ticket === s.k) || (isAdd && addOn);
              return (
                <Reveal key={s.k} delay={i * 0.08}>
                  <article className={`tk-stub${s.hl ? " hl" : ""}${on ? " on" : ""}`}>
                    <div className="tk-top">
                      {s.hl && <span className="tk-flag">The whole day</span>}
                      <h3>{s.k}</h3>
                      <p className="tk-price">{s.price}</p>
                    </div>
                    <span className="tk-perf" aria-hidden="true" />
                    <div className="tk-bottom">
                      <ul>
                        {s.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                      {isTicket && (
                        <button type="button" className="tk-btn fx" aria-pressed={on} onClick={() => pickTicket(s.k as Pick)}>
                          {on ? "Selected" : "Select"} <Tick on={on} />
                        </button>
                      )}
                      {isAdd && (
                        <button type="button" className="tk-btn ghost fx" aria-pressed={on} onClick={() => setAddOn((a) => !a)}>
                          {on ? "Added" : "Add"} <Tick on={on} />
                        </button>
                      )}
                      {!isTicket && !isAdd && (
                        <Link className="tk-btn ghost fx" href={at(routes.about, sec.about.contact)}>
                          Enquire <Arrow />
                        </Link>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Checkout chosen={chosen} />
    </div>
  );
}

function Tick({ on }: { on: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      {on ? (
        <path d="M2.5 7.5 5.5 10.5 11.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}

function Checkout({ chosen }: { chosen: string[] }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light tk-check" id="checkout" aria-labelledby="tk-c-t">
      <div className="lg-wrap tk-check-grid">
        <div>
          <SectionHead id="tk-c-t" tone="blue" eyebrow="In pounds sterling" title="Checkout" />
          <Reveal className="tk-basket">
            <p className="tk-basket-k">Your basket</p>
            <div className="tk-basket-list" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                {chosen.length ? (
                  chosen.map((c) => (
                    <motion.p
                      key={c}
                      layout
                      className="tk-line"
                      initial={{ opacity: 0, x: -30, filter: "blur(6px)" }}
                      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, x: 30, filter: "blur(6px)" }}
                      transition={{ duration: 0.5, ease }}
                    >
                      <span>{c}</span>
                      <b>£[price]</b>
                    </motion.p>
                  ))
                ) : (
                  <motion.p key="none" className="tk-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Choose a ticket above.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            {chosen.length > 0 && <p className="tk-would">Selected: {chosen.join(" + ")}. The checkout would open here.</p>}
            <p className="tk-note">
              The ticketing service&apos;s checkout sits here, in pounds sterling: ticket type, Eat the Book add-on, quantity and payment. Provider not
              chosen yet (Eventbrite, Ticket Tailor and TicketSource to compare on fees).
            </p>
          </Reveal>
        </div>
        <div id="good-to-know">
          <SectionHead id="tk-g-t" tone="blue" eyebrow="Before you book" title="Good to know" />
          <Accordion items={goodToKnow.map(([q, a]) => ({ q, a }))} />
        </div>
      </div>
    </section>
  );
}
