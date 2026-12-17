"use client";

/*
  News: Aké Festival in the press, guest interviews, the newsletter, the
  social wall and Ten Questions.

  Press        the magazine front (press-front.tsx): masthead, feature row,
               latest coverage with a sidebar; each story opens its own page.
  Interviews   three to a row, each in detail.
  Newsletter   red, the page's one colour section: the stories by email.
  Socials      Aké's latest posts from its accounts (social.tsx).
  Ten Questions  the guest's card stays in view while the ten questions open
               (Aké Lagos news only).
*/
import Image from "next/image";
import { useRef } from "react";
import { guestInterviews, sec, tenQuestions, type NewsCity } from "@/lib/site";
import { SectionDock } from "@/components/shared/section-dock";
import { Photo } from "@/components/ui/wire";
import { Accordion, Arrow, EchoTitle, Eyebrow, PillBtn, Reveal, SectionHead, Shutter } from "@/components/shared/page-kit";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import { PressFront } from "./press-front";

const TQ = sec.news.tenQuestions;
const STORIES = "stories";

/**
 * `city`: Aké Lagos news or Aké London news (under Festivals); none on the
 * main News page, which carries every story. Ten Questions is Aké Lagos only,
 * and the guest interviews (recorded in Lagos) are not on London's news.
 */
export function NewsPage({ social, city }: { social?: React.ReactNode; city?: NewsCity }) {
  const lagos = city === "Lagos";
  const interviews = city !== "London";
  return (
    <div className="lg pg">
      <PressFront city={city} />
      {interviews && <Interviews />}
      <Newsletter />
      {social}
      {lagos && <TenQuestions />}
      <SectionDock
        items={[
          { id: STORIES, label: "Stories" },
          ...(interviews ? [{ id: INTERVIEWS_ID, label: "Interviews" }] : []),
          { id: NEWSLETTER_ID, label: "Newsletter" },
          { id: "social", label: "Socials" },
          ...(lagos ? [{ id: TQ, label: "Ten Questions" }] : []),
        ]}
      />
    </div>
  );
}

/* ---------- newsletter: the News stories, by email (the page's one colour section) ---------- */
const NEWSLETTER_ID = "news-newsletter";
function Newsletter() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec lg-reg nw-letter" id={NEWSLETTER_ID} aria-labelledby="nw-letter-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-wrap nw-letter-grid">
        <div>
          <Eyebrow dark>Newsletter</Eyebrow>
          <EchoTitle id="nw-letter-t" className="lg" e1="#f38a32" e2="#ffc79a">
            The news, by email
          </EchoTitle>
          <p className="nw-letter-text">The stories on this page, sent to you as they are published. Choose Lagos, London or both.</p>
        </div>
        <NewsletterForm id="nn" />
      </div>
    </section>
  );
}

/* ---------- guest interviews: three to a row, in detail ---------- */
const INTERVIEWS_ID = "interviews";
function Interviews() {
  return (
    <section className="lg-sec nw-iv" id={INTERVIEWS_ID} aria-labelledby="nw-iv-t">
      <div className="lg-wrap">
        <SectionHead id="nw-iv-t" eyebrow="In conversation" title="Guest interviews" side="Long-form conversations with festival guests, recorded at Aké." />
        <ul className="nw-iv-grid">
          {guestInterviews.map((g, i) => (
            <Reveal as="li" key={g.yt} delay={(i % 3) * 0.07}>
              <article className="nw-ivcard">
                <a className="nw-iv-img" href={`https://www.youtube.com/watch?v=${g.yt}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch the interview with ${g.guest} on YouTube`}>
                  <Image src={`https://i.ytimg.com/vi/${g.yt}/maxres2.jpg`} alt="" fill sizes="(max-width: 900px) 92vw, 30vw" />
                  <span className="nw-iv-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path d="M8 5.5v13l11-6.5Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="nw-iv-len">{g.minutes} min</span>
                </a>
                <p className="nw-iv-k">
                  Aké {g.year} · Interview
                </p>
                <h3>{g.guest}</h3>
                <p className="nw-iv-role">{g.role}</p>
                <dl className="nw-iv-meta">
                  <div>
                    <dt>On</dt>
                    <dd>{g.on}</dd>
                  </div>
                  <div>
                    <dt>With</dt>
                    <dd>{g.with}</dd>
                  </div>
                </dl>
                <p className="nw-iv-sum">{g.summary}</p>
                <ul className="nw-iv-topics" aria-label="Topics">
                  {g.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a className="nw-iv-go" href={`https://www.youtube.com/watch?v=${g.yt}`} target="_blank" rel="noopener noreferrer">
                  Watch the interview <Arrow out />
                </a>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- ten questions ---------- */
function TenQuestions() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light nw-tq" id={TQ} aria-labelledby="nw-tq-t">
      <div className="lg-wrap">
        <SectionHead id="nw-tq-t" eyebrow="News series · Aké Lagos" title="Ten Questions: how a post looks" />
        <div className="nw-tq-grid">
          <Reveal className="nw-guest">
            <div className="nw-guest-in">
              <Photo label="Guest portrait" className="nw-portrait" />
              <div className="nw-guest-row">
                <span className="nw-book" aria-hidden="true">
                  <small>Book</small>
                  <b>Guest&apos;s book</b>
                </span>
                <div>
                  <h3>Guest name</h3>
                  <p>One-line bio, the book&apos;s title in italics, and the session they appear in.</p>
                  <PillBtn c={{ label: "Buy the book", soon: true }} />
                </div>
              </div>
            </div>
          </Reveal>
          <Accordion items={tenQuestions.map((q) => ({ q, a: "Short answer, a line or two." }))} />
        </div>
      </div>
    </section>
  );
}

