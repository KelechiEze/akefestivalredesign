import type { Metadata } from "next";
import { photos, routes, sec, videos } from "@/lib/site";
import { Tabs } from "@/components/features/interactive";
import { Btn, Photo, Video } from "@/components/ui/wire";

export const metadata: Metadata = { title: "Media" };

const S = sec.media;

/* Media — Watch Live, Watch on demand, Gallery, Press. */
export default function MediaPage() {
  return (
    <>
      <section className="band dark" id={S.live}>
        <div className="wrap g2">
          <div>
            <h1>Watch Live</h1>
            <p>Nothing is streaming right now. The next live sessions will be from Aké London on Saturday 3 July 2027.</p>
            <div className="btns">
              <Btn href={routes.london} variant="plain">
                See Aké London
              </Btn>
            </div>
          </div>
          <Video caption="Live player appears here during the festival" />
        </div>
      </section>

      <section className="band" id={S.onDemand}>
        <div className="wrap">
          <div className="sechead">
            <h2>Watch on demand</h2>
            <Tabs
              labels={[
                <>
                  2026 <em>Native Intelligence</em>
                </>,
                <>
                  2025 <em>Reclaiming Truth</em>
                </>,
                "Earlier",
              ]}
            />
          </div>
          <div className="g3">
            <Video caption="Opening ceremony" />
            <Video caption="Bookchat" {...videos.bookchat} />
            <Video caption="Panel discussion" {...videos.panel} />
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>
            Pulled from the YouTube channel, sorted by year and theme.
          </p>
        </div>
      </section>

      <section className="band tint" id={S.gallery}>
        <div className="wrap">
          <div className="sechead">
            <h2>Gallery</h2>
            <Tabs labels={["Lagos", "London"]} />
          </div>
          <div className="g4">
            {photos.mediaGallery.map((src) => (
              <Photo key={src} sizes="(min-width: 900px) 25vw, (min-width: 460px) 50vw, 100vw" label="Lagos 2026" src={src} />
            ))}
          </div>
        </div>
      </section>

      <section className="band" id={S.press}>
        <div className="wrap g2">
          <div>
            <h2>Press</h2>
            <p>Press releases, logos and photos to download, and a press pass form for Lagos and London.</p>
            <div className="btns">
              <Btn>Press releases</Btn>
              <Btn ghost>Apply for a press pass</Btn>
            </div>
          </div>
          <Photo wide label="Press photo" src={photos.press} />
        </div>
      </section>
    </>
  );
}
