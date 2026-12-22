"use client";

/*
  News: Aké Festival in the press, guest interviews, the newsletter, the
  social wall and Ten Questions.

  Press        the magazine front (press-front.tsx): masthead, feature row,
               latest coverage with a sidebar; each story opens its own page.
  Newsletter   red, the page's one colour section: the stories by email.
  Socials      Aké's latest posts from its accounts (social.tsx).
  Ten Questions  the guest's card stays in view while the ten questions open
               (Aké Lagos news only).
*/
import { useRef } from "react";
import { sec, tenQuestions, type NewsCity } from "@/lib/site";
import { SectionDock } from "@/components/shared/section-dock";
import { Photo } from "@/components/ui/wire";
import { Accordion, EchoTitle, Eyebrow, PillBtn, Reveal, SectionHead, Shutter } from "@/components/shared/page-kit";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import { PressFront } from "./press-front";

const TQ = sec.news.tenQuestions;
const STORIES = "stories";

/**
 * `city`: Aké Lagos news or Aké London news (under Festivals); none on the
 * main News page, which carries every story. Ten Questions is Aké Lagos only.
 * (The guest interviews are on Watch on demand, under Interviews.)
 */
export function NewsPage({ social, city }: { social?: React.ReactNode; city?: NewsCity }) {
  const lagos = city === "Lagos";
  return (
    <div className="lg pg">
      <PressFront city={city} />
      <Newsletter />
      {social}
      {lagos && <TenQuestions />}
      <SectionDock
        items={[
          { id: STORIES, label: "Stories" },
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
          <EchoTitle id="nw-letter-t" className="lg" e1="var(--orange)" e2="var(--peach-2)">
            The news, by email
          </EchoTitle>
          <p className="nw-letter-text">The stories on this page, sent to you as they are published. Choose Lagos, London or both.</p>
        </div>
        <NewsletterForm id="nn" />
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

