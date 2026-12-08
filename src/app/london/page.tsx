import type { Metadata } from "next";
import { at, calendarHref, londonDay, londonFaq, photos, routes, sec } from "@/lib/site";
import { Countdown, SiteForm } from "@/components/features/interactive";
import { Accordion, Btn, IconCard, LineStrip, Logos, Photo, TicketRings } from "@/components/ui/wire";

export const metadata: Metadata = { title: "Aké London · Saturday 3 July 2027" };

/* Aké London — About the day. */
export default function LondonPage() {
  return (
    <>
      <div className="hero blue">
        <div className="wrap">
          <div>
            <h1>Save the date: Aké Festival comes to London</h1>
            <div className="meta">
              Saturday 3 July 2027 · 09:00 to 21:00<span>Gateway House, Woolwich · Elizabeth line</span>
            </div>
            <div className="btns">
              <Btn href={routes.londonTickets} variant="blue">
                Early bird tickets
              </Btn>
              <Btn href={at(routes.london, sec.london.waitlist)} variant="blue" ghost>
                Join the waitlist
              </Btn>
              <Btn href={calendarHref} variant="blue" ghost>
                Add to calendar
              </Btn>
            </div>
          </div>
          <div className="ticket" aria-label="Saturday 3 July 2027">
            <TicketRings />
            <div style={{ position: "relative" }}>Aké Festival London</div>
            <div className="d" style={{ position: "relative" }}>
              3
            </div>
            <div className="m" style={{ position: "relative" }}>
              July 2027
            </div>
            <div className="rule" />
            <div className="count" style={{ position: "relative" }}>
              <Countdown />
              <span>days to go</span>
            </div>
            <div style={{ position: "relative", opacity: 0.9, fontSize: 15 }}>Early bird price until a date to be set</div>
          </div>
        </div>
      </div>

      <section className="band">
        <div className="wrap g2">
          <div>
            <h2>One day of African books in London</h2>
            <p>
              For fourteen years, the Aké Arts &amp; Book Festival has brought writers, readers and artists together in
              Nigeria. On 3 July 2027 it spends a day in London, with writers from Africa and the diaspora, food from the books,
              a bookshop full of titles you rarely find here, and music and poetry to close the night.
            </p>
            <p>Organised by Book Buzz Foundation.</p>
          </div>
          <Photo wide london label="Aké Festival, Lagos" src={photos.lagosForLondon} />
        </div>
      </section>

      <section className="band tint" id={sec.london.day}>
        <div className="wrap">
          <h2>What&apos;s On: what the day includes</h2>
          <div className="g4">
            {londonDay.map(([icon, title, body]) => (
              <IconCard key={title} icon={icon} title={title}>
                {body}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      <section className="band dark" id={sec.london.waitlist}>
        <div className="wrap g2">
          <div>
            <h2>Line-up announced soon</h2>
            <p>Be first to hear who is coming, and get a reminder before early bird prices end.</p>
          </div>
          <SiteForm>
            <div className="row">
              <div>
                <label htmlFor="l-first">First name</label>
                <input id="l-first" type="text" required />
              </div>
              <div>
                <label htmlFor="l-email">Email</label>
                <input id="l-email" type="email" required />
              </div>
            </div>
            <fieldset>
              <legend>I&apos;m interested in</legend>
              <div className="radios">
                <label>
                  <input type="radio" name="l-city" defaultChecked /> London
                </label>
                <label>
                  <input type="radio" name="l-city" /> Lagos
                </label>
                <label>
                  <input type="radio" name="l-city" /> Both
                </label>
              </div>
            </fieldset>
            <div className="btns">
              <button className="btn" type="submit">
                Sign up
              </button>
            </div>
          </SiteForm>
        </div>
      </section>

      <section className="band" id="getting-there">
        <div className="wrap g2">
          <div>
            <h2>Getting there</h2>
            <p>
              Gateway House is in Woolwich, south-east London. Woolwich station is on the Elizabeth line, so central London is a
              direct ride away.
            </p>
            <Btn href={routes.londonVenue} variant="blue" ghost>
              Venue &amp; Travel
            </Btn>
          </div>
          <div className="card">
            <LineStrip />
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap g2" style={{ alignItems: "stretch" }}>
          <div className="card">
            <h3>Stands and vendors</h3>
            <p>Twelve paid stands for food, skincare, crafts and more.</p>
            <div className="btns">
              <Btn href={routes.londonPartners} variant="blue" ghost>
                Apply for a stand
              </Btn>
            </div>
          </div>
          <div className="card">
            <h3>Partner with us</h3>
            <p>Partner, Sponsor, Supporter and Friends of packages.</p>
            <div className="btns">
              <Btn href={routes.londonPartners} variant="blue" ghost>
                Partnership enquiries
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>London partners</h2>
          <Logos names={["Sterling Bank", "Gateway House", "Ginjaa Bookshop"]} />
        </div>
      </section>

      <section className="band tint" id="faq">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <h2>Questions</h2>
          <Accordion items={londonFaq} />
        </div>
      </section>
    </>
  );
}
