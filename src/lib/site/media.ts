/* Real photos, videos, sessions, gallery and partner logos. */

/* ------------------------------------------------------------------ */
/* Real media for the wireframe's photo / video slots                   */
/* Slots with no matching photo keep the labelled placeholder.          */
/* ------------------------------------------------------------------ */
/** A photo from public/images/gallery. */
export const galleryImage = (f: string) => `/images/gallery/${f}.jpg`;
const G = galleryImage;
export const photos = {
  themeArt: "/images/theme/2026-theme.png",
  lagosCrowd: "/images/photos/DSC04137.jpg",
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
export type Session = { id: string; kind: "Book chat" | "Panel" | "Music" | "Ceremony"; title: string; people: string; when: string; thumb: string; yt?: string };
export const sessions: Session[] = [
  { id: "seeking-touched", kind: "Book chat", title: "Seeking Sexual Freedom and Touched", people: "Nana Darkoa Sekyiamah and Shae Primus, hosted by Halima Mason", when: "Sat 21 Nov 2026 · 14:20 WAT", thumb: "/images/watch/seeking_sexual_freedom.webp", yt: "9yPCuqHNgjI" },
  { id: "okorafor-talabi", kind: "Book chat", title: "Death of the Author and The Fist of Memory", people: "Nnedi Okorafor and Wole Talabi, hosted by Abdulkareem Baba-Aminu", when: "Sat 21 Nov 2026 · 16:30 WAT", thumb: "/images/watch/nnedi_wole_bookchat.webp", yt: "TNK0x_i-VM8" },
  { id: "heroes-of-our-own", kind: "Panel", title: "Heroes of Our Own: Nigerian comics and animation go global", people: "Olufikayo Adeola, Jide Martin and Roye Okupe, hosted by Damilola Solesi", when: "Sat 21 Nov 2026 · 09:50 WAT", thumb: "/images/watch/heroes_of_our_own.webp", yt: "c5WHll53maw" },
  { id: "savy-henry", kind: "Music", title: "Savy Henry live at Aké", people: "Savy Henry, hosted by Lola Shoneyin", when: "Fri 20 Nov 2026 · 19:00 WAT", thumb: "/images/watch/music_savyhenry.webp" },
];

/** Home gallery: every 2026 photo, with a caption. `big` is a larger copy, for full-screen use. */
export type GalleryPhoto = { id: string; src: string; big?: string; cap: string };
export const galleryPhotos: GalleryPhoto[] = [
  /* Aké Lagos 2026, from the festival's own photo folders (Drive, 21 Dec 2026): 1600px copies */
  { id: "2026-bookchat-death-of-the-author", src: G("2026-bookchat-death-of-the-author"), cap: "Death of the Author and The Fist of Memory, after the book chat" },
  { id: "2026-bookstore-browsing", src: G("2026-bookstore-browsing"), cap: "A busy afternoon in the bookstore" },
  { id: "2026-panel-granta-2", src: G("2026-panel-granta-2"), cap: "Granta's Nigeria issue, launched at Aké" },
  { id: "2026-palm-wine-poetry", src: G("2026-palm-wine-poetry"), cap: "A reading at Palm Wine and Poetry" },
  { id: "2026-marketplace-1", src: G("2026-marketplace-1"), cap: "Tasting at a Marketplace stand" },
  { id: "2026-bookchat-grace", src: G("2026-bookchat-grace"), cap: "Grace and The Most Unremarkable Things, after the book chat" },
  { id: "2026-hauwa-maina-prize", src: G("2026-hauwa-maina-prize"), cap: "The Hauwa Maina Prize for Poetic Storytelling" },
  { id: "2026-bookstore-shelves", src: G("2026-bookstore-shelves"), cap: "Over 10,000 books on the shelves" },
  { id: "2026-bookchat-on-close-examination", src: G("2026-bookchat-on-close-examination"), cap: "On Close Examination, after the book chat" },
  { id: "2026-panel-state-of-verse-2", src: G("2026-panel-state-of-verse-2"), cap: "Panellists after The State of Verse" },
  { id: "2026-volunteer-certificate", src: G("2026-volunteer-certificate"), cap: "A volunteer receives her certificate" },
  { id: "2026-bookchat-ours-where-you-go", src: G("2026-bookchat-ours-where-you-go"), cap: "Ours and Where You Go, I Will Go" },
  { id: "2026-film", src: G("2026-film"), cap: "Guests at the film screening" },
  { id: "2026-bookstore-sanya", src: G("2026-bookstore-sanya"), cap: "Picking out Sanya in the bookstore" },
  { id: "2026-bookchat-seeking-sexual-freedom", src: G("2026-bookchat-seeking-sexual-freedom"), cap: "Seeking Sexual Freedom, after the book chat" },
  { id: "2026-marketplace-2", src: G("2026-marketplace-2"), cap: "Shoppers at the Marketplace" },
  { id: "2026-panel-granta-1", src: G("2026-panel-granta-1"), cap: "The Granta panel, Nigerian Literature Now" },
  { id: "2026-bookchat-caine-prize", src: G("2026-bookchat-caine-prize"), cap: "Twenty Years of the Caine Prize and Quixotic Fissures" },
  { id: "2026-panel-state-of-verse-1", src: G("2026-panel-state-of-verse-1"), cap: "On stage for The State of Verse" },
  { id: "DSC05161", src: G("DSC05161"), big: "/images/photos/DSC05161.jpg", cap: "Joy in the foyer" },
  { id: "DSC04184", src: G("DSC04184"), big: "/images/photos/DSC04184.jpg", cap: "The band at the evening concert" },
  { id: "DSC_3162", src: G("DSC_3162"), big: "/images/photos/DSC_3162.jpg", cap: "A masquerade takes the stage" },
  { id: "DSC04149", src: G("DSC04149"), cap: "A panel on Reclaiming Truth" },
  { id: "IMG_9128", src: G("IMG_9128"), cap: "A dedication, signed" },
  { id: "DSC_3228", src: G("DSC_3228"), cap: "Laughter in the hall" },
  { id: "IMG_9164", src: G("IMG_9164"), cap: "Readers settle in on the floor" },
  { id: "IMG_8157", src: G("IMG_8157"), cap: "A reading on the main stage" },
  { id: "DSC04145", src: G("DSC04145"), cap: "An author waits his turn to speak" },
  { id: "IMG_8290", src: G("IMG_8290"), cap: "Performers at the concert" },
  { id: "DSC_3198", src: G("DSC_3198"), cap: "Hands up for questions" },
  { id: "IMG_9195", src: G("IMG_9195"), cap: "Signing a first copy" },
  { id: "DSC04137", src: G("DSC04137"), big: "/images/photos/DSC04137.jpg", cap: "A packed hall for a panel" },
  { id: "IMG_9144", src: G("IMG_9144"), cap: "Meeting the author" },
  { id: "DSC_3230", src: G("DSC_3230"), cap: "The audience reacts" },
  { id: "DSC_2969", src: G("DSC_2969"), big: "/images/photos/DSC_2969.jpg", cap: "Smiles in the audience" },
  { id: "DSC04090", src: G("DSC04090"), cap: "Front row, ready for the next session" },
  { id: "DSC04191", src: G("DSC04191"), cap: "Old friends, new friends" },
  { id: "DSC04384", src: G("DSC04384"), cap: "A book chat on the blue stage" },
  { id: "DSC_2830", src: G("DSC_2830"), big: "/images/photos/DSC_2830.jpg", cap: "Three voices, one stage" },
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
