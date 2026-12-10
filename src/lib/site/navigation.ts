/* The header menu, London sub-menu, footer columns and site map. */
import { at, isLondon, routes, sec } from "./routes";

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
      { label: "What's On", href: at(L, sec.lagos.whatsOn) },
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
