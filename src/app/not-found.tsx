/*
  The site's 404, for any address that isn't a page (including the admin's
  hidden internal path). The root layout is bare, so this wears the site
  layout itself: header, footer and site styles, like every public page.
*/
import type { Metadata } from "next";
import Link from "@/components/shared/site-link";
import { routes } from "@/lib/site";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = { title: "Page not found · Aké Arts & Book Festival", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <SiteLayout>
      <div className="sh-page">
        <div className="sh-wrap">
          <div className="sh-empty big">
            <h1>We couldn’t find that page</h1>
            <p>It may have moved, or the address may have a typo. Everything is still a click away.</p>
            <div className="sh-empty-btns">
              <Link className="sh-btn" href={routes.home}>
                Go to the homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
