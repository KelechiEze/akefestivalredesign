import type { Metadata } from "next";
import { mapsHref } from "@/lib/site";
import { Btn, LineStrip, Photo } from "@/components/ui/wire";

export const metadata: Metadata = { title: "Venue & Travel · Aké London" };

/* Aké London — Venue & Travel. */
export default function LondonVenuePage() {
  return (
    <>
      <div className="hero blue">
        <div className="wrap">
          <div>
            <h1>Venue &amp; Travel</h1>
            <div className="meta">
              Gateway House, Woolwich<span>South-east London · Elizabeth line</span>
            </div>
            <p style={{ marginTop: 14 }}>A modern conference venue with its own kitchen, a short walk from Woolwich station.</p>
            <div className="btns">
              <Btn href={mapsHref} variant="blue">
                Open in Google Maps
              </Btn>
            </div>
          </div>
          <Photo london label="Gateway House" />
        </div>
      </div>

      <section className="band">
        <div className="wrap">
          <h2>By Elizabeth line</h2>
          <LineStrip />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap g3">
          <div className="card">
            <h3>Accessibility</h3>
            <p>
              Step-free routes, seating, quiet space and companion tickets. Details to be confirmed with the venue before
              launch.
            </p>
          </div>
          <div className="card">
            <h3>Where to stay</h3>
            <p>Hotels near Woolwich and along the Elizabeth line for guests coming from further away.</p>
          </div>
          <div className="card">
            <h3>On the day</h3>
            <p>Doors at 09:00, last event ends by 21:00. Cloakroom and food on site.</p>
          </div>
        </div>
      </section>
    </>
  );
}
