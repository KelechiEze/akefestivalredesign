/*
  Everything the site shows that isn't layout: pages, the menu, section
  anchors and the list content. Copy is taken verbatim from the approved
  wireframe. Edit text here, not in components.
*/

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

/* ------------------------------------------------------------------ */
/* Menu — as approved in the wireframe                                 */
/* ------------------------------------------------------------------ */
export type MenuLink = { label: string; href: string; heading?: boolean };
export type MenuItem =
  | { kind: "mega"; label: string; href: string; key: string; lagos: MenuLink[]; london: MenuLink[] }
  | { kind: "drop"; label: string; href: string; key: string; links: MenuLink[] }
  | { kind: "link"; label: string; href: string; key: string };

const L = routes.lagos;
export const menu: MenuItem[] = [
  {
    kind: "mega",
    key: "festivals",
    label: "Festivals",
    href: routes.lagos,
    lagos: [
      { label: "Aké Lagos", href: routes.lagos, heading: true },
      { label: "Theme", href: at(L, sec.lagos.theme) },
      { label: "Programme", href: at(L, sec.lagos.programme) },
      { label: "Guests", href: at(L, sec.lagos.guests) },
      { label: "What's On", href: at(L, sec.lagos.whatsOn) },
      { label: "Register", href: at(L, sec.lagos.register) },
      { label: "Venue and where to stay", href: at(L, sec.lagos.venue) },
      { label: "Volunteers and vendors", href: at(L, sec.lagos.getInvolved) },
      { label: "Past festivals", href: at(L, sec.lagos.past) },
    ],
    london: [
      { label: "Aké London", href: routes.london, heading: true },
      { label: "About the day", href: routes.london },
      { label: "Tickets", href: routes.londonTickets },
      { label: "Eat the Book", href: routes.londonEat },
      { label: "Venue & Travel", href: routes.londonVenue },
      { label: "Partners", href: routes.londonPartners },
    ],
  },
  { kind: "link", key: "review", label: "Aké Review", href: routes.review },
  {
    kind: "drop",
    key: "media",
    label: "Media",
    href: routes.media,
    links: [
      { label: "Gallery", href: at(routes.media, sec.media.gallery) },
      { label: "Watch on demand", href: at(routes.media, sec.media.onDemand) },
      { label: "Press", href: at(routes.media, sec.media.press) },
    ],
  },
  { kind: "link", key: "news", label: "News", href: routes.news },
  {
    kind: "drop",
    key: "about",
    label: "About Us",
    href: routes.about,
    links: [
      { label: "Book Buzz Foundation", href: at(routes.about, sec.about.bbf) },
      { label: "Partners", href: at(routes.about, sec.about.partners) },
      { label: "Contact", href: at(routes.about, sec.about.contact) },
    ],
  },
];

/** Which top-level menu item is active for a path (Lagos and London light "Festivals"). */
export function activeMenuKey(path: string) {
  if (path === routes.lagos || isLondon(path)) return "festivals";
  if (path.startsWith(routes.review)) return "review";
  if (path.startsWith(routes.media)) return "media";
  if (path.startsWith(routes.news)) return "news";
  if (path.startsWith(routes.about)) return "about";
  return "";
}

export const londonSubnav = [
  { label: "About the day", href: routes.london },
  { label: "Tickets", href: routes.londonTickets },
  { label: "Eat the Book", href: routes.londonEat },
  { label: "Venue & Travel", href: routes.londonVenue },
  { label: "Partners", href: routes.londonPartners },
];

export const watchLiveHref = at(routes.media, sec.media.live);

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/akefestival/" },
  { label: "X", href: "https://x.com/akefestival" },
  { label: "Facebook", href: "https://www.facebook.com/akefestival" },
  { label: "YouTube", href: "https://www.youtube.com/@AkefestivalOrg/" },
];

export const footerColumns: { title: string; links: MenuLink[] }[] = [
  {
    title: "Aké Lagos",
    links: [
      { label: "akefestival.org home", href: routes.home },
      { label: "Aké Lagos", href: routes.lagos },
      { label: "What's On", href: at(L, sec.lagos.whatsOn) },
      { label: "Register", href: at(L, sec.lagos.register) },
      { label: "Past festivals", href: at(L, sec.lagos.past) },
    ],
  },
  { title: "Aké London", links: londonSubnav },
  {
    title: "About",
    links: [
      { label: "About Us", href: routes.about },
      { label: "Contact", href: at(routes.about, sec.about.contact) },
      { label: "Partners", href: at(routes.about, sec.about.partners) },
      { label: "Press", href: at(routes.media, sec.media.press) },
      { label: "Privacy policy", href: at(routes.about, sec.about.privacy) },
      { label: "Site map", href: at(routes.about, sec.about.siteMap) },
    ],
  },
];

/** About › Site map (linked versions of the wireframe's lists). */
export const siteMap: { title: string; links: MenuLink[] }[] = [
  {
    title: "Aké Lagos",
    links: [
      { label: "Home", href: routes.home },
      { label: "Festival", href: routes.lagos },
      { label: "What’s On", href: at(L, sec.lagos.whatsOn) },
      { label: "Register", href: at(L, sec.lagos.register) },
      { label: "Past festivals", href: at(L, sec.lagos.past) },
    ],
  },
  { title: "Aké London", links: londonSubnav },
  {
    title: "More",
    links: [
      { label: "Aké Review", href: routes.review },
      { label: "Media", href: routes.media },
      { label: "News", href: routes.news },
      { label: "About Us", href: routes.about },
      { label: "Privacy policy", href: at(routes.about, sec.about.privacy) },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Content (sample content from the wireframe, to be replaced)          */
/* ------------------------------------------------------------------ */
export const books = [
  { t: "Aké: The Years of Childhood", a: "Wole Soyinka", c: "#AD1F1F", f: "lagos" },
  { t: "The Secret Lives of Baba Segi's Wives", a: "Lola Shoneyin", c: "#60100F", f: "lagos" },
  { t: "Things Fall Apart", a: "Chinua Achebe", c: "#F38A32", f: "lagos" },
  { t: "Nervous Conditions", a: "Tsitsi Dangarembga", c: "#2E5E4E", f: "lagos" },
  { t: "Stay With Me", a: "Ayọ̀bámi Adébáyọ̀", c: "#7A2E5E", f: "lagos" },
  { t: "Americanah", a: "Chimamanda Ngozi Adichie", c: "#1F3A5F", f: "lagos" },
] as const;

export type Post = {
  c: "Lagos" | "London" | "Aké Review";
  t: string;
  d: string;
  q?: boolean;
  v?: boolean;
  s?: string;
};
export const posts: Post[] = [
  { c: "Lagos", t: "Native Intelligence: looking back at Aké 2026", d: "December 2026" },
  { c: "London", t: "Aké is coming to London on 3 July 2027", d: "December 2026" },
  { c: "Aké Review", t: "Reading the new issue of the Aké Review", d: "November 2026" },
  { c: "Lagos", t: "Ten books from the 2026 festival to read this holiday", d: "November 2026" },
  { c: "Lagos", q: true, t: "Ten Questions with a 2026 festival guest", d: "December 2026" },
  { c: "London", q: true, t: "Ten Questions with an Aké London guest", d: "Coming soon" },
  {
    c: "Lagos",
    v: true,
    t: "Guest interview: a 2026 festival writer on their new novel",
    d: "December 2026",
    s: "Five minutes on the book, the writing of it and what the festival audience asked.",
  },
  {
    c: "London",
    v: true,
    t: "Guest interview: why this writer is coming to Aké London",
    d: "Coming soon",
    s: "Published when the guest is confirmed. Shot on a phone or at the festival, posted on YouTube, embedded here.",
  },
];
export const newsFilters = ["All", "Lagos", "London", "Aké Review", "Video", "Ten Questions"] as const;

export const tenQuestions = [
  "What was the first book you loved?",
  "Where do you write?",
  "What started this book?",
  "Which character surprised you?",
  "What did you cut that you miss?",
  "Who do you read for courage?",
  "What does Aké mean to you?",
  "Which African writer should everyone read?",
  "What are you reading now?",
  "What is next?",
];

export type IconName = "book" | "panel" | "film" | "poem" | "shop" | "music" | "quiz" | "moon" | "plate" | "mic" | "cal";

export const whatsOn: [IconName, string, string][] = [
  ["book", "Bookchats", "Writers talk about their new books with a host and the audience."],
  ["panel", "Panel discussions", "Big questions argued out on stage, around the year’s theme."],
  ["film", "Film", "Screenings of African films, with the filmmakers where possible."],
  ["poem", "Poetry", "Readings and performance from established and new poets."],
  ["shop", "Bookstore", "The festival bookshop, with signings after sessions."],
  ["music", "Music", "Live concerts to close the festival days."],
  ["quiz", "Book quiz", "A team quiz for readers who think they know their books."],
  ["moon", "Bedtime story", "Stories read aloud for children and the young at heart."],
];

export const londonDay: [IconName, string, string][] = [
  ["book", "Book chats and panels", "Conversations with writers from Africa and the diaspora."],
  ["plate", "Eat the Book", "Chefs cook dishes from African novels, served at lunch with readings."],
  ["shop", "Ginjaa Bookshop", "African titles that are hard to find in the UK, plus signings."],
  ["mic", "Word and Song", "An evening of poetry and live music to close the day."],
];

export const elizabethLine = [
  "Paddington",
  "Bond Street",
  "Tottenham Court Road",
  "Farringdon",
  "Liverpool Street",
  "Whitechapel",
  "Canary Wharf",
  "Custom House",
  "Woolwich",
  "Abbey Wood",
];

export const londonFaq: [string, string][] = [
  ["When will the line-up be announced?", "We will name writers as they confirm. Sign up above to hear first."],
  ["Is there an age limit?", "Age guidance will be set per session and shown on each session page."],
  ["Can I get a refund?", "Refund and transfer terms will be published here before tickets go on sale."],
  ["Is the venue accessible?", "We are confirming step-free access, seating and companion tickets with Gateway House."],
  ["I am a journalist. How do I get a press pass?", "Use the press pass form on the Media page."],
];

export const goodToKnow: [string, string][] = [
  [
    "What the ticket includes",
    "A day pass covers all book chats and panels and the Word and Song evening. Eat the Book is an add-on.",
  ],
  ["Refunds and transfers", "Terms to be set with the ticketing service before sales open."],
  ["Accessibility and companion tickets", "Details to be confirmed with the venue."],
  ["Age guidance", "Shown on each session page."],
  ["Arrival", "Doors open at 09:00. Bring your ticket on your phone."],
];

export const partnerTiers: [string, string][] = [
  ["Partner", "Four places. Our closest partners for the day."],
  ["Sponsor", "Six places. Named on a session or space."],
  ["Supporter", "Twelve places. Logo and thanks on the day."],
  ["Friends of", "For individuals and small businesses."],
];

export const programmeTimes = ["10:00", "11:15", "12:30", "14:00", "15:30"];

export const reviewIssues = Array.from({ length: 13 }, (_, i) => ({ name: `Issue ${i + 1}`, year: "Year to confirm" }));
export const issueColors = ["#AD1F1F", "#60100F", "#F38A32", "#7A2E5E", "#2E5E4E", "#1F3A5F"];

export const LONDON_DATE = "2027-07-03";
export const calendarHref =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ak%C3%A9%20Festival%20London&dates=20270703T080000Z/20270703T200000Z&location=Gateway%20House%2C%20Woolwich%2C%20London";
export const mapsHref = "https://www.google.com/maps/search/Gateway+House+Woolwich";

/* ------------------------------------------------------------------ */
/* Real media for the wireframe's photo / video slots                   */
/* Slots with no matching photo keep the labelled placeholder.          */
/* ------------------------------------------------------------------ */
const G = (f: string) => `/images/gallery/${f}.jpg`;
export const photos = {
  themeArt: "/images/2026_theme.png",
  lagosCrowd: "/images/DSC04137.jpg",
  fullHall: G("IMG_9164"),
  signingQueue: G("IMG_9128"),
  poetryNight: G("IMG_8157"),
  bookstore: G("IMG_9125"),
  mediaGallery: [G("DSC_2830"), G("IMG_8109"), G("DSC04184"), G("DSC05161")],
  press: G("DSC04149"),
  newsFeature: G("DSC_3230"),
  lagosForLondon: G("IMG_8109"),
};

/** Sample-post thumbnails (London stories stay placeholders until London has photos). */
export const postPhotos: Record<string, string> = {
  "Native Intelligence: looking back at Aké 2026": G("DSC_3197"),
  "Ten books from the 2026 festival to read this holiday": G("IMG_9196"),
  "Ten Questions with a 2026 festival guest": G("DSC_3228"),
};

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const videos = {
  latest: { thumb: "/images/watch/seeking_sexual_freedom.webp", href: yt("9yPCuqHNgjI") },
  bookchat: { thumb: "/images/watch/nnedi_wole_bookchat.webp", href: yt("TNK0x_i-VM8") },
  panel: { thumb: "/images/watch/heroes_of_our_own.webp", href: yt("c5WHll53maw") },
};
