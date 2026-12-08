import { at, photos, posts, routes, sec, videos } from "@/lib/site";
import { BookShelf } from "@/components/features/interactive";
import { PostRow } from "@/components/features/post";
import { Btn, Logos, PanelRings, Photo, Video } from "@/components/ui/wire";

/* Home — 50/50 Lagos and London split, then the shared bands. */
export default function Home() {
  return (
    <>
      <div className="split">
        <div className="panel lg">
          <span className="tag">Aké Lagos</span>
          <h1>Thank you, Lagos</h1>
          <p className="facts">
            14th edition · <em>Native Intelligence</em> · 19 to 21 November 2026
          </p>
          <p>Three days of books, ideas, film, music and poetry. Watch the sessions you missed, and be first to hear the 2027 dates.</p>
          <div className="btns">
            <Btn href={routes.lagos}>Explore Aké Lagos</Btn>
            <Btn href={routes.media} ghost>
              Watch 2026 sessions
            </Btn>
          </div>
          <PanelRings city="lagos" />
        </div>
        <div className="panel ld">
          <span className="tag">New · Aké London</span>
          <h1>Aké comes to London</h1>
          <p className="facts">Saturday 3 July 2027 · Gateway House, Woolwich</p>
          <p>One day of African books in London: book chats, Eat the Book, the Ginjaa Bookshop and an evening of Word and Song.</p>
          <div className="btns">
            <Btn href={routes.london} variant="blue">
              Explore Aké London
            </Btn>
            <Btn href={at(routes.london, sec.london.waitlist)} variant="blue" ghost>
              Join the waitlist
            </Btn>
          </div>
          <PanelRings city="london" />
        </div>
      </div>

      <section className="band">
        <div className="wrap g2">
          <div>
            <h2>
              2026 theme: <em>Native Intelligence</em>
            </h2>
            <p>
              While the world asks what artificial intelligence can do, the 14th Aké Festival asked what human intelligence must
              keep protecting: deep reading, memory, indigenous knowledge and original thought.
            </p>
            <Btn href={at(routes.lagos, sec.lagos.theme)} ghost>
              Read about the theme
            </Btn>
          </div>
          <Photo wide label="Theme artwork, 2026" src={photos.themeArt} fit="contain" />
        </div>
      </section>

      <section className="band tint" style={{ "--tint": "#FAF5F3" } as React.CSSProperties}>
        <div className="wrap">
          <BookShelf />
        </div>
      </section>

      <section className="band">
        <div className="wrap g2" style={{ alignItems: "start" }}>
          <div>
            <h2>Watch on demand</h2>
            <Video caption="Latest session from the Aké YouTube channel" {...videos.latest} />
            <div className="btns">
              <Btn href={at(routes.media, sec.media.onDemand)} ghost>
                All recordings
              </Btn>
            </div>
          </div>
          <div>
            <h2>Latest news</h2>
            <div>
              {posts
                .filter((p) => !p.v)
                .slice(0, 3)
                .map((p) => (
                  <PostRow key={p.t} p={p} />
                ))}
            </div>
            <div className="btns">
              <Btn href={routes.news} ghost>
                All news
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="sechead">
            <h2>Gallery</h2>
            <Btn href={at(routes.media, sec.media.gallery)} ghost>
              See the gallery
            </Btn>
          </div>
          <div className="g4">
            <Photo sizes="(min-width: 900px) 25vw, (min-width: 460px) 50vw, 100vw" label="Full hall, Aké 2026" src={photos.fullHall} />
            <Photo sizes="(min-width: 900px) 25vw, (min-width: 460px) 50vw, 100vw" label="Book signing queue" src={photos.signingQueue} />
            <Photo sizes="(min-width: 900px) 25vw, (min-width: 460px) 50vw, 100vw" label="Poetry night" src={photos.poetryNight} />
            <Photo sizes="(min-width: 900px) 25vw, (min-width: 460px) 50vw, 100vw" label="Bookstore" src={photos.bookstore} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Partners</h2>
          <Logos names={["Sterling Bank", "Partner logo", "Partner logo", "Partner logo"]} />
        </div>
      </section>
    </>
  );
}
