"use client";

/*
  Gallery (/media/gallery): the photo cloud fills the first screen, then every
  festival year as a photo tile: a real frame from that year's sessions with
  the year written large over it. Years with no photos online get a branded
  tile (the Aké rings) rather than someone else's picture. Each tile opens
  the year's page.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { archive, routes, sec, youtubeChannel, type ArchiveYear } from "@/lib/site";
import { Arrow, Reveal, SectionHead } from "@/components/shared/page-kit";
import { PhotoCloud } from "./photo-cloud";

/** the year's picture: its first event photo, or a frame from its first recording */
function cover(y: ArchiveYear): string | null {
  const g = Object.values(y.gallery)[0];
  if (g) return g[0];
  const r = y.recordings[0];
  return r ? `https://i.ytimg.com/vi/${r.id}/hqdefault.jpg` : null;
}

export function GalleryPage() {
  return (
    <div className="lg pg gp">
      <section className="gp-cloud" aria-label="Aké in pictures">
        <PhotoCloud title={["Aké in", "pictures"]} sub="Fourteen years of books, stages and the people in between. Click any photo." />
        <a className="gp-down" href="#years" aria-label="Browse by year">
          <span>Browse by year</span>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>

      <section className="lg-sec gp-years" id="years" aria-labelledby="gp-years-t">
        <div className="lg-wrap">
          <SectionHead id="gp-years-t" eyebrow="Since 2013" title="Every year" side="Open a year to see how each event looked, and watch its recordings." />
          <ul className="gp-grid">
            {archive.map((y, i) => {
              const img = cover(y);
              const n = Object.keys(y.gallery).length;
              return (
                <Reveal as="li" key={y.year} delay={(i % 4) * 0.06}>
                  <Link className={`gp-tile${img ? "" : " plain"}`} href={`${routes.media}/gallery/${y.year}`}>
                    {img ? (
                      <Image src={img} alt="" fill sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 300px" />
                    ) : (
                      <span className="gp-rings" aria-hidden="true">
                        <svg viewBox="0 0 220 200">
                          <ellipse cx="110" cy="158" rx="84" ry="26" fill="none" strokeWidth="11" stroke="#60100f" />
                          <ellipse cx="100" cy="104" rx="56" ry="20" fill="none" strokeWidth="9" stroke="#ad1f1f" transform="rotate(-14 100 104)" />
                          <ellipse cx="90" cy="58" rx="34" ry="14" fill="none" strokeWidth="7" stroke="#f38a32" transform="rotate(12 90 58)" />
                        </svg>
                      </span>
                    )}
                    <span className="gp-shade" aria-hidden="true" />
                    <span className="gp-text">
                      {y.theme && <em>{y.theme}</em>}
                      <b>{y.year}</b>
                      <small>
                        {y.recordings.length ? `${y.recordings.length} recordings` : "Archive"}
                        {n ? ` · ${n} event${n === 1 ? "" : "s"} in pictures` : ""}
                      </small>
                    </span>
                    <span className="gp-go" aria-hidden="true">
                      <Arrow />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
          <p className="gp-more">
            More recordings are on <Link href={`${routes.media}#${sec.media.onDemand}`}>Watch on demand</Link> and the{" "}
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer">
              Aké YouTube channel
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
