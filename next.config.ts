import type { NextConfig } from "next";
import { PROGRAMME_LIVE } from "./src/lib/site/flags";

/*
  Old akefestival.org URLs → their new home in the approved structure, so
  existing links, bookmarks and search results keep working (308 permanent).
*/
const legacy: [string, string][] = [
  ["/theme", "/lagos/theme"],
  ["/festival/register", "/lagos/apply"],
  ["/festival/festival-venue", "/lagos/venue"],
  ["/festival/guests", "/lagos/guests"],
  ["/festival/programme", "/lagos/programme"],
  ["/festival/attending-ake/where-to-stay", "/lagos/venue"],
  ["/festival/apply/volunteering", "/lagos/apply/volunteering"],
  ["/festival/apply/vendors", "/lagos/apply/vendors"],
  ["/festival/apply/:path*", "/lagos/apply"],
  ["/festival/watch-live", "/media#live"],
  ["/whats-on/:path*", "/lagos/whats-on"],
  ["/book-quiz", "/lagos/whats-on#book-quiz"],
  ["/ake-review/:path*", "/review"],
  ["/media-gallery", "/media/gallery"],
  ["/press", "/media/press"],
  ["/press-pass", "/media/press"],
  ["/akefest-blog/:path*", "/news"],
  ["/about-the-festival/partners", "/about#partners"],
  ["/about-the-festival/contact", "/about#contact"],
  ["/about-the-festival", "/about"],
];

/*
  Security headers on every response (backend plan, security item 4).
  HSTS leaves out includeSubDomains on purpose: other akefestival.org
  subdomains may not all serve https, and this must not lock them out.
*/
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      ...legacy.map(([source, destination]) => ({ source, destination, permanent: true })),
      // pages not built yet: temporary (307) until they exist
      { source: "/publications", destination: "/shop?cat=review", permanent: false },
      { source: "/checkout", destination: "/cart#checkout", permanent: false },
      // Aké London: Eat the Book is now a box in About the day; London's gallery has no Aké Lagos year pages
      // Aké London stands: the application form is on the Partners page
      { source: "/london/apply/vendors", destination: "/london/partners#stands", permanent: false },
      { source: "/london/eat-the-book", destination: "/london#about-the-day", permanent: true },
      { source: "/london/media/gallery/:year", destination: "/london/media/gallery", permanent: false },
      // the London programme is hidden until it is launched (PROGRAMME_LIVE in src/lib/site/flags.ts)
      ...(PROGRAMME_LIVE ? [] : [{ source: "/london/programme", destination: "/london", permanent: false }]),
    ];
  },
  // covers are shown large and in 3D, so they get a higher quality than photos
  images: {
    qualities: [75, 92],
    // festival archive photos: still frames from Aké's own YouTube recordings
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
