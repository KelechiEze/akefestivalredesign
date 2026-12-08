import type { Metadata } from "next";
import { at, partnerTiers, routes, sec } from "@/lib/site";
import { SiteForm } from "@/components/features/interactive";
import { Btn, Logos } from "@/components/ui/wire";

export const metadata: Metadata = { title: "Partners · Aké London" };

/* Aké London — partnership packages and stand applications. */
export default function LondonPartnersPage() {
  return (
    <>
      <div className="hero blue">
        <div className="wrap">
          <div>
            <h1>Partners</h1>
            <p>Put your brand in front of 500 to 800 readers for a full day in London.</p>
          </div>
          <Logos names={["Sterling Bank", "Gateway House", "Ginjaa Bookshop"]} />
        </div>
      </div>

      <section className="band" id="packages">
        <div className="wrap">
          <h2>Partnership packages</h2>
          <div className="g4">
            {partnerTiers.map(([t, d]) => (
              <div className="card" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
                <div className="btns">
                  <Btn href={at(routes.about, sec.about.contact)} variant="blue" ghost>
                    Enquire
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band tint" id="stands">
        <div className="wrap g2" style={{ alignItems: "start" }}>
          <div>
            <h2>Stands and vendors</h2>
            <p>
              Twelve paid stands for food, skincare, fashion, crafts and books. Stands are allocated in order of application.
            </p>
            <p className="small muted">Stand price, size and set-up times go here.</p>
          </div>
          <SiteForm className="card">
            <div className="row">
              <div>
                <label htmlFor="s-biz">Business name</label>
                <input id="s-biz" type="text" required />
              </div>
              <div>
                <label htmlFor="s-email">Email</label>
                <input id="s-email" type="email" required />
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <label htmlFor="s-type">What do you sell?</label>
              <select id="s-type">
                <option>Food and drink</option>
                <option>Skincare and beauty</option>
                <option>Fashion</option>
                <option>Crafts</option>
                <option>Books</option>
                <option>Other</option>
              </select>
            </div>
            <div className="btns">
              <button className="btn blue" type="submit">
                Apply for a stand
              </button>
            </div>
          </SiteForm>
        </div>
      </section>
    </>
  );
}
