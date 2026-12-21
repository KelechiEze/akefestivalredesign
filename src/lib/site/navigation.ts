/* The header menu, London sub-menu and footer columns. */
import { at, isLondon, londonHref, routes, sec, sharedPath } from "./routes";
import { PROGRAMME_LIVE } from "./flags";

/** the London programme stays hidden until it is launched */
const programme = (l: MenuLink[]) => (PROGRAMME_LIVE ? l : []);

/* ------------------------------------------------------------------ */
/* Menu — as approved in the wireframe                                 */
/* ------------------------------------------------------------------ */
/** `sub`: shown indented under the link before it (Apply › Volunteering, Media › Press Pass). */
export type MenuLink = { label: string; href: string; heading?: boolean; sub?: boolean };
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
      { label: "Theme", href: routes.lagosTheme },
      { label: "Programme", href: routes.lagosProgramme },
      { label: "Venue", href: routes.lagosVenue },
      { label: "Guests", href: routes.lagosGuests },
      { label: "What's On", href: routes.lagosWhatsOn },
      { label: "Apply", href: routes.lagosApply },
      { label: "Volunteering", href: routes.lagosVolunteer, sub: true },
      { label: "Vendors", href: routes.lagosVendors, sub: true },
      { label: "Partners", href: routes.lagosPartners },
      { label: "Media", href: routes.media },
      { label: "News", href: routes.lagosNews },
      { label: "Merch", href: `${routes.merch}?store=lagos` },
      { label: "Past festivals", href: at(L, sec.lagos.past) },
    ],
    london: [
      { label: "Aké London", href: routes.london, heading: true },
      { label: "About the day", href: at(routes.london, sec.london.day) },
      { label: "Tickets", href: routes.londonTickets },
      ...programme([{ label: "Programme", href: routes.londonProgramme }]),
      { label: "Guests", href: routes.londonGuests },
      { label: "Apply", href: routes.londonApply },
      { label: "Volunteering", href: routes.londonVolunteer, sub: true },
      { label: "Vendors", href: routes.londonVendors, sub: true },
      { label: "Partners", href: routes.londonPartners },
      { label: "Media", href: londonHref(routes.media) },
      { label: "Press Pass", href: londonHref(routes.mediaPress), sub: true },
      { label: "News", href: londonHref(routes.news) },
      { label: "Merch", href: londonHref(routes.merch) },
    ],
  },
  { kind: "link", key: "review", label: "Aké Review", href: routes.review },
  {
    kind: "drop",
    key: "media",
    label: "Media",
    href: routes.media,
    links: [
      { label: "Watch on demand", href: routes.media },
      { label: "Gallery", href: routes.mediaGallery },
      { label: "Press", href: routes.mediaPress },
    ],
  },
  /* every story, Lagos and London (each festival's own news is under Festivals) */
  { kind: "link", key: "news", label: "News", href: routes.news },
  { kind: "link", key: "shop", label: "Shop", href: routes.shop },
  {
    kind: "drop",
    key: "about",
    label: "About Us",
    href: routes.about,
    links: [
      { label: "Book Buzz Foundation", href: at(routes.about, sec.about.bbf) },
      { label: "Team", href: at(routes.about, sec.about.team), sub: true },
      { label: "Collaborators", href: at(routes.about, sec.about.partners) },
      { label: "Contact", href: at(routes.about, sec.about.contact) },
    ],
  },
];

/** Which top-level menu item is active for a path (Lagos and London light "Festivals"). */
export function activeMenuKey(path: string) {
  if (path === routes.lagos || path.startsWith(`${routes.lagos}/`) || isLondon(path) || path === routes.publications) return "festivals";
  if (path === routes.shop || path === routes.merch || path.startsWith(`${routes.shop}/`) || path === routes.cart || path === routes.checkout) return "shop";
  if (path.startsWith(routes.review)) return "review";
  if (path.startsWith(routes.media)) return "media";
  if (path.startsWith(routes.news)) return "news";
  if (path.startsWith(routes.about)) return "about";
  return "";
}

/**
  London pages: their own menu (Lagos pages keep `menu`). It opens with the
  same Festivals mega-menu, where London pages show the London column on the
  left and Lagos on the right. Tickets (and the Programme, once launched)
  sit under About the day; tickets are the ticket button. Links to shared pages (Media, News,
  Shop, About) go to their /london copies, so you stay in London. Venue is
  a Lagos item only.
*/
export const londonMenu: MenuItem[] = ([
  // Festivals keeps London visitors in London: its link is the London landing page
  // (the drop-down still lists both festivals, London first)
  { ...menu[0], href: routes.london },
  {
    kind: "drop",
    key: "ldn-day",
    label: "About the day",
    href: routes.london,
    links: [
      { label: "About the day", href: routes.london },
      { label: "Tickets", href: routes.londonTickets },
      ...programme([{ label: "Programme", href: routes.londonProgramme }]),
    ],
  },
  {
    kind: "drop",
    key: "ldn-media",
    label: "Media",
    href: routes.media,
    links: [
      { label: "Watch on demand", href: routes.media },
      { label: "Aké London in pictures", href: routes.mediaGallery },
      { label: "Press", href: routes.mediaPress },
      { label: "Press FAQs", href: `${routes.mediaPress}#press-faq`, sub: true },
    ],
  },
  {
    kind: "drop",
    key: "ldn-news",
    label: "News",
    href: routes.news,
    links: [
      { label: "News", href: routes.news },
      { label: "Social media", href: `${routes.news}#social` },
    ],
  },
  { kind: "link", key: "ldn-shop", label: "Shop", href: routes.shop },
  {
    kind: "drop",
    key: "ldn-about",
    label: "About Us",
    href: routes.about,
    links: [
      { label: "About Aké Festival", href: routes.about },
      { label: "Team", href: at(routes.about, sec.about.team), sub: true },
      { label: "Partners", href: routes.londonPartners },
      { label: "Collaborators", href: at(routes.about, sec.about.partners) },
      { label: "Contact us", href: at(routes.about, sec.about.contact) },
    ],
  },
] as MenuItem[]).map((m) => ({
  ...m,
  href: londonHref(m.href),
  ...(m.kind === "drop" ? { links: m.links.map((l) => ({ ...l, href: londonHref(l.href) })) } : {}),
}));

/** Which London menu item is active for a path. */
export function activeLondonKey(path: string) {
  const shared = sharedPath(path);
  if (shared !== path) {
    if (shared.startsWith(routes.media)) return "ldn-media";
    if (shared.startsWith(routes.news)) return "ldn-news";
    if (shared.startsWith(routes.about)) return "ldn-about";
    return "ldn-shop"; // merch, shop, cart
  }
  if (path === routes.london || path === routes.londonTickets || path === routes.londonProgramme) return "ldn-day";
  if (path === routes.londonPartners) return "ldn-about";
  return "";
}

export const londonSubnav = [
  { label: "About the day", href: routes.london },
  { label: "Tickets", href: routes.londonTickets },
  ...programme([{ label: "Programme", href: routes.londonProgramme }]),
  { label: "Guests", href: routes.londonGuests },
  { label: "Partners", href: routes.londonPartners },
];

export const watchLiveHref = at(routes.media, sec.media.live);

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/akefestival/" },
  { label: "X", href: "https://x.com/akefestival" },
  { label: "Facebook", href: "https://www.facebook.com/akefestival" },
  { label: "YouTube", href: "https://www.youtube.com/@AkefestivalOrg/" },
  /* the Book Buzz Foundation's WhatsApp (0818 038 9525): opens a chat directly */
  { label: "WhatsApp", href: "https://wa.me/2348180389525", title: "Chat with the Book Buzz Foundation on WhatsApp" },
];

/** Aké's TikTok: set the handle once it is confirmed (akefestival.org does not link one yet). */
export const TIKTOK_HANDLE = "";

/** The accounts on the News page's social wall (official handles from akefestival.org). */
export const socialAccounts = [
  { label: "Instagram", handle: "@akefestival", href: "https://www.instagram.com/akefestival/" },
  ...(TIKTOK_HANDLE ? [{ label: "TikTok", handle: `@${TIKTOK_HANDLE}`, href: `https://www.tiktok.com/@${TIKTOK_HANDLE}` }] : []),
  { label: "YouTube", handle: "@AkefestivalOrg", href: "https://www.youtube.com/@AkefestivalOrg/" },
  { label: "X", handle: "@akefestival", href: "https://x.com/akefestival" },
  { label: "Facebook", handle: "AkeFestival", href: "https://www.facebook.com/AkeFestival" },
];

export const footerColumns: { title: string; links: MenuLink[] }[] = [
  {
    title: "Aké Lagos",
    links: [
      { label: "akefestival.org home", href: routes.home },
      { label: "Aké Lagos", href: routes.lagos },
      { label: "What's On", href: routes.lagosWhatsOn },
      { label: "Register", href: routes.lagosApply },
      { label: "Past festivals", href: at(L, sec.lagos.past) },
    ],
  },
  { title: "Aké London", links: londonSubnav },
  {
    title: "About",
    links: [
      { label: "About Us", href: routes.about },
      { label: "Contact", href: at(routes.about, sec.about.contact) },
      { label: "Collaborators", href: at(routes.about, sec.about.partners) },
      { label: "Press", href: routes.mediaPress },
      { label: "Privacy policy", href: at(routes.about, sec.about.privacy) },
    ],
  },
];
