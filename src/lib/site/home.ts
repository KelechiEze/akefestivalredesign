/* The home page: the split hero (Aké Lagos | Aké London) and the 2026 theme. */
import { at, routes, sec } from "./routes";

/* ------------------------------------------------------------------ */
/* Home hero: Lagos on the left in Aké red, London on the right in     */
/* logo blue. Each side has a cut-out portrait (no background) and     */
/* festival photos, tinted in its colour, that show when it opens.     */
/* Wording is the wireframe's; the title is split into its two lines.  */
/* ------------------------------------------------------------------ */
export type HeroSide = {
  key: "lagos" | "london";
  name: string;
  eyebrow: string;
  title: [string, string];
  /** date and place */
  line: string;
  text: string;
  ctas: { label: string; href: string }[];
  /** the portrait, cut out (transparent WebP) */
  cut: { src: string; alt: string; w: number; h: number };
  /** photos tinted in the side's colour (baked in), shown when the side opens */
  photos: { src: string; alt: string }[];
};

const S = "/images/hero/split";

export const heroSides: [HeroSide, HeroSide] = [
  {
    key: "lagos",
    name: "Aké Lagos",
    eyebrow: "Aké Lagos",
    title: ["Thank you,", "Lagos"],
    line: "14th edition · Native Intelligence · 19 to 21 November 2026",
    text: "Three days of books, ideas, film, music and poetry. Watch the sessions you missed, and be first to hear the 2027 dates.",
    ctas: [
      { label: "Explore Aké Lagos", href: routes.lagos },
      { label: "Watch 2026 sessions", href: routes.media },
    ],
    cut: {
      src: `${S}/lagos-cut-v2.webp`,
      alt: "A smiling woman in glasses and a yellow Native Intelligence T-shirt, one hand on a carved wooden lion",
      w: 671,
      h: 818,
    },
    photos: [
      { src: `${S}/lagos-2026-1.webp`, alt: "A busy afternoon in the festival bookstore" },
      { src: `${S}/lagos-2026-2.webp`, alt: "A reading at Palm Wine and Poetry" },
      { src: `${S}/lagos-2026-3.webp`, alt: "Panellists after The State of Verse" },
    ],
  },
  {
    key: "london",
    name: "Aké London",
    eyebrow: "New · Aké London",
    title: ["Aké comes", "to London"],
    line: "Saturday 3 July 2027 · Gateway House, Woolwich",
    text: "One day of African books in London: book chats, Eat the Book, the Ginjaa Bookshop and an evening of Word and Song.",
    ctas: [
      { label: "Explore Aké London", href: routes.london },
      { label: "Join the waitlist", href: at(routes.london, sec.london.waitlist) },
    ],
    cut: {
      src: `${S}/london-cut-v2.webp`,
      alt: "A man in a striped fila, cowrie necklace and black, seated before a woven halo with his hands on a carved elephant staff",
      w: 558,
      h: 878,
    },
    photos: [
      { src: `${S}/london-1.webp`, alt: "Joy in the foyer" },
      { src: `${S}/london-2.webp`, alt: "Three voices, one stage" },
      { src: `${S}/london-3.webp`, alt: "Smiles in the audience" },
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
