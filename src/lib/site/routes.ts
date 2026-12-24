/* Pages, section anchors and link helpers. */

/* ------------------------------------------------------------------ */
/* Pages (one folder each under src/app/)                               */
/* ------------------------------------------------------------------ */
export const routes = {
  home: "/",
  lagos: "/lagos",
  lagosTheme: "/lagos/theme",
  lagosProgramme: "/lagos/programme",
  lagosGuests: "/lagos/guests",
  lagosWhatsOn: "/lagos/whats-on",
  lagosApply: "/lagos/apply",
  lagosVolunteer: "/lagos/apply/volunteering",
  lagosVendors: "/lagos/apply/vendors",
  lagosVenue: "/lagos/venue",
  lagosPartners: "/lagos/partners",
  lagosNews: "/lagos/news",
  review: "/review",
  media: "/media",
  mediaGallery: "/media/gallery",
  mediaPress: "/media/press",
  news: "/news",
  about: "/about",
  london: "/london",
  londonTickets: "/london/tickets",
  londonVenue: "/london/venue",
  londonPartners: "/london/partners",
  londonProgramme: "/london/programme",
  londonGuests: "/london/guests",
  londonApply: "/london/apply",
  londonVolunteer: "/london/apply/volunteering",
  /** Aké London stands: the application is on the Partners page */
  londonVendors: "/london/partners#stands",
  shop: "/shop",
  cart: "/cart",
  checkout: "/checkout",
  merch: "/merch",
  publications: "/publications",
  unsubscribe: "/newsletter/unsubscribe",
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
    team: "team",
    partners: "partners",
    contact: "contact",
    privacy: "privacy",
  },
  london: { day: "about-the-day", waitlist: "waitlist" },
} as const;

/** `/lagos#theme` style link builder. */
export const at = (page: string, id: string) => `${page}#${id}`;

/** The newsletter sign-up: the News page's (the footer's shows only on the home and contact pages). */
export const NEWSLETTER = at(routes.news, "news-newsletter");

export const isLondon = (path: string) => path === routes.london || path.startsWith(`${routes.london}/`);

/*
  Pages Aké Lagos and Aké London share (Media, News, About, Merch and the
  shop). Each has a London copy under /london (/london/media and so on),
  which keeps the London header and colours; on London pages every link to
  one of them goes to its London copy instead.
*/
const sharedPages: string[] = [routes.media, routes.news, routes.about, routes.merch, routes.shop, routes.cart];
const isShared = (href: string) => sharedPages.some((p) => href === p || (href.startsWith(p) && /^[/?#]/.test(href.slice(p.length))));

/** `/media#press` → `/london/media#press`; links to any other page are unchanged. */
export const londonHref = (href: string) => (isShared(href) ? `${routes.london}${href}` : href);

/** The shared page a path shows (`/london/news/x` → `/news/x`), or the path itself. */
export const sharedPath = (path: string) => {
  const rest = path.slice(routes.london.length);
  return isLondon(path) && isShared(rest) ? rest : path;
};
