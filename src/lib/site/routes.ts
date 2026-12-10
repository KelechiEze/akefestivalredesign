/* Pages, section anchors and link helpers. */

/* ------------------------------------------------------------------ */
/* Pages (one folder each under src/app/)                               */
/* ------------------------------------------------------------------ */
export const routes = {
  home: "/",
  lagos: "/lagos",
  review: "/review",
  media: "/media",
  news: "/news",
  about: "/about",
  london: "/london",
  londonTickets: "/london/tickets",
  londonEat: "/london/eat-the-book",
  londonVenue: "/london/venue",
  londonPartners: "/london/partners",
} as const;

/** Section anchors (`id`s) inside pages. Links use `/page#id`. */
export const sec = {
  lagos: {
    theme: "theme",
    programme: "programme",
    guests: "guests",
    whatsOn: "whats-on",
    register: "register",
    venue: "venue",
    getInvolved: "get-involved",
    past: "past-festivals",
  },
  review: { backCopies: "back-copies" },
  media: { live: "live", onDemand: "on-demand", gallery: "gallery", press: "press" },
  news: { tenQuestions: "ten-questions" },
  about: {
    bbf: "book-buzz-foundation",
    partners: "partners",
    contact: "contact",
    privacy: "privacy",
    siteMap: "site-map",
  },
  london: { day: "whats-on", waitlist: "waitlist" },
} as const;

/** `/lagos#theme` style link builder. */
export const at = (page: string, id: string) => `${page}#${id}`;

/** The footer is the newsletter. */
export const NEWSLETTER = "#newsletter";

export const isLondon = (path: string) => path === routes.london || path.startsWith(`${routes.london}/`);
