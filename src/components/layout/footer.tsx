import Link from "next/link";
import { footerColumns, socials } from "@/lib/site";
import { SiteForm } from "@/components/features/interactive";
import { SocialIcon } from "@/components/ui/icons";
import { BackToTop, FooterMark } from "@/components/layout/footer-mark";

/*
  Footer: the newsletter sign-up (`#newsletter`) beside a large invitation,
  then the three link columns and the socials, the giant interactive "Aké"
  wordmark with its echo, and the base line with a back-to-top button.
  The ground is the page's dark accent (brown in Lagos, navy in London) as a
  gradient, with a warm glow.
*/
export function Footer() {
  return (
    <footer id="newsletter" className="ft">
      <div className="ft-glow" aria-hidden="true" />

      <div className="ft-top">
        <div className="ft-invite">
          <p className="ft-eyebrow">
            <span>Newsletter</span>
          </p>
          <h3 className="ft-big">
            Stay close to <em>the story.</em>
          </h3>
          <p className="ft-lede">Festival news, dates and early bird reminders, a few times a year. Nothing else.</p>
        </div>

        <SiteForm className="ft-form">
          <div className="ft-fields">
            <div className="ft-field">
              <label htmlFor="n-first">First name</label>
              <input id="n-first" type="text" autoComplete="given-name" placeholder="Your first name" required />
            </div>
            <div className="ft-field">
              <label htmlFor="n-email">Email</label>
              <input id="n-email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div className="ft-row">
            <fieldset className="ft-chips">
              <legend>Send me news about</legend>
              <label>
                <input type="radio" name="n-city" defaultChecked />
                <span>Lagos</span>
              </label>
              <label>
                <input type="radio" name="n-city" />
                <span>London</span>
              </label>
              <label>
                <input type="radio" name="n-city" />
                <span>Both</span>
              </label>
            </fieldset>
            <button className="ft-submit fx" type="submit">
              Sign up
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </SiteForm>
      </div>

      <nav className="ft-cols" aria-label="Footer">
        {footerColumns.map((col) => (
          <div key={col.title} className="ft-col">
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
        <div className="ft-col">
          <h3>Follow Aké</h3>
          <ul className="ft-social">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  <SocialIcon name={s.label} size={18} />
                  <span>{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <FooterMark />

      <div className="ft-base">
        <span>© 2026 Book Buzz Foundation · Aké Arts &amp; Book Festival</span>
        <BackToTop />
      </div>
    </footer>
  );
}
