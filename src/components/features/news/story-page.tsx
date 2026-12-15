/*
  One news story (/news/<slug>): the headline and photo arrive from the card
  that was clicked (shared view-transition names), then the summary, a pull
  quote, the links to the full article on each outlet, the recording of the
  session, sharing, tags and related stories, and the stories either side.
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { ViewTransition } from "react";
import { fmtDate, pressStories, routes, storyHref, vtImg, vtTitle, type PressStory } from "@/lib/site";
import { Arrow } from "@/components/shared/motion-kit";
import { Share } from "./share";

export function StoryPage({ s }: { s: PressStory }) {
  const i = pressStories.findIndex((x) => x.slug === s.slug);
  const newer = pressStories[i - 1];
  const older = pressStories[i + 1];
  const related = pressStories.filter((x) => x.slug !== s.slug && (x.topic === s.topic || x.tags.some((t) => s.tags.includes(t)))).slice(0, 3);
  const words = s.body.join(" ").split(/\s+/).length;

  return (
    <article className="lg pg ns">
      <div className="lg-sec ns-top">
        <div className="lg-wrap">
          <nav className="lgs-trail" aria-label="You are here">
            <Link href={routes.news}>News</Link>
            <i aria-hidden="true">/</i>
            <b aria-current="page">{s.topic}</b>
          </nav>

          <header className="ns-head">
            <span className="np-tag">{s.topic}</span>
            <ViewTransition name={vtTitle(s)} share="np-morph" default="none">
              <h1>{s.headline}</h1>
            </ViewTransition>
            <p className="ns-dek">{s.dek}</p>
            <p className="ns-meta">
              <span className="np-av" aria-hidden="true">
                {(s.outlets[0].author ?? s.outlets[0].name).charAt(0)}
              </span>
              <span>
                <b>{s.outlets.map((o) => (o.author ? `${o.author}, ${o.name}` : o.name)).join(" · ")}</b>
                <small>
                  {fmtDate(s.date)} · {Math.max(1, Math.round(words / 200))} min read
                </small>
              </span>
            </p>
          </header>

          <ViewTransition name={vtImg(s)} share="np-morph" default="none">
            <div className="np-img ns-hero">
              <Image src={s.image} alt={s.imageAlt} fill priority sizes="(max-width: 1240px) 92vw, 1240px" />
            </div>
          </ViewTransition>
        </div>
      </div>

      <div className="lg-sec ns-main">
        <div className="lg-wrap ns-grid">
          <ViewTransition enter="ns-rise" default="none">
            <div className="ns-body">
              {s.body.map((p, k) => (
                <div key={k}>
                  <p className={k === 0 ? "ns-first" : undefined}>{p}</p>
                  {k === 0 && s.quote && (
                    <blockquote className="ns-quote">
                      <p>“{s.quote.text}”</p>
                      <footer>{s.quote.by}</footer>
                    </blockquote>
                  )}
                  {k === 0 && s.inline && (
                    <figure className="ns-inline">
                      <span className="np-img">
                        <Image src={s.inline.src} alt={s.inline.alt} fill sizes="(max-width: 900px) 60vw, 280px" />
                      </span>
                      <figcaption>{s.inline.alt}</figcaption>
                    </figure>
                  )}
                </div>
              ))}

              <div className="ns-read">
                <p>
                  This is a summary. Read the full story{s.outlets.length > 1 ? " from the outlets that ran it" : ""}:
                </p>
                <div className="ns-read-btns">
                  {s.outlets.map((o, k) => (
                    <a key={o.url} className={`lg-btn fx${k === 0 ? " dark" : " outline"}`} href={o.url} target="_blank" rel="noopener noreferrer">
                      Read it on {o.name} <Arrow out />
                    </a>
                  ))}
                </div>
              </div>

              {s.yt && (
                <a className="ns-watch" href={`https://www.youtube.com/watch?v=${s.yt}`} target="_blank" rel="noopener noreferrer">
                  <span className="np-img ns-watch-img">
                    <Image src={`https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg`} alt="" fill sizes="200px" />
                    <span className="np-tv-play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16">
                        <path d="M8 5.5v13l11-6.5Z" fill="currentColor" />
                      </svg>
                    </span>
                  </span>
                  <span>
                    <small>Watch the session</small>
                    <b>The full recording on Aké&apos;s YouTube channel</b>
                  </span>
                  <Arrow out />
                </a>
              )}
            </div>
          </ViewTransition>

          <aside className="ns-side">
            <Share title={s.headline} />
            <div>
              <p className="ns-side-h">Tags</p>
              <ul className="np-pills">
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            {related.length > 0 && (
              <div>
                <p className="ns-side-h">Related</p>
                <ul className="np-flash">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={storyHref(r)}>
                        <span>
                          <b>{r.headline}</b>
                          <small>{fmtDate(r.date)}</small>
                        </span>
                        <span className="np-flash-img">
                          <Image src={r.image} alt="" fill sizes="72px" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      <nav className="lg-sec ns-step" aria-label="More stories">
        <div className="lg-wrap">
          {newer ? (
            <Link className="ns-step-a" href={storyHref(newer)}>
              <small>
                <Arrow back /> Newer
              </small>
              <b>{newer.headline}</b>
            </Link>
          ) : (
            <span />
          )}
          <Link className="ns-step-all" href={routes.news}>
            All news
          </Link>
          {older ? (
            <Link className="ns-step-a next" href={storyHref(older)}>
              <small>
                Older <Arrow />
              </small>
              <b>{older.headline}</b>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </article>
  );
}
