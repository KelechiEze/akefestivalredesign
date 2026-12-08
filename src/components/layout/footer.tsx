import Link from "next/link";
import { footerColumns, socials } from "@/lib/site";
import { SiteForm } from "@/components/features/interactive";

/** Footer = the newsletter sign-up (`#newsletter`) + three link columns. */
export function Footer() {
  return (
    <footer id="newsletter">
      <div className="wrap">
        <div className="nl">
          <h3>Newsletter</h3>
          <p style={{ fontSize: 15 }}>Festival news, dates and early bird reminders.</p>
          <SiteForm>
            <div className="row">
              <div>
                <label htmlFor="n-first">First name</label>
                <input id="n-first" type="text" required />
              </div>
              <div>
                <label htmlFor="n-email">Email</label>
                <input id="n-email" type="email" required />
              </div>
            </div>
            <fieldset>
              <legend>Send me news about</legend>
              <div className="radios">
                <label>
                  <input type="radio" name="n-city" defaultChecked /> Lagos
                </label>
                <label>
                  <input type="radio" name="n-city" /> London
                </label>
                <label>
                  <input type="radio" name="n-city" /> Both
                </label>
              </div>
            </fieldset>
            <div className="btns">
              <button className="btn" type="submit">
                Sign up
              </button>
            </div>
          </SiteForm>
        </div>
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h3>{col.title}</h3>
            {col.links.map((l) => (
              <Link key={l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        ))}
        <div className="base">
          <span>© 2026 Book Buzz Foundation · Aké Arts &amp; Book Festival</span>
          <span>
            {socials.map((s, i) => (
              <span key={s.label}>
                {i > 0 && " · "}
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
