/* Inner pages (Review, Media, News, About, London). */
import { type IconName } from "./content";
import { galleryImage as G, type Session, sessions } from "./media";

/* ------------------------------------------------------------------ */
/* Inner pages (Review, Media, News, About, London)                     */
/* Derived from the copy above; nothing here is new festival detail.    */
/* ------------------------------------------------------------------ */

/** Media › Watch on demand: the opening ceremony (no recording yet, so it opens the channel), then the recorded sessions. */
export const mediaSessions: Session[] = [
  {
    id: "opening-ceremony",
    kind: "Ceremony",
    title: "Opening ceremony",
    people: "The opening of Aké Lagos 2026, Native Intelligence",
    when: "Aké Lagos 2026 · on our YouTube channel",
    thumb: "/images/photos/DSC04137.jpg",
  },
  ...sessions,
];

/** On-demand archive years, as in the wireframe's tabs. */
export const onDemandYears = [
  { key: "2026", label: "2026", theme: "Native Intelligence" },
  { key: "2025", label: "2025", theme: "Reclaiming Truth" },
  { key: "earlier", label: "Earlier", theme: "" },
] as const;

/** Media › Press: the three downloads the press copy names. */
export const pressKit = [
  { key: "releases", t: "Press releases", d: "Announcements from Aké Lagos and Aké London." },
  { key: "logos", t: "Logos", d: "The Aké and Aké London marks, for print and screen." },
  { key: "photos", t: "Photos", d: "Festival photography, cleared for press use." },
] as const;

/** About › Privacy: the four things the privacy page must cover. */
export const privacyPoints = [
  { n: "01", t: "What we collect", d: "Newsletter sign-ups, tickets and contact messages." },
  { n: "02", t: "Why we collect it", d: "To send festival news, run ticketing and answer you." },
  { n: "03", t: "How long we keep it", d: "Kept only as long as it is needed, then deleted." },
  { n: "04", t: "Asking for deletion", d: "How to ask for your details to be deleted." },
];

/** London › the day, 09:00 to 21:00, from the venue and ticket copy. */
export const londonDayPlan = [
  { from: 9, to: 21, t: "Ginjaa Bookshop", d: "All day, with signings", icon: "shop" as IconName },
  { from: 9, to: 13, t: "Book chats and panels", d: "From doors at 09:00", icon: "book" as IconName },
  { from: 12.5, to: 14.5, t: "Eat the Book", d: "At lunchtime", icon: "plate" as IconName },
  { from: 14.5, to: 18.5, t: "Book chats and panels", d: "Through the afternoon", icon: "panel" as IconName },
  { from: 18.5, to: 21, t: "Word and Song", d: "The evening, to 21:00", icon: "mic" as IconName },
];

/** London › What's On: a festival photo for the strands that have one. */
export const londonDayPhotos: Partial<Record<IconName, string>> = {
  book: G("DSC04384"),
  plate: G("DSC05161"),
  shop: G("IMG_9125"),
  mic: G("IMG_8290"),
};

/** London partners shown on the London pages (Sterling has a logo file). */
export const londonPartnerNames = ["Sterling Bank", "Gateway House", "Ginjaa Bookshop"];

/** London › Partners: the places each package has, as the tier copy states. */
export const partnerTierPlaces: Record<string, number | null> = { Partner: 4, Sponsor: 6, Supporter: 12, "Friends of": null };
export const STANDS = 12;
export const londonCategories = ["Food and drink", "Skincare and beauty", "Fashion", "Crafts", "Books", "Other"];
export const contactTopics = ["Aké Lagos", "Aké London", "Partnership", "Press", "Stands and vendors"];

/**
  About › Team: Book Buzz Foundation's team, as listed on its "Meet the Team"
  page (bookbuzzfoundation.org/about-bookbuzz-foundation/bbf-team/), with
  their photos from there, and the Board of Trustees as akefestival.org lists it.
*/
export const team = [
  { name: "Lola Shoneyin", role: "Director, Book Buzz Foundation", note: "Founder and festival director of the Aké Arts & Book Festival.", photo: "/images/team/lola-shoneyin.jpg" },
  { name: "Tobechukwu Anyachebelu", role: "Administrative Manager", photo: "/images/team/tobechukwu-anyachebelu.jpg" },
  { name: "Ayomide Oshunluyi", role: "Logistics Manager", photo: "/images/team/ayomide-oshunluyi.jpg" },
  { name: "Oyeshola Oloyede", role: "Digital Communications Manager", photo: "/images/team/oyeshola-oloyede.jpg" },
  { name: "Nancy Sabo", role: "Personal Assistant to the Director", photo: "/images/team/nancy-sabo.jpg" },
];
export const trustees = ["Lola Shoneyin", "Mojisola Adeniran", "Soji Adelaja"];
