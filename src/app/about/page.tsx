import type { Metadata } from "next";
import Link from "next/link";
import { sec, siteMap } from "@/lib/site";
import { SiteForm } from "@/components/features/interactive";
import { Logos, Photo } from "@/components/ui/wire";

export const metadata: Metadata = { title: "About Us" };

const S = sec.about;

/* About Us — Book Buzz Foundation, partners, contact, privacy policy and site map. */
export default function AboutPage() {
  return (
    <>
      <div className="hero red" id={S.bbf}>
        <div className="wrap">
          <div>
            <h1>About Us</h1>
            <p>
              The Aké Arts &amp; Book Festival is organised by Book Buzz Foundation, a Nigerian non-profit that has run Aké for
              fourteen years. In 2027 the festival adds a day in London.
            </p>
            <p className="small">
              Book Buzz Foundation, 34 Ajanaku Street, Off Salvation Road, Awuse Estate, Opebi, Ikeja, Lagos.
            </p>
          </div>
          <Photo label="Festival team" />
        </div>
      </div>

      <section className="band" id={S.partners}>
        <div className="wrap">
          <h2>Partners</h2>
          <Logos names={["Sterling Bank", "Gateway House", "Ginjaa Bookshop", "Partner logo"]} />
        </div>
      </section>

      <section className="band tint" id={S.contact}>
        <div className="wrap g2" style={{ alignItems: "start" }}>
          <div>
            <h2>Contact us</h2>
            <p>General questions, partnerships, press and stands.</p>
            <p className="small muted">The real form sends to the festival inbox. It isn&apos;t connected yet.</p>
          </div>
          <SiteForm className="card">
            <div className="row">
              <div>
                <label htmlFor="c-name">Name</label>
                <input id="c-name" type="text" required />
              </div>
              <div>
                <label htmlFor="c-email">Email</label>
                <input id="c-email" type="email" required />
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <label htmlFor="c-topic">About</label>
              <select id="c-topic">
                <option>Aké Lagos</option>
                <option>Aké London</option>
                <option>Partnership</option>
                <option>Press</option>
                <option>Stands and vendors</option>
              </select>
            </div>
            <div style={{ marginTop: 12 }}>
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" />
            </div>
            <div className="btns">
              <button className="btn red" type="submit">
                Send message
              </button>
            </div>
          </SiteForm>
        </div>
      </section>

      <section className="band" id={S.privacy}>
        <div className="wrap g2" style={{ alignItems: "start" }}>
          <div>
            <h2>Privacy policy</h2>
            <p>
              London visitors are covered by UK GDPR, so the site needs a real privacy page: what we collect (newsletter,
              tickets, contact), why, how long we keep it and how to ask for it to be deleted.
            </p>
            <p className="small muted">Text to be written and checked before launch.</p>
          </div>
          <div id={S.siteMap}>
            <h2>Site map</h2>
            <div className="g2 sitemap" style={{ alignItems: "start" }}>
              {siteMap.map((col) => (
                <div key={col.title}>
                  <h3>{col.title}</h3>
                  <ul>
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link href={l.href}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
