import Link from "@/components/shared/site-link";
import { footerColumns, socials } from "@/lib/site";
import { NewsletterForm } from "@/components/ui/newsletter-form";
import { SocialIcon } from "@/components/ui/icons";
import { BackToTop, FooterMark } from "@/components/layout/footer-mark";
import { FooterSignup } from "@/components/layout/footer-signup";

/*
  Footer: on the home and contact pages, the newsletter sign-up beside a
  large invitation ("Stay close to the story"); then the three link columns and the socials, the giant interactive "Aké"
  wordmark with its echo, and the base line with a back-to-top button.
  The ground is the page's dark accent (brown in Lagos, navy in London) as a
  gradient, with a warm glow.
*/
export function Footer() {
  return (
    <footer id="newsletter" className="ft">
      <div className="ft-glow" aria-hidden="true" />

      {/* "Stay close to the story": on the home and contact pages only */}
      <FooterSignup>
        <div className="ft-top">
          <div className="ft-invite">
            <h3 className="ft-big">
              Stay close to <em>the story.</em>
            </h3>
            <p className="ft-lede">Festival news, dates and early bird reminders, a few times a year. Nothing else.</p>
          </div>

          <NewsletterForm />
        </div>
      </FooterSignup>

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
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={"title" in s ? s.title : s.label}>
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
