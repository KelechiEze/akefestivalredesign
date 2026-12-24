/* Real photos, videos, sessions, gallery and partner logos. */
import reviewCover2026 from "@/assets/review/ake-review-2026.png";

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
  press: G("2026-palm-wine-poetry"),
  newsFeature: G("DSC_3230"),
  lagosForLondon: G("IMG_8109"),
};

/** Story photos: the row thumbnails and the photo that floats beside the pointer in Latest news. Every story has one. */
export const postPhotos: Record<string, string> = {
  "Native Intelligence: looking back at Aké 2026": G("2026-panel-granta-2"),
  "Aké is coming to London on 3 July 2027": "/images/london/gateway-house.jpg",
  "Reading the new issue of Aké Review": reviewCover2026.src,
  "Ten books from the 2026 festival to read this holiday": G("2026-bookstore-shelves"),
  "Ten Questions with a 2026 festival guest": G("2026-bookchat-on-close-examination"),
};

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const videos = {
  latest: { thumb: "/images/watch/2026/seeking-sexual-freedom-touched.jpg", href: yt("9yPCuqHNgjI") },
  bookchat: { thumb: "/images/watch/2026/death-of-the-author-fist-of-memory.jpg", href: yt("TNK0x_i-VM8") },
  panel: { thumb: "/images/watch/2026/heroes-of-our-own.jpg", href: yt("c5WHll53maw") },
};

/** The Aké YouTube channel, for everything not on the site. */
export const youtubeChannel = "https://www.youtube.com/@AkefestivalOrg/";

/** Home: recorded 2026 sessions, from the festival programme cards. */
export type Session = { id: string; kind: "Book chat" | "Panel" | "Music" | "Ceremony"; title: string; people: string; when: string; thumb: string; yt?: string };
export const sessions: Session[] = [
  { id: "seeking-touched", kind: "Book chat", title: "Seeking Sexual Freedom and Touched", people: "Nana Darkoa Sekyiamah and Shae Primus, hosted by Halima Mason", when: "Sat 21 Nov 2026 · 14:20 WAT", thumb: "/images/watch/2026/seeking-sexual-freedom-touched.jpg", yt: "9yPCuqHNgjI" },
  { id: "okorafor-talabi", kind: "Book chat", title: "Death of the Author and The Fist of Memory", people: "Nnedi Okorafor and Wole Talabi, hosted by Abdulkareem Baba-Aminu", when: "Sat 21 Nov 2026 · 16:30 WAT", thumb: "/images/watch/2026/death-of-the-author-fist-of-memory.jpg", yt: "TNK0x_i-VM8" },
  { id: "heroes-of-our-own", kind: "Panel", title: "Heroes of Our Own: Nigerian comics and animation go global", people: "Olufikayo Adeola, Jide Martin and Roye Okupe, hosted by Damilola Solesi", when: "Sat 21 Nov 2026 · 09:50 WAT", thumb: "/images/watch/2026/heroes-of-our-own.jpg", yt: "c5WHll53maw" },
  { id: "savy-henry", kind: "Music", title: "Savy Henry live at Aké", people: "Savy Henry, hosted by Lola Shoneyin", when: "Fri 20 Nov 2026 · 19:00 WAT", thumb: "/images/watch/2026/savy-henry.jpg" },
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
  /* Aké Lagos 2016–2024: the festival's own photos (Drive, 22 Dec 2026), the cleanest and happiest first */
  { id: "2016-bookchat-3", src: G("2016-bookchat-3"), cap: "Authors with their books after a book chat, 2016" },
  { id: "2024-panel-2", src: G("2024-panel-2"), cap: "Panellists at Finding Freedom, 2024" },
  { id: "2019-concert-2", src: G("2019-concert-2"), cap: "On stage at the Aké concert, 2019" },
  { id: "2023-bookchat-1", src: G("2023-bookchat-1"), cap: "Honey & Spice and Love in Colour, 2023" },
  { id: "2016-conversation-1", src: G("2016-conversation-1"), cap: "Laughter on the Conversation stage, 2016" },
  { id: "2023-poetry-2", src: G("2023-poetry-2"), cap: "Palm Wine and Poetry, 2023" },
  { id: "2019-bookstore-2", src: G("2019-bookstore-2"), cap: "Friends in the bookstore, 2019" },
  { id: "2024-bookchat-2", src: G("2024-bookchat-2"), cap: "After a book chat at Finding Freedom, 2024" },
  { id: "2017-panel-1", src: G("2017-panel-1"), cap: "Guests after a panel, 2017" },
  { id: "2023-bookchat-3", src: G("2023-bookchat-3"), cap: "Authors and their books, 2023" },
  { id: "2022-music-1", src: G("2022-music-1"), cap: "Music at Aké, Homecoming 2022" },
  { id: "2023-bookchat-2", src: G("2023-bookchat-2"), cap: "Three authors and their books, 2023" },
  { id: "2019-eat-the-book-2", src: G("2019-eat-the-book-2"), cap: "Lunch at Eat the Book, 2019" },
  { id: "2024-bookchat-3", src: G("2024-bookchat-3"), cap: "Book in hand after a book chat, 2024" },
  { id: "2016-school-2", src: G("2016-school-2"), cap: "A school visit, 2016" },
  { id: "2019-panel-2", src: G("2019-panel-2"), cap: "Authors with their books, 2019" },
  { id: "2023-bookstore-1", src: G("2023-bookstore-1"), cap: "The festival bookstore, 2023" },
  { id: "2018-bookchat-1", src: G("2018-bookchat-1"), cap: "A book chat at Fantastical Futures, 2018" },
  { id: "2024-bookchat-4", src: G("2024-bookchat-4"), cap: "Three authors at Finding Freedom, 2024" },
  { id: "2022-bookchat-2", src: G("2022-bookchat-2"), cap: "A book chat at Homecoming, 2022" },
  { id: "2023-volunteers-3", src: G("2023-volunteers-3"), cap: "A volunteer receives her certificate, 2023" },
  { id: "2019-school-1", src: G("2019-school-1"), cap: "A school visit, 2019" },
];

/**
 * Home partners marquee. Each logo has two files in /public/images/partners:
 * {id}.png in colour and {id}-ink.png in black, both on transparent ground.
 * `h` is the logo height in px, so round seals and wide wordmarks weigh the same;
 * `r` is the file’s width / height.
 */
export type Partner = { id: string; name: string; color: string; h: number; r: number };
export const partners: Partner[] = [
  /* Partners */
  { id: "lasg", name: "Lagos State Government", color: "#8A6A1E", h: 64, r: 1 },
  { id: "osf", name: "Open Society Foundations", color: "#1d1515", h: 36, r: 3.59 },
  { id: "sterling-bank", name: "Sterling Bank", color: "#E03A3E", h: 40, r: 3.24 },
  /* Sponsors */
  { id: "annoying-logo", name: "Annoying Logo", color: "#26406E", h: 40, r: 3.51 },
  { id: "asfs", name: "African Speculative Fiction Society", color: "#9B1C1C", h: 40, r: 3.23 },
  { id: "british-council-supported", name: "British Council", color: "#23356B", h: 46, r: 1.93 },
  { id: "caine-prize", name: "The Caine Prize", color: "#1C1B3A", h: 50, r: 1.87 },
  { id: "sycamore", name: "Sycamore", color: "#0F3346", h: 38, r: 3.67 },
  { id: "us-mission", name: "U.S. Mission Nigeria", color: "#1F3A6E", h: 58, r: 1.39 },
  /* Supporters */
  { id: "vouchrpay", name: "VouchrPay", color: "#E0612B", h: 30, r: 5.2 },
];
export const partnerLogo = (p: Partner, ink?: boolean) => `/images/partners/${p.id}${ink ? "-ink" : ""}.png`;
