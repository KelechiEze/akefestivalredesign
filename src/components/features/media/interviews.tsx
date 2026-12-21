"use client";

/*
  Guest interviews (Watch on demand › Interviews): long-form conversations
  with festival guests, recorded at Aké, three to a row, each in detail.
*/
import Image from "next/image";
import { guestInterviews } from "@/lib/site";
import { Arrow, Reveal } from "@/components/shared/page-kit";

export function InterviewGrid() {
  return (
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
  );
}

