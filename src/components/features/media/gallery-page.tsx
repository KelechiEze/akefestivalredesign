"use client";

/*
  Gallery (/media/gallery): the photo cloud fills the first screen, then every
  festival year as a photo tile: a real frame from that year's sessions with
  the year written large over it. Years with no photos online get a branded
  tile (the Aké rings) rather than someone else's picture. Each tile opens
  the year's page.

  On Aké London pages it is "Aké London in pictures": the photos of the
  London festival only, by category (londonGallery), and an empty, ready
  gallery until there are photos.
*/
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "@/components/shared/site-link";
import { archive, isLondon, londonGallery, routes, sec, youtubeChannel, type ArchiveYear } from "@/lib/site";
import { Arrow, Reveal, SectionHead } from "@/components/shared/page-kit";
import { PhotoCloud } from "./photo-cloud";

import { SwipeHint } from "@/components/shared/swipe-hint";
/** the year's picture: its first event photo, or a frame from its first recording */
function cover(y: ArchiveYear): string | null {
  if (y.cover) return y.cover;
  const g = Object.values(y.gallery)[0];
  if (g) return g[0];
  const r = y.recordings[0];
  return r ? `https://i.ytimg.com/vi/${r.id}/hqdefault.jpg` : null;
}

export function GalleryPage() {
  const ldn = isLondon(usePathname());
  if (ldn) return <LondonGallery />;
  return (
    <div className="lg pg gp">
      <section className="gp-cloud" aria-label="Aké Lagos in pictures">
        <PhotoCloud
          title={[
            <>
              Aké <span className="pic-city lagos">Lagos</span>
            </>,
            "in pictures",
          ]}
          sub="Fourteen years of books, stages and the people in between. Click any photo." />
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
          <ul className="gp-grid m-swipe">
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
          <SwipeHint />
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

/* ---------- Aké London in pictures: by category, ready for the festival's photos ---------- */
function LondonGallery() {
  const [cat, setCat] = useState(0);
  const c = londonGallery[cat];
  return (
    <div className="lg pg gp">
      <section className="lg-sec lgal" aria-labelledby="lgal-t">
        <div className="lg-wrap">
          <SectionHead
            id="lgal-t"
            tone="blue"
            eyebrow="Aké London · Saturday 3 July 2027"
            title={
              <>
                Aké <span className="pic-city london">London</span> in pictures
              </>
            }
            side="Photos from the day, by category."
          />
          <div className="md-kinds lgal-cats" role="group" aria-label="Categories">
            {londonGallery.map((g, i) => (
              <button key={g.category} type="button" aria-pressed={i === cat} onClick={() => setCat(i)}>
                {g.category}
              </button>
            ))}
          </div>
          {c.photos.length ? (
            <ul className="lgal-grid">
              {c.photos.map((src, i) => (
                <Reveal as="li" key={src} delay={(i % 4) * 0.05}>
                  <Image src={src} alt={`${c.category}, Aké London`} fill sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 300px" />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="lgal-empty">
              <span className="lgal-empty-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="6" width="18" height="14" rx="2.5" />
                  <circle cx="12" cy="13" r="3.6" />
                  <path d="M8.5 6 10 3.8h4L15.5 6" />
                </svg>
              </span>
              <b>{c.category}: photos coming soon</b>
              <p>Photos from Aké London go up here after the festival on Saturday 3 July 2027.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
