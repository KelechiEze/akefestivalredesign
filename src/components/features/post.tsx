import Link from "next/link";
import { at, postPhotos, routes, sec, type Post } from "@/lib/site";
import { Photo, Video } from "@/components/ui/wire";

const chipClass: Record<Post["c"], string> = { Lagos: "lg", London: "ld", "Aké Review": "rv" };

/** One news row: story, Ten Questions or video, exactly as the wireframe lays them out. */
export function PostRow({ p }: { p: Post }) {
  const tint = { "--tint": p.c === "London" ? "#E8EBF7" : "#FBEEEC" } as React.CSSProperties;
  if (p.v) {
    return (
      <article className="post vid">
        <Video caption="YouTube video" />
        <div>
          <span className={`chip ${chipClass[p.c]}`}>Video · {p.c}</span>
          <h3>{p.t}</h3>
          <p className="small" style={{ margin: "4px 0" }}>
            {p.s}
          </p>
          <span className="small muted">{p.d}</span>
        </div>
      </article>
    );
  }
  return (
    <article className="post">
      <Photo style={tint} sizes="120px" src={postPhotos[p.t]} label={postPhotos[p.t] ? p.t : undefined} />
      <div>
        <span className={`chip ${chipClass[p.c]}`}>{p.q ? `Ten Questions · ${p.c}` : p.c}</span>
        <h3>{p.t}</h3>
        <span className="small muted">
          {p.d} ·{" "}
          {p.q ? <Link href={at(routes.news, sec.news.tenQuestions)}>See the layout</Link> : "by the Aké team"}
        </span>
      </div>
    </article>
  );
}
