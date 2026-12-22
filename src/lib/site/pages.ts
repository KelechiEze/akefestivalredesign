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
    thumb: "/images/watch/2026/welcome-ceremony.jpg",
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

/**
  About › Privacy policy. Written from what the site actually collects
  (December 2026) for Nigeria's Data Protection Act 2023 and UK GDPR. A
  draft for Aké to check and approve before launch; the keeping periods
  marked "proposed" need Aké's decision.
*/
export const PRIVACY_UPDATED = "21 December 2026";
export const privacyPoints = [
  {
    n: "01",
    t: "Who we are",
    d: "This site is run by Book Buzz Foundation, the Nigerian non-profit that organises the Aké Arts & Book Festival in Lagos and Aké London. We decide how your details are used. Write to office@akefestival.org about anything on this page.",
  },
  {
    n: "02",
    t: "What we collect",
    d: "Only what you type into our forms: your name and email for the newsletter and the waitlist (and which festival interests you); your name, email, topic and message when you contact us; your business name, email and what you sell when you apply for a stand; and your name, email, phone number and delivery address when you order from the shop. We do not see or keep card details.",
  },
  {
    n: "03",
    t: "Why we use it",
    d: "To send the newsletter and festival news you signed up for (you can unsubscribe from any email), to answer your message, to handle stand applications, and to take, deliver and confirm your orders. We never sell your details or use them for advertising.",
  },
  {
    n: "04",
    t: "Who helps us",
    d: "Brevo sends our emails and keeps the mailing lists. Google Firebase stores form entries and orders. Vercel hosts the site. Cloudflare Turnstile checks that forms are sent by people, not bots. Paystack takes card payments for Shop Aké Lagos. Each only uses your details to do that job for us.",
  },
  {
    n: "05",
    t: "Cookies and storage",
    d: "No advertising or tracking cookies. One cookie remembers your country so the right shop opens (Lagos in naira, London in pounds), and your browser keeps your cart until you check out.",
  },
  {
    n: "06",
    t: "How long we keep it",
    d: "Newsletter and waitlist details until you unsubscribe. Messages and stand applications for two years (proposed). Orders for six years, for our accounts (proposed). After that they are deleted.",
  },
  {
    n: "07",
    t: "Your rights",
    d: "You can ask to see the details we hold about you, to correct them, to delete them or to stop us using them, by writing to office@akefestival.org; we reply within a month. If you are unhappy with our answer you can complain to the Nigeria Data Protection Commission or, in the UK, the Information Commissioner's Office (ico.org.uk).",
  },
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
export const partnerTierPlaces: Record<string, number | null> = { Partner: 4, Sponsor: 6, Supporter: 12 };
export const STANDS = 12;
export const londonCategories = ["Food and drink", "Skincare and beauty", "Fashion", "Crafts", "Books", "Other"];
export const contactTopics = ["Aké Lagos", "Aké London", "Partnership", "Press", "Stands and vendors"];
/** Aké London's own contact form: every topic is a London one (they go to the London contact list). */
export const londonContactTopics = ["Aké London", "London tickets", "London partnership", "London press", "London stands"];

/**
  About › Team: Book Buzz Foundation's team, as listed on its "Meet the Team"
  page (bookbuzzfoundation.org/about-bookbuzz-foundation/bbf-team/), with
  their photos from there (Lola Shoneyin's is the portrait Aké sent in December
  2026), and the Board of Trustees as akefestival.org lists it.
*/
export const team = [
  { name: "Lola Shoneyin", role: "Director, Book Buzz Foundation", note: "Founder and festival director of the Aké Arts & Book Festival.", photo: "/images/team/lola-shoneyin-portrait.jpg" },
  { name: "Tobechukwu Anyachebelu", role: "Administrative Manager", photo: "/images/team/tobechukwu-anyachebelu.jpg" },
  { name: "Ayomide Oshunluyi", role: "Logistics Manager", photo: "/images/team/ayomide-oshunluyi.jpg" },
  { name: "Oyeshola Oloyede", role: "Digital Communications Manager", photo: "/images/team/oyeshola-oloyede.jpg" },
];
export const trustees = ["Lola Shoneyin", "Mojisola Adeniran", "Soji Adelaja"];

/**
  About › Aké London Collaborators: the people working closely with the team
  on Aké London. Spellings to be confirmed before launch (Temin Showudio in
  particular).
*/
export const londonCollaborators: { name: string; role: string; note?: string; photo?: string }[] = [
  /* add a photo as e.g. photo: "/images/team/bukola-akeemi.jpg"; until then the card shows a placeholder */
  { name: "Bukola Akeemi", role: "Aké London collaborator" },
  { name: "Temin Showudio", role: "Aké London collaborator" },
];

/**
  About › Collaborators: the organisations behind each festival, by tier
  (Partner, Sponsor, Supporter). The tiers below are a first placing: confirm
  each one with Aké before launch. Aké London has no "Friends of" tier.
*/
export type CollaboratorTier = "Partner" | "Sponsor" | "Supporter";
export const collaboratorTiers: { tier: CollaboratorTier; title: string; d: string }[] = [
  { tier: "Partner", title: "Partners", d: "Our closest partners, with us from the start." },
  { tier: "Sponsor", title: "Sponsors", d: "Named on a session, a space or a part of the festival." },
  { tier: "Supporter", title: "Supporters", d: "The organisations that help make the festival happen." },
];
export const collaborators: { name: string; tier: CollaboratorTier; city: "Lagos" | "London" }[] = [
  { name: "Lagos State Government", tier: "Partner", city: "Lagos" },
  { name: "Open Society Foundations", tier: "Partner", city: "Lagos" },
  { name: "Sterling Bank", tier: "Partner", city: "Lagos" },
  { name: "Annoying Logo", tier: "Sponsor", city: "Lagos" },
  { name: "African Speculative Fiction Society", tier: "Sponsor", city: "Lagos" },
  { name: "British Council", tier: "Sponsor", city: "Lagos" },
  { name: "The Caine Prize", tier: "Sponsor", city: "Lagos" },
  { name: "Sycamore", tier: "Sponsor", city: "Lagos" },
  { name: "U.S. Mission Nigeria", tier: "Sponsor", city: "Lagos" },
  { name: "VouchrPay", tier: "Supporter", city: "Lagos" },
  { name: "Sterling Bank", tier: "Partner", city: "London" },
  { name: "Gateway House", tier: "Partner", city: "London" },
  { name: "Ginjaa Bookshop", tier: "Supporter", city: "London" },
];

/**
  Aké London in pictures: no photos until the festival has happened (Lagos
  photos are never shown for London). Add each photo's path under its
  category, e.g. "/images/london/book-japan/01.jpg", and the gallery shows it.
*/
export const londonGallery: { category: string; photos: string[] }[] = [
  { category: "Book Japan", photos: [] },
  { category: "Discussion", photos: [] },
  { category: "Eat the Book", photos: [] },
];

/**
  Aké London photos: Gateway House and Woolwich (no Aké London event photos
  exist yet, and Aké Lagos photos are not used on London pages). From
  Wikimedia Commons under Creative Commons licences, which require the
  credit shown on each photo; replace them with the festival's own photos
  once there are some.
*/
const COMMONS = "https://commons.wikimedia.org/wiki/File:";
export const londonPhotos = {
  gateway: { src: "/images/london/gateway-house.jpg", alt: "Gateway House, Woolwich", credit: "Tom Page, CC BY-SA 2.0", href: `${COMMONS}Gateway_House,_Woolwich_2024-09-19.jpg` },
  gatewaySide: { src: "/images/london/gateway-house-side.jpg", alt: "Gateway House, Woolwich", credit: "Kleon3, CC BY-SA 4.0", href: `${COMMONS}2016_Woolwich,_Gateway_House_1.jpg` },
  gatewayEntrance: { src: "/images/london/gateway-house-entrance.jpg", alt: "The entrance to Gateway House, Woolwich", credit: "Kleon3, CC BY-SA 4.0", href: `${COMMONS}2016_Woolwich,_Gateway_House_4.jpg` },
  elizabethLine: { src: "/images/london/woolwich-elizabeth-line.jpg", alt: "Woolwich Elizabeth line station", credit: "Marathon, CC BY-SA 2.0", href: `${COMMONS}Woolwich_Elizabeth_Line_station_-_geograph.org.uk_-_7185010.jpg` },
  stationSquare: { src: "/images/london/woolwich-station-square.jpg", alt: "Woolwich Elizabeth line station entrance", credit: "Marathon, CC BY-SA 2.0", href: `${COMMONS}Woolwich_Elizabeth_Line_station_-_geograph.org.uk_-_7203522.jpg` },
  arsenal: { src: "/images/london/royal-arsenal.jpg", alt: "The Royal Arsenal, Woolwich", credit: "Braveheart, CC BY-SA 4.0", href: `${COMMONS}Royal_Arsenal_Brass_Foundry,_Woolwich.jpg` },
  pier: { src: "/images/london/woolwich-pier.jpg", alt: "Woolwich Arsenal Pier on the Thames", credit: "Oxyman, CC BY 2.5", href: `${COMMONS}Woolwich_Arsenal_Pier_1.jpg` },
};
/** the credit a photo needs, if it has one */
export const photoCredit = (src?: string) => Object.values(londonPhotos).find((p) => p.src === src);
