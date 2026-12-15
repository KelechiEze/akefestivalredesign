import type { NextConfig } from "next";

/*
  Old akefestival.org URLs → their new home in the approved structure, so
  existing links, bookmarks and search results keep working (308 permanent).
*/
const legacy: [string, string][] = [
  ["/theme", "/lagos/theme"],
  ["/festival/register", "/lagos/apply"],
  ["/festival/festival-venue", "/lagos/programme#venue"],
  ["/festival/guests", "/lagos/guests"],
  ["/festival/programme", "/lagos/programme"],
  ["/festival/attending-ake/where-to-stay", "/lagos/programme#venue"],
  ["/festival/apply/volunteering", "/lagos/apply/volunteering"],
  ["/festival/apply/vendors", "/lagos/apply/vendors"],
  ["/festival/apply/:path*", "/lagos/apply"],
  ["/festival/watch-live", "/media#live"],
  ["/whats-on/:path*", "/lagos/whats-on"],
  ["/book-quiz", "/lagos/whats-on#book-quiz"],
  ["/ake-review/:path*", "/review"],
  ["/media-gallery", "/media#gallery"],
  ["/press", "/media#press"],
  ["/press-pass", "/media#press"],
  ["/akefest-blog/:path*", "/news"],
  ["/about-the-festival/partners", "/about#partners"],
  ["/about-the-festival/contact", "/about#contact"],
  ["/about-the-festival", "/about"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...legacy.map(([source, destination]) => ({ source, destination, permanent: true })),
      // pages not built yet: temporary (307) until they exist
      { source: "/publications", destination: "/shop?cat=review", permanent: false },
      { source: "/checkout", destination: "/cart#checkout", permanent: false },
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
