import type { Metadata } from "next";
import { sec, tenQuestions } from "@/lib/site";
import { NewsHeroAndList } from "@/components/features/interactive";
import { Btn, Photo } from "@/components/ui/wire";

export const metadata: Metadata = { title: "News" };

/* News — filterable stories, video interviews, and the Ten Questions post layout. */
export default function NewsPage() {
  return (
    <>
      <NewsHeroAndList />

      <section className="band tint" id={sec.news.tenQuestions}>
        <div className="wrap">
          <div className="sechead">
            <h2>Ten Questions: how a post looks</h2>
            <span className="chip lg" style={{ fontWeight: 900 }}>
              News series · Lagos and London
            </span>
          </div>
          <div className="g2 tqg" style={{ alignItems: "start" }}>
            <div>
              <Photo label="Guest portrait" />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "110px minmax(0,1fr)",
                  gap: 16,
                  alignItems: "center",
                  marginTop: 18,
                }}
              >
                <div className="cover" style={{ background: "#60100F", padding: 10 }}>
                  <small>Book</small>
                  <b style={{ fontSize: 14 }}>Guest&apos;s book</b>
                </div>
                <div>
                  <h3>Guest name</h3>
                  <p className="small" style={{ margin: 0 }}>
                    One-line bio, the book&apos;s title in italics, and the session they appear in.
                  </p>
                  <div className="btns" style={{ marginTop: 10 }}>
                    <Btn ghost style={{ minHeight: 40, padding: "6px 14px" }}>
                      Buy the book
                    </Btn>
                  </div>
                </div>
              </div>
            </div>
            <ol className="tq">
              {tenQuestions.map((q) => (
                <li key={q}>
                  <div>
                    <b>{q}</b>
                    <span>Short answer, a line or two.</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
