"use client";

/*
  Aké London · Tickets.

  Hero        navy, compact: the day and the place, the prices.
  Banner      the orange Early Bird line, running as a ticker.
  Stubs       the Eat the Book Experience add-on, Word and Song, Early Bird
              and Full Day, cheapest first (wording exactly as Aké sent it), as ticket stubs
              torn along a perforation. Choosing one marks it and slides it
              into the basket; the add-on goes with Early Bird or Full Day only.
  Checkout    navy, horizontal shutter. The basket shows what you chose; the
              ticketing service's checkout will sit here. Good to know beside it.
*/
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { goodToKnow, londonPhotos, londonTickets, TICKETS_LINE, TICKETS_TITLE, type LondonTicket } from "@/lib/site";
import { Accordion, PageHero, Reveal, SectionHead, ease } from "@/components/shared/page-kit";

import { SwipeHint } from "@/components/shared/swipe-hint";
const gbp = (n: number) => `£${n}`;
const TICKETS = londonTickets.filter((t) => !t.addOn);
const ADD_ON = londonTickets.find((t) => t.addOn)!;
const EARLY = londonTickets[0];
/* the cards, cheapest first: Eat the Book £20, Word and Song £30, Early Bird £50, Full Day £65 */
const BY_PRICE = [...londonTickets].sort((a, b) => a.price - b.price);

export function TicketsPage() {
  const [ticket, setTicket] = useState<string | null>(null);
  const [addOn, setAddOn] = useState(false);
  const chosenTicket = TICKETS.find((t) => t.k === ticket) ?? null;
  // Eat the Book goes with an Early Bird or Full Day ticket only
  const addOnOk = !chosenTicket || !!chosenTicket.takesAddOn;
  const pickTicket = (k: string) => {
    const next = ticket === k ? null : k;
    setTicket(next);
    if (next && !TICKETS.find((t) => t.k === next)?.takesAddOn) setAddOn(false);
  };
  const chosen = [chosenTicket, addOn && addOnOk ? ADD_ON : null].filter(Boolean) as LondonTicket[];

  return (
    <div className="lg pg blue">
      <PageHero
        photo={londonPhotos.gatewayEntrance.src}
        photoPos="50% 50%"
        tone="blue"
        compact
        eyebrow={TICKETS_TITLE}
        title="Tickets"
        line={<span>{TICKETS_LINE}</span>}
        facts={[
          { dt: "Early Bird", dd: gbp(EARLY.price) },
          { dt: "Full Day", dd: gbp(londonTickets[1].price) },
          { dt: "Paid in", dd: "Pounds sterling" },
        ]}
      />

      <div className="tk-banner" role="note">
        <span className="sr-only">
          Early Bird Ticket {gbp(EARLY.price)} · {EARLY.note}
        </span>
        <div aria-hidden="true">
          {Array.from({ length: 4 }, (_, k) => (
            <span key={k}>
              Early Bird Ticket {gbp(EARLY.price)} <i>✦</i> {EARLY.note} <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section className="lg-sec tk-stubs" aria-labelledby="tk-t">
        <div className="lg-wrap">
          <SectionHead id="tk-t" tone="blue" eyebrow={TICKETS_LINE} title="Your ticket" side="Choose a ticket, then add the Eat the Book Experience to an Early Bird or Full Day ticket." />
          <div className="tk-grid m-swipe">
            {BY_PRICE.map((s, i) => {
              const isAdd = !!s.addOn;
              const on = isAdd ? addOn && addOnOk : ticket === s.k;
              const blocked = isAdd && !addOnOk;
              return (
                <Reveal key={s.k} delay={i * 0.08}>
                  <article className={`tk-stub${s.hl ? " hl" : ""}${on ? " on" : ""}`}>
                    <div className="tk-top">
                      {s.hl && <span className="tk-flag">An Aké goodie bag</span>}
                      <h3>{s.k}</h3>
                      <p className="tk-price">{isAdd ? `+ ${gbp(s.price)}` : gbp(s.price)}</p>
                      {s.note && <p className="tk-when">{s.note}</p>}
                    </div>
                    <span className="tk-perf" aria-hidden="true" />
                    <div className="tk-bottom">
                      {!isAdd && <p className="tk-inc">What&rsquo;s included?</p>}
                      <ul>
                        {s.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                      {isAdd ? (
                        <button type="button" className="tk-btn ghost fx" aria-pressed={on} disabled={blocked} title={blocked ? "Eat the Book Experience cannot be added to the Word and Song Ticket" : undefined} onClick={() => setAddOn((a) => !a)}>
                          {on ? "Added" : "Add"} <Tick on={on} />
                        </button>
                      ) : (
                        <button type="button" className="tk-btn fx" aria-pressed={on} onClick={() => pickTicket(s.k)}>
                          {on ? "Selected" : "Select"} <Tick on={on} />
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <SwipeHint />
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

function Checkout({ chosen }: { chosen: LondonTicket[] }) {
  const total = chosen.reduce((n, t) => n + t.price, 0);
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
                      key={c.k}
                      layout
                      className="tk-line"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.5, ease }}
                    >
                      <span>{c.k}</span>
                      <b>{gbp(c.price)}</b>
                    </motion.p>
                  ))
                ) : (
                  <motion.p key="none" className="tk-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Choose a ticket above.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            {chosen.length > 0 && (
              <p className="tk-line tk-total">
                <span>Total</span>
                <b>{gbp(total)}</b>
              </p>
            )}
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
