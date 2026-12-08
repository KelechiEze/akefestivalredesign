/*
  Every page of the site, in one place.

  - `path`  is the URL on this site. It deliberately mirrors akefestival.org,
            so existing links, bookmarks and search results keep working.
  - `title` is used for the page <title> and the placeholder heading.
  - `live`  is the page on the current akefestival.org it replaces (reference
            while building it).

  Each route has a folder under src/app/ with its own page.tsx.
  The menu (nav) and footer are built from these entries — add a page here
  first, then create its folder.
*/

const LIVE = "https://akefestival.org";

export type Route = {
  path: string;
  title: string;
  live: string;
  /** Which menu section the page belongs to (for grouping in the nav). */
  section: "Home" | "Festival" | "What's On" | "Aké Review" | "Media" | "Blog" | "About Us";
};

const r = (path: string, title: string, section: Route["section"]): Route => ({
  path,
  title,
  live: `${LIVE}${path === "/" ? "/" : `${path}/`}`,
  section,
});

export const routes = {
  home: r("/", "Home", "Home"),

  // Festival
  theme: r("/theme", "Theme", "Festival"),
  register: r("/festival/register", "Register", "Festival"),
  venue: r("/festival/festival-venue", "Festival Venue", "Festival"),
  guests: r("/festival/guests", "Guests", "Festival"),
  programme: r("/festival/programme", "Programme", "Festival"),
  whereToStay: r("/festival/attending-ake/where-to-stay", "Where To Stay", "Festival"),
  volunteering: r("/festival/apply/volunteering", "Volunteering", "Festival"),
  vendors: r("/festival/apply/vendors", "Vendors", "Festival"),
  watchLive: r("/festival/watch-live", "Watch Live", "Festival"),

  // What's On
  bookchats: r("/whats-on/bookchats", "Bookchats", "What's On"),
  panels: r("/whats-on/panel-discussions", "Panel Discussions", "What's On"),
  film: r("/whats-on/films", "Film", "What's On"),
  poetry: r("/whats-on/poetry", "Poetry", "What's On"),
  bookstore: r("/whats-on/festival-bookshop", "Bookstore", "What's On"),
  music: r("/whats-on/music", "Music", "What's On"),
  bookQuiz: r("/book-quiz", "Book Quiz", "What's On"),
  bedtimeStory: r("/whats-on/bedtime-story", "Bedtime Story", "What's On"),

  // Aké Review
  covers: r("/ake-review/covers", "Aké Review Covers", "Aké Review"),

  // Media
  gallery: r("/media-gallery", "Gallery", "Media"),
  press: r("/press", "Press", "Media"),
  pressPass: r("/press-pass", "Press Pass", "Media"),

  // Blog
  blog: r("/akefest-blog", "Blog", "Blog"),

  // About Us
  about: r("/about-the-festival", "About the Festival", "About Us"),
  partners: r("/about-the-festival/partners", "Partners", "About Us"),
  contact: r("/about-the-festival/contact", "Contact Us", "About Us"),
} satisfies Record<string, Route>;

export type RouteKey = keyof typeof routes;
