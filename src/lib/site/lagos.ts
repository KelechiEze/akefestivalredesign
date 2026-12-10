/* The Aké Lagos page: programme, guests, what's on, past festivals. */
import { galleryImage as G } from "./media";
import { type IconName } from "./content";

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
    day: "Thu",
    date: "19 Nov",
    rows: [
      { time: "10:00", tbc: true },
      { time: "12:30", tbc: true },
      { time: "15:30", tbc: true },
    ],
  },
  {
    key: "fri",
    day: "Fri",
    date: "20 Nov",
    rows: [
      { time: "10:00", tbc: true },
      { time: "14:00", tbc: true },
      { time: "19:00", session: "savy-henry" },
    ],
  },
  {
    key: "sat",
    day: "Sat",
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
  { year: "2026", title: "Native Intelligence", note: "", img: "/images/theme/2026-theme.png", contain: true },
  { year: "2025", title: "Reclaiming Truth", note: "", img: G("DSC04149") },
  { year: "2013–2024", title: "Archive of themes, guests and recordings.", note: "", img: G("DSC_2969") },
];
