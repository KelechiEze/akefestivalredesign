/*
  Media › Gallery › one year (/media/gallery/<year>): each event type that
  year (Bookchats, Panel discussions, Music, Bookstore, School visits …) with
  two photos of how it looked, "All photos" for every photo of that type, and
  its events: each opens its own photos on the page (event-gallery.tsx;
  placeholders until Aké sends them). Older and newer
  years are a click away at the foot.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { allPhotosId, archive, archiveKinds, eventPhotos, routes, sec, type ArchiveYear, type Recording } from "@/lib/site";
import { Arrow, Reveal } from "@/components/shared/motion-kit";
import { EventGallery } from "./event-gallery";

export function MediaYear({ y }: { y: ArchiveYear }) {
  const i = archive.findIndex((a) => a.year === y.year);
  const newer = archive[i - 1];
  const older = archive[i + 1];
  const types = archiveKinds.filter((k) => y.gallery[k.key]);

  return (
    <div className="lg pg">
      <section className="lg-sec lgs-head my-head" aria-labelledby="my-t">
        <div className="lg-wrap">
          <nav className="lgs-trail" aria-label="You are here">
            <Link href={routes.media}>Media</Link>
            <i aria-hidden="true">/</i>
            <Link href={routes.mediaGallery}>Gallery</Link>
            <i aria-hidden="true">/</i>
            <b aria-current="page">{y.year}</b>
          </nav>
          <div className="my-title">
            <h1 id="my-t">{y.year}</h1>
            <p>
              Aké Arts &amp; Book Festival {y.year}
              {y.theme && (
                <>
                  {" · "}
                  <em>{y.theme}</em>
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {types.length === 0 ? (
        <section className="lg-sec my-none">
          <div className="lg-wrap">
            <p>Photos from Aké {y.year} aren&apos;t online yet.</p>
            {y.recordings.length > 0 && (
              <Link className="lgs-other" href={`${routes.media}#${sec.media.onDemand}`}>
                Watch the {y.year} recordings <Arrow />
              </Link>
            )}
          </div>
        </section>
      ) : (
        types.map((t, n) => {
          const pics = y.gallery[t.key]!.slice(0, 2);
          const all = allPhotosId(y.year, t.key);
          const recs: Recording[] = [
            ...(eventPhotos[all] ? [{ id: all, kind: t.key, title: "All photos" }] : []),
            ...y.recordings.filter((r) => r.kind === t.key),
          ];
          return (
            <section key={t.key} className="lg-sec my-type" aria-labelledby={`my-${t.key}`}>
              <div className="lg-wrap my-type-grid">
                <div className="my-type-text">
                  <span className="my-type-n">{String(n + 1).padStart(2, "0")}</span>
                  <h2 id={`my-${t.key}`}>{t.label}</h2>
                  <EventGallery events={recs} label={t.label} year={y.year} />
                </div>
                <div className={pics.length === 1 ? "my-pics one" : "my-pics"}>
                  {pics.map((src, k) => (
                    <Reveal key={src} delay={k * 0.08} className="my-pic">
                      <Image src={src} alt={`${t.label} at Aké ${y.year}`} fill sizes="(max-width: 900px) 90vw, 33vw" />
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })
      )}

      <nav className="lg-sec my-step" aria-label="Other years">
        <div className="lg-wrap">
          {newer ? (
            <Link href={`/media/gallery/${newer.year}`} className="my-step-a">
              <Arrow back /> <span>Newer</span> <b>{newer.year}</b>
            </Link>
          ) : (
            <span />
          )}
          {older && (
            <Link href={`/media/gallery/${older.year}`} className="my-step-a next">
              <span>Older</span> <b>{older.year}</b> <Arrow />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
