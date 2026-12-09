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
/** Festival books: sample covers for the layout; the kind and edition tags are placeholders until the festival list is confirmed. */
export type Book = { id: string; t: string; a: string; kind: string; f: "lagos" | "london"; bg: string; ink: string };
export const books: Book[] = [
  { id: "the-maze-runner", t: "The Maze Runner", a: "James Dashner", kind: "Novel", f: "lagos", bg: "#c5d93a", ink: "#141414" },
  { id: "half-of-a-yellow-sun", t: "Half of a Yellow Sun", a: "Chimamanda Ngozi Adichie", kind: "Novel", f: "lagos", bg: "#111111", ink: "#f5a623" },
  { id: "the-melanin-and-the-mist", t: "The Melanin and the Mist", a: "Wanjiku Maureen Gatharia Hamblin", kind: "Memoir", f: "london", bg: "#3a2a1f", ink: "#f3e6d0" },
  { id: "eden", t: "Edén", a: "Estefanía Cortés", kind: "Fiction", f: "london", bg: "#0f5560", ink: "#f2efe6" },
  { id: "the-vector", t: "The Vector", a: "Kai Sullivan", kind: "Science fiction", f: "lagos", bg: "#d0201b", ink: "#ffffff" },
  { id: "the-alchemist", t: "The Alchemist", a: "Paulo Coelho", kind: "Novel", f: "london", bg: "#6b8f2e", ink: "#ffffff" },
  { id: "the-scorch-trials", t: "The Scorch Trials", a: "James Dashner", kind: "Novel", f: "lagos", bg: "#f08a3a", ink: "#141414" },
  { id: "the-paper-ocean", t: "The Paper Ocean", a: "Daniel Cove", kind: "Novel", f: "london", bg: "#efe9dc", ink: "#1f4f86" },
  { id: "gattaca", t: "Gattaca", a: "Andrew Niccol", kind: "Science fiction", f: "lagos", bg: "#0e1116", ink: "#e9b53a" },
  { id: "wake-in-fright", t: "Wake in Fright", a: "Kenneth Cook", kind: "Novel", f: "london", bg: "#f5a623", ink: "#141414" },
  { id: "dream-trips-made-real", t: "Dream Trips Made Real", a: "Eiko Ojala", kind: "Travel", f: "lagos", bg: "#f4f4f2", ink: "#1d6fb8" },
];
export const bookCover = (b: Book) => `/images/books/hd/${b.id}.webp`;
/** A light copy for the spine’s strip of art. */
export const bookSpine = (b: Book) => `/images/books/hd/spine/${b.id}.webp`;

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

/** The Aké YouTube channel, for everything not on the site. */
export const youtubeChannel = "https://www.youtube.com/@AkefestivalOrg/";

/** Home: recorded 2026 sessions, from the festival programme cards. */
export type Session = { id: string; kind: "Book chat" | "Panel" | "Music"; title: string; people: string; when: string; thumb: string; yt?: string };
export const sessions: Session[] = [
  { id: "seeking-touched", kind: "Book chat", title: "Seeking Sexual Freedom and Touched", people: "Nana Darkoa Sekyiamah and Shae Primus, hosted by Halima Mason", when: "Sat 21 Nov 2026 · 14:20 WAT", thumb: "/images/watch/seeking_sexual_freedom.webp", yt: "9yPCuqHNgjI" },
  { id: "okorafor-talabi", kind: "Book chat", title: "Death of the Author and The Fist of Memory", people: "Nnedi Okorafor and Wole Talabi, hosted by Abdulkareem Baba-Aminu", when: "Sat 21 Nov 2026 · 16:30 WAT", thumb: "/images/watch/nnedi_wole_bookchat.webp", yt: "TNK0x_i-VM8" },
  { id: "heroes-of-our-own", kind: "Panel", title: "Heroes of Our Own: Nigerian comics and animation go global", people: "Olufikayo Adeola, Jide Martin and Roye Okupe, hosted by Damilola Solesi", when: "Sat 21 Nov 2026 · 09:50 WAT", thumb: "/images/watch/heroes_of_our_own.webp", yt: "c5WHll53maw" },
  { id: "savy-henry", kind: "Music", title: "Savy Henry live at Aké", people: "Savy Henry, hosted by Lola Shoneyin", when: "Fri 20 Nov 2026 · 19:00 WAT", thumb: "/images/watch/music_savyhenry.webp" },
];

/** Home gallery: every 2026 photo, with a caption. `big` is a larger copy, for full-screen use. */
export type GalleryPhoto = { id: string; src: string; big?: string; cap: string };
export const galleryPhotos: GalleryPhoto[] = [
  { id: "DSC05161", src: G("DSC05161"), big: "/images/DSC05161.jpg", cap: "Joy in the foyer" },
  { id: "DSC04184", src: G("DSC04184"), big: "/images/DSC04184.jpg", cap: "The band at the evening concert" },
  { id: "DSC_3162", src: G("DSC_3162"), big: "/images/DSC_3162.jpg", cap: "A masquerade takes the stage" },
  { id: "DSC04149", src: G("DSC04149"), cap: "A panel on Reclaiming Truth" },
  { id: "IMG_9128", src: G("IMG_9128"), cap: "A dedication, signed" },
  { id: "DSC_3228", src: G("DSC_3228"), cap: "Laughter in the hall" },
  { id: "IMG_9164", src: G("IMG_9164"), cap: "Readers settle in on the floor" },
  { id: "IMG_8157", src: G("IMG_8157"), cap: "A reading on the main stage" },
  { id: "DSC04145", src: G("DSC04145"), cap: "An author waits his turn to speak" },
  { id: "IMG_8290", src: G("IMG_8290"), cap: "Performers at the concert" },
  { id: "DSC_3198", src: G("DSC_3198"), cap: "Hands up for questions" },
  { id: "IMG_9195", src: G("IMG_9195"), cap: "Signing a first copy" },
  { id: "DSC04137", src: G("DSC04137"), big: "/images/DSC04137.jpg", cap: "A packed hall for a panel" },
  { id: "IMG_9144", src: G("IMG_9144"), cap: "Meeting the author" },
  { id: "DSC_3230", src: G("DSC_3230"), cap: "The audience reacts" },
  { id: "DSC_2969", src: G("DSC_2969"), big: "/images/DSC_2969.jpg", cap: "Smiles in the audience" },
  { id: "DSC04090", src: G("DSC04090"), cap: "Front row, ready for the next session" },
  { id: "DSC04191", src: G("DSC04191"), cap: "Old friends, new friends" },
  { id: "DSC04384", src: G("DSC04384"), cap: "A book chat on the blue stage" },
  { id: "DSC_2830", src: G("DSC_2830"), big: "/images/DSC_2830.jpg", cap: "Three voices, one stage" },
  { id: "DSC_3197", src: G("DSC_3197"), cap: "Listening closely" },
  { id: "DSC_3206", src: G("DSC_3206"), cap: "Between sessions" },
  { id: "DSC_3212", src: G("DSC_3212"), cap: "A question from the floor" },
  { id: "IMG_8109", src: G("IMG_8109"), cap: "Applause for the speakers" },
  { id: "IMG_8164-2", src: G("IMG_8164-2"), cap: "Spotlight on the reader" },
  { id: "IMG_8507", src: G("IMG_8507"), cap: "A full house" },
  { id: "IMG_9125", src: G("IMG_9125"), cap: "At the signing table" },
  { id: "IMG_9143", src: G("IMG_9143"), cap: "A signing for a young reader" },
  { id: "IMG_9196", src: G("IMG_9196"), cap: "Pen to page" },
];

/**
 * Home partners marquee. Each logo has two files in /public/images/partners:
 * {id}.png in colour and {id}-ink.png in black, both on transparent ground.
 * `h` is the logo height in px, so round seals and wide wordmarks weigh the same;
 * `r` is the file’s width / height.
 */
export type Partner = { id: string; name: string; color: string; h: number; r: number };
export const partners: Partner[] = [
  { id: "sterling", name: "Sterling Bank", color: "#E03A3E", h: 46, r: 2.3 },
  { id: "british-council", name: "British Council", color: "#23356B", h: 36, r: 3.35 },
  { id: "us-mission-nigeria", name: "U.S. Mission Nigeria", color: "#1F3A6E", h: 66, r: 1 },
  { id: "mtn", name: "MTN", color: "#FFCB05", h: 40, r: 2.51 },
  { id: "open-society", name: "Open Society Foundations", color: "#1d1515", h: 34, r: 4.14 },
  { id: "ecobank", name: "Ecobank", color: "#00677F", h: 46, r: 1.75 },
  { id: "lagos-state", name: "Lagos State Government", color: "#8A6A1E", h: 64, r: 1.04 },
];
export const partnerLogo = (p: Partner, ink?: boolean) => `/images/partners/${p.id}${ink ? "-ink" : ""}.png`;

/* ------------------------------------------------------------------ */
/* Home hero — the 8-panel louver slider                               */
/* Eyebrow and title turn with the panels; text and buttons sit on a   */
/* layer above that cross-fades.                                       */
/* ------------------------------------------------------------------ */
export type HeroSlide = {
  key: string;
  img: string;
  alt: string;
  /** object-position for the photo, so the subject stays clear of the text */
  pos: string;
  eyebrow: string;
  title: string;
  /** the two colours of the echo behind the title, chosen to show on the photo */
  echo: [string, string];
  text: string;
  ctas: { label: string; href: string }[];
};
export const heroSlides: HeroSlide[] = [
  {
    key: "lagos",
    img: "/images/hero/lagos.png",
    alt: "A woman in a purple feathered cape and cowrie collar, eyes closed, hands on her heart, against Aké red",
    pos: "60% 30%",
    eyebrow: "Aké Lagos · 14th edition",
    title: "Thank you, Lagos",
    echo: ["#F38A32", "#FFD27A"],
    text: "Three days of books, ideas, film, music and poetry, 19 to 21 November 2026. Watch the sessions you missed.",
    ctas: [
      { label: "Explore Aké Lagos", href: routes.lagos },
      { label: "Watch 2026 sessions", href: routes.media },
    ],
  },
  {
    key: "theme",
    img: "/images/hero/native-intelligence.png",
    alt: "A woman in a Native Intelligence print outfit, seated among baskets, drums and a carved giraffe",
    pos: "55% 40%",
    eyebrow: "The 2026 theme",
    title: "Native Intelligence",
    echo: ["#F38A32", "#E0457B"],
    text: "While the world asks what artificial intelligence can do, Aké asked what human intelligence must keep protecting.",
    ctas: [
      { label: "Read about the theme", href: at(L, sec.lagos.theme) },
      { label: "Past festivals", href: at(L, sec.lagos.past) },
    ],
  },
  {
    key: "london",
    img: "/images/hero/london.png",
    alt: "A man in a woven aso-oke robe and red coral beads, with a drawn yellow crown, against logo blue",
    pos: "70% 30%",
    eyebrow: "New · Aké London · 3 July 2027",
    title: "Aké comes to London",
    echo: ["#8FB8FF", "#F38A32"],
    text: "One day of African books at Gateway House, Woolwich: book chats, Eat the Book and an evening of Word and Song.",
    ctas: [
      { label: "Explore Aké London", href: routes.london },
      { label: "Early bird tickets", href: routes.londonTickets },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Home: the 2026 theme, a horizontal scroll                           */
/* The four pillars are the four things the theme statement names; the */
/* one-line glosses are editorial placeholders to confirm with Aké.    */
/* ------------------------------------------------------------------ */
export const theme2026 = {
  eyebrow: "2026 theme",
  title: "Native Intelligence",
  edition: "14th Aké Festival · Lagos · 19–21 November 2026",
  text: "While the world asks what artificial intelligence can do, the 14th Aké Festival asked what human intelligence must keep protecting: deep reading, memory, indigenous knowledge and original thought.",
  question: "What must human intelligence keep protecting?",
  pillars: [
    { n: "01", t: "Deep reading", d: "Time with a book, at the pace a book asks for." },
    { n: "02", t: "Memory", d: "The stories, histories and voices we choose to carry forward." },
    { n: "03", t: "Indigenous knowledge", d: "What our languages, crafts and elders already know." },
    { n: "04", t: "Original thought", d: "Ideas that begin with a person, not a prompt." },
  ],
};

/* ------------------------------------------------------------------ */
/* Aké Lagos page                                                      */
/* ------------------------------------------------------------------ */
/** The 2026 programme by day. Sessions come from the recorded programme cards
 *  (`session` is an id in `sessions`); `tbc` rows are slots still to be copied
 *  in from the 2026 programme PDF. */
export type ProgrammeDay = { key: string; day: string; date: string; rows: ({ time: string; session: string } | { time: string; tbc: true })[] };
export const programme2026: ProgrammeDay[] = [
  {
    key: "thu",
    day: "Thursday",
    date: "19 Nov",
    rows: [
      { time: "10:00", tbc: true },
      { time: "12:30", tbc: true },
      { time: "15:30", tbc: true },
    ],
  },
  {
    key: "fri",
    day: "Friday",
    date: "20 Nov",
    rows: [
      { time: "10:00", tbc: true },
      { time: "14:00", tbc: true },
      { time: "19:00", session: "savy-henry" },
    ],
  },
  {
    key: "sat",
    day: "Saturday",
    date: "21 Nov",
    rows: [
      { time: "09:50", session: "heroes-of-our-own" },
      { time: "11:15", tbc: true },
      { time: "14:20", session: "seeking-touched" },
      { time: "16:30", session: "okorafor-talabi" },
    ],
  },
];

/** Guests named on the 2026 programme cards, with their part in a session. */
export type Guest = { name: string; role: "Author" | "Host" | "Panellist" | "Performer"; session: string };
export const guests2026: Guest[] = [
  { name: "Nnedi Okorafor", role: "Author", session: "okorafor-talabi" },
  { name: "Wole Talabi", role: "Author", session: "okorafor-talabi" },
  { name: "Nana Darkoa Sekyiamah", role: "Author", session: "seeking-touched" },
  { name: "Shae Primus", role: "Author", session: "seeking-touched" },
  { name: "Roye Okupe", role: "Panellist", session: "heroes-of-our-own" },
  { name: "Jide Martin", role: "Panellist", session: "heroes-of-our-own" },
  { name: "Olufikayo Adeola", role: "Panellist", session: "heroes-of-our-own" },
  { name: "Savy Henry", role: "Performer", session: "savy-henry" },
  { name: "Lola Shoneyin", role: "Host", session: "savy-henry" },
  { name: "Halima Mason", role: "Host", session: "seeking-touched" },
  { name: "Abdulkareem Baba-Aminu", role: "Host", session: "okorafor-talabi" },
  { name: "Damilola Solesi", role: "Host", session: "heroes-of-our-own" },
];

/** What's On: a festival photo for the strands that have one. */
export const whatsOnPhotos: Partial<Record<IconName, string>> = {
  book: G("DSC04384"),
  panel: G("DSC04149"),
  poem: G("IMG_8157"),
  shop: G("IMG_9125"),
  music: G("DSC04184"),
};

/** Past festivals, newest first. */
export const pastFestivals = [
  { year: "2026", title: "Native Intelligence", note: "14th edition", img: "/images/2026_theme.png", contain: true },
  { year: "2025", title: "Reclaiming Truth", note: "13th edition", img: G("DSC04149") },
  { year: "2013–2024", title: "The archive", note: "Themes, guests and recordings", img: G("DSC_2969") },
];
