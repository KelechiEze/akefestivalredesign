"use client";

/*
  News front: Aké Festival 2026 in the press, laid out like a magazine home.

  Masthead   a large title over a rule, a short intro and two actions
             (subscribe, and ARISE TV's report).
  Feature    the newest story in two parts (its text, then its photo large)
             and the next story as a card beside it.
  Latest     "# Latest coverage": a column of wide cards (photo left, text
             right), and a sidebar: flash news, the outlets, follow us,
             topics, and the ARISE TV report.

  Each story's photo and headline carry a view-transition name, so opening a
  story morphs them straight into the story page (and back again).
*/
import Image from "next/image";
import Link from "@/components/shared/site-link";
import { ViewTransition } from "react";
import { fmtDate, pressVideo, routes, socialAccounts, storiesFor, storyCity, storyHref, vtImg, vtTitle, type NewsCity, type PressStory } from "@/lib/site";
import { SocialIcon } from "@/components/ui/icons";
import { Arrow, Reveal } from "@/components/shared/page-kit";

const by = (s: PressStory) => s.outlets[0].author ?? s.outlets[0].name;
const NEWSLETTER = "#news-newsletter";

const INTRO: Record<"all" | NewsCity, string> = {
  all: "Every Aké story, Lagos and London: the festival in the press, interviews and reports.",
  Lagos: "Aké Lagos in the press: stories, interviews and reports from the 14th edition and beyond.",
  London: "News from Aké London, our first day in the UK on Saturday 3 July 2027. More stories as the line-up is announced.",
};

/** `city`: one festival's news (Aké Lagos, Aké London); none for every story. */
export function PressFront({ city }: { city?: NewsCity }) {
  const pressStories = storiesFor(city);
  const [lead, second, ...rest] = pressStories;
  // on the all-news page each story says which festival it is from
  const tag = (s: PressStory) => (city ? s.topic : `${storyCity(s)} · ${s.topic}`);
  const showTv = city !== "London";
  const outlets = [...new Set(pressStories.flatMap((s) => s.outlets.map((o) => o.name)))].map((name) => ({
    name,
    n: pressStories.filter((s) => s.outlets.some((o) => o.name === name)).length,
  })).sort((a, b) => b.n - a.n);
  const topics = [...new Set(pressStories.map((s) => s.topic))].map((t) => ({ t, n: pressStories.filter((s) => s.topic === t).length }));

  return (
    <section className="lg-sec np" id="stories" aria-labelledby="np-title">
      <div className="lg-wrap">
        {/* masthead */}
        <div className="np-mast">
          <div>
            <h1 id="np-title">{city ? <>Aké {city} <em>news</em></> : "News"}</h1>
            <span className="np-rule" aria-hidden="true" />
          </div>
          <div className="np-mast-side">
            <p>{INTRO[city ?? "all"]}</p>
            <div className="np-mast-btns">
              <a className="np-btn" href={NEWSLETTER}>
                Subscribe now <Arrow />
              </a>
              {showTv && <a className="np-play" href={`https://www.youtube.com/watch?v=${pressVideo.yt}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${pressVideo.outlet}'s report on YouTube`}>
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5Z" fill="currentColor" />
                </svg>
              </a>}
            </div>
          </div>
        </div>

        {!lead ? (
          <div className="np-empty">
            <b>Aké {city} news is on its way</b>
            <p>Stories about the festival appear here as the line-up is announced. Subscribe to hear first.</p>
          </div>
        ) : (
        <>
        {/* feature row */}
        <div className="np-feature">
          <Reveal className="np-f-text">
            <span className="np-tag">{tag(lead)}</span>
            <ViewTransition name={vtTitle(lead)} share="np-morph" default="none">
              <Link className="np-f-h" href={storyHref(lead)}>
                {lead.headline}
              </Link>
            </ViewTransition>
            <p className="np-f-dek">{lead.dek}</p>
            <span className="np-f-line" aria-hidden="true" />
            <p className="np-byrow">
              <span className="np-av" aria-hidden="true">
                {by(lead).charAt(0)}
              </span>
              <b>{by(lead)}</b>
              <small>{fmtDate(lead.date)}</small>
            </p>
            <ul className="np-pills" aria-label="Tags">
              {lead.tags.slice(0, 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="np-f-img" delay={0.08}>
            <Link href={storyHref(lead)} aria-label={lead.headline}>
              <ViewTransition name={vtImg(lead)} share="np-morph" default="none">
                <span className="np-img">
                  <Image src={lead.image} alt={lead.imageAlt} fill priority sizes="(max-width: 900px) 92vw, 46vw" />
                </span>
              </ViewTransition>
            </Link>
          </Reveal>
          <Reveal className="np-f-side" delay={0.14}>
            {second ? (
              <Link className="np-f-card" href={storyHref(second)}>
                <ViewTransition name={vtImg(second)} share="np-morph" default="none">
                  <span className="np-img">
                    <Image src={second.image} alt={second.imageAlt} fill sizes="(max-width: 900px) 92vw, 22vw" />
                  </span>
                </ViewTransition>
                <ViewTransition name={vtTitle(second)} share="np-morph" default="none">
                  <b>{second.headline}</b>
                </ViewTransition>
                <span className="np-f-card-dek">{second.dek}</span>
                <small>{fmtDate(second.date)}</small>
              </Link>
            ) : (
              <Link className="np-f-card np-soon" href={city === "London" ? routes.london : routes.news}>
                <span className="np-soon-k">Coming up</span>
                <b>More Aké {city ?? ""} stories as the line-up is announced</b>
                <span className="np-f-card-dek">Sign up to the newsletter and follow @akefestival to hear first.</span>
                <small>{city === "London" ? "Aké London · 3 July 2027" : "Aké News"}</small>
              </Link>
            )}
          </Reveal>
        </div>

        {/* latest */}
        {rest.length > 0 && <p className="np-div">
          <b># Latest coverage</b>
          <span aria-hidden="true" />
        </p>}

        <div className="np-body">
          <ul className="np-list">
            {rest.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={Math.min(i, 3) * 0.05}>
                <Link className="np-card" href={storyHref(s)}>
                  <ViewTransition name={vtImg(s)} share="np-morph" default="none">
                    <span className="np-img np-card-img">
                      <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 900px) 92vw, 26vw" />
                    </span>
                  </ViewTransition>
                  <span className="np-card-text">
                    <span className="np-tag">{tag(s)}</span>
                    <ViewTransition name={vtTitle(s)} share="np-morph" default="none">
                      <b className="np-card-h">{s.headline}</b>
                    </ViewTransition>
                    <span className="np-card-dek">{s.dek}</span>
                    <span className="np-card-foot">
                      <span className="np-byrow">
                        <span className="np-av" aria-hidden="true">
                          {by(s).charAt(0)}
                        </span>
                        <b>{s.outlets.map((o) => o.name).join(" · ")}</b>
                      </span>
                      <small>{fmtDate(s.date)}</small>
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <aside className="np-side" aria-label="More news">
            <div className="np-box">
              <p className="np-box-h">Flash news</p>
              <ul className="np-flash">
                {pressStories.slice(0, 5).map((s) => (
                  <li key={s.slug}>
                    <Link href={storyHref(s)}>
                      <span>
                        <b>{s.headline}</b>
                        <small>{fmtDate(s.date)}</small>
                      </span>
                      <span className="np-flash-img">
                        <Image src={s.image} alt="" fill sizes="72px" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="np-box">
              <p className="np-box-h">In the press</p>
              <ol className="np-outlets">
                {outlets.map((o, i) => (
                  <li key={o.name}>
                    <span className="np-rank">{i + 1}</span>
                    <span>
                      <b>{o.name}</b>
                      <small>
                        {o.n} stor{o.n === 1 ? "y" : "ies"} on Aké
                      </small>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="np-box">
              <p className="np-box-h">Follow us</p>
              <ul className="np-follow">
                {socialAccounts.slice(0, 4).map((a) => (
                  <li key={a.label}>
                    <a href={a.href} target="_blank" rel="noopener noreferrer">
                      <SocialIcon name={a.label} size={15} />
                      {a.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="np-box">
              <p className="np-box-h">Topics</p>
              <ul className="np-topics">
                {topics.map((t) => (
                  <li key={t.t}>
                    {t.t} <small>{t.n}</small>
                  </li>
                ))}
              </ul>
            </div>

            {showTv && <a className="np-tv" href={`https://www.youtube.com/watch?v=${pressVideo.yt}`} target="_blank" rel="noopener noreferrer">
              <span className="np-img np-tv-img">
                <Image src={`https://i.ytimg.com/vi/${pressVideo.yt}/hqdefault.jpg`} alt="" fill sizes="320px" />
                <span className="np-tv-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M8 5.5v13l11-6.5Z" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <small>{pressVideo.outlet} · on TV</small>
              <b>{pressVideo.title}</b>
            </a>}
          </aside>
        </div>
        </>
        )}
      </div>
    </section>
  );
}
