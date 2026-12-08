import type { Metadata } from "next";
import { at, NEWSLETTER, photos, programmeTimes, routes, sec, whatsOn } from "@/lib/site";
import { Tabs } from "@/components/features/interactive";
import { Btn, IconCard, Photo } from "@/components/ui/wire";

export const metadata: Metadata = { title: "Aké Lagos" };

const S = sec.lagos;

/* Aké Lagos — the whole festival on one page; the Festivals menu jumps to its sections. */
export default function LagosPage() {
  return (
    <>
      <div className="hero red">
        <div className="wrap">
          <div>
            <h1>Aké Arts &amp; Book Festival, Lagos</h1>
            <div className="meta">
              14th edition · <em>Native Intelligence</em>
              <span>19 to 21 November 2026 · Lagos</span>
            </div>
            <p style={{ marginTop: 16 }}>Thank you for coming. Dates for 2027 will be announced here first.</p>
            <div className="btns">
              <Btn href={NEWSLETTER}>Get the 2027 dates</Btn>
              <Btn href={routes.media} ghost>
                Watch 2026 sessions
              </Btn>
            </div>
          </div>
          <Photo label="Aké Lagos crowd, 2026" src={photos.lagosCrowd} />
        </div>
      </div>

      <section className="band" id={S.theme}>
        <div className="wrap g2">
          <Photo wide label="Theme artwork, 2026" src={photos.themeArt} fit="contain" />
          <div>
            <h2>The theme</h2>
            <p>
              <em>Native Intelligence</em> argued for the lasting value of deep reading. Writers, artists and thinkers asked
              what we lose when machines do our thinking, and what African knowledge, memory and storytelling can still teach.
            </p>
            <p className="small muted">Replace with the full theme statement from the 2026 page.</p>
          </div>
        </div>
      </section>

      <section className="band tint" id={S.programme}>
        <div className="wrap">
          <div className="sechead">
            <h2>Programme</h2>
            <span className="btns" style={{ margin: 0 }}>
              <Btn ghost>Download PDF</Btn>
            </span>
          </div>
          <p>
            Each session becomes its own web page with time, room, speakers, the featured book and a share link. The PDF stays
            as a download only.
          </p>
          <Tabs labels={["Thu 19 Nov", "Fri 20 Nov", "Sat 21 Nov"]} style={{ margin: "6px 0 10px" }} />
          <div>
            {programmeTimes.map((t) => (
              <div className="skel" key={t}>
                <b className="small">{t}</b>
                <div>
                  <i />
                  <i className="s" style={{ marginTop: 8 }} />
                </div>
                <Btn ghost style={{ minHeight: 40, padding: "6px 14px" }}>
                  Session
                </Btn>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>
            Grey rows stand for sessions copied in from the 2026 programme.
          </p>
        </div>
      </section>

      <section className="band" id={S.guests}>
        <div className="wrap">
          <div className="sechead">
            <h2>Guests</h2>
            <Btn ghost>All 2026 guests</Btn>
          </div>
          <p>A photo grid instead of a text list. Each guest opens a page with a short bio, their book and their session.</p>
          <div className="avatars">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="band tint" id={S.whatsOn}>
        <div className="wrap">
          <h2>What&apos;s On</h2>
          <p>Eight ways into the festival. Each opens the matching sessions in the programme.</p>
          <div className="g4">
            {whatsOn.map(([icon, title, body]) => (
              <IconCard key={title} icon={icon} title={title}>
                {body}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id={S.register}>
        <div className="wrap g2">
          <div>
            <h2>Register</h2>
            <p>
              Registration for 2026 is closed. Tickets for 2027 open when the dates are announced, still paid in naira through
              Paystack.
            </p>
            <Btn href={NEWSLETTER}>Tell me when 2027 opens</Btn>
          </div>
          <div className="card" id={S.venue}>
            <h3>Festival venue and where to stay</h3>
            <p>
              Venue, map and nearby hotels for 2027 go here with the dates. One page per year, so old venue details never
              linger.
            </p>
          </div>
        </div>
      </section>

      <section className="band tint" id={S.getInvolved}>
        <div className="wrap">
          <h2>Get involved</h2>
          <div className="g3">
            <div className="card">
              <h3>Volunteer</h3>
              <p>Help run three days of sessions, signings and shows.</p>
              <div className="btns">
                <Btn ghost>Apply to volunteer</Btn>
              </div>
            </div>
            <div className="card">
              <h3>Vendors</h3>
              <p>Food, books, crafts and fashion stands at the festival.</p>
              <div className="btns">
                <Btn ghost>Apply for a stand</Btn>
              </div>
            </div>
            <div className="card">
              <h3>Press pass</h3>
              <p>Accreditation for journalists and content creators.</p>
              <div className="btns">
                <Btn href={at(routes.media, sec.media.press)} ghost>
                  Apply for a pass
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id={S.past}>
        <div className="wrap">
          <h2>Past festivals</h2>
          <div className="past">
            <div className="card">
              <b>2026</b>
              <p>
                <em>Native Intelligence</em>
              </p>
            </div>
            <div className="card">
              <b>2025</b>
              <p>
                <em>Reclaiming Truth</em>
              </p>
            </div>
            <div className="card">
              <b>2013–2024</b>
              <p>Archive of themes, guests and recordings.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
