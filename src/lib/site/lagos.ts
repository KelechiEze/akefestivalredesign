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

/** Guests named on the 2026 programme cards, with their part in a session.
 *  `photo` is cut from that session's programme card; `book` is the title on
 *  the card; `bio` is set only where it is a matter of public record (the rest
 *  wait for Aké's guest biographies). */
export type Guest = {
  name: string;
  role: "Author" | "Host" | "Panellist" | "Performer";
  session: string;
  photo: string;
  book?: string;
  bio?: string;
  /** credit line for photos used under a licence that asks for one */
  credit?: string;
};
/* Guest photos: from akefestival.org's guests page, except Savy Henry (a frame
   from Aké's recording of his 2026 concert) and Lola Shoneyin (Wikimedia
   Commons, CC BY-SA 4.0). */
const P = (n: string) => `/images/guests/${n}.jpg`;
export const guests2026: Guest[] = [
  {
    name: "Nnedi Okorafor",
    role: "Author",
    session: "okorafor-talabi",
    photo: P("nnedi-okorafor"),
    book: "Death of the Author",
    bio: "Nigerian-American writer of Africanfuturism and Africanjujuism for children and adults, whose books include Who Fears Death and the Binti novellas. Her work has won the Hugo, Nebula and World Fantasy awards.",
  },
  {
    name: "Wole Talabi",
    role: "Author",
    session: "okorafor-talabi",
    photo: P("wole-talabi"),
    book: "The Fist of Memory",
    bio: "Nigerian engineer and writer of speculative fiction, and the author of the novel Shigidi and the Brass Head of Obalufon. He has also edited anthologies of African speculative fiction.",
  },
  {
    name: "Nana Darkoa Sekyiamah",
    role: "Author",
    session: "seeking-touched",
    photo: P("nana-darkoa-sekyiamah"),
    book: "Seeking Sexual Freedom",
    bio: "Ghanaian writer and feminist, co-founder of the blog Adventures from the Bedrooms of African Women and the author of The Sex Lives of African Women.",
  },
  { name: "Shae Primus", role: "Author", session: "seeking-touched", photo: P("shae-primus"), book: "Touched" },
  {
    name: "Roye Okupe",
    role: "Panellist",
    session: "heroes-of-our-own",
    photo: P("roye-okupe"),
    bio: "Nigerian comic book creator and founder of YouNeek Studios, whose African superhero stories include Iyanu: Child of Wonder.",
  },
  { name: "Jide Martin", role: "Panellist", session: "heroes-of-our-own", photo: P("jide-martin") },
  { name: "Olufikayo Adeola", role: "Panellist", session: "heroes-of-our-own", photo: P("olufikayo-adeola") },
  { name: "Savy Henry", role: "Performer", session: "savy-henry", photo: P("savy-henry") },
  {
    name: "Lola Shoneyin",
    role: "Host",
    session: "savy-henry",
    photo: P("lola-shoneyin"),
    credit: "Photo: Harald Krichel, CC BY-SA 4.0, via Wikimedia Commons",
    bio: "Nigerian poet and novelist, author of The Secret Lives of Baba Segi's Wives, and the founder and director of the Aké Arts and Book Festival.",
  },
  { name: "Halima Mason", role: "Host", session: "seeking-touched", photo: P("halima-mason") },
  { name: "Abdulkareem Baba-Aminu", role: "Host", session: "okorafor-talabi", photo: P("abdulkareem-baba-aminu") },
  { name: "Damilola Solesi", role: "Host", session: "heroes-of-our-own", photo: P("damilola-solesi") },
];

/** What's On: a festival photo for the strands that have one. */
export const whatsOnPhotos: Partial<Record<IconName, string>> = {
  book: G("2026-bookchat-ours-where-you-go"),
  panel: G("2026-panel-granta-2"),
  film: G("2026-film"),
  poem: G("2026-palm-wine-poetry"),
  shop: G("2026-bookstore-browsing"),
  music: G("DSC04184"),
};

/** Past festivals, newest first. */
export const pastFestivals = [
  { year: "2026", title: "Native Intelligence", note: "", img: "/images/theme/2026-theme.png", contain: true },
  { year: "2025", title: "Reclaiming Truth", note: "", img: G("DSC04149") },
  { year: "2013–2024", title: "Archive of themes, guests and recordings.", note: "", img: G("DSC_2969") },
];
