/* The home page: louver hero slides and the 2026 theme. */
import { at, routes, sec } from "./routes";

/* ------------------------------------------------------------------ */
/* Home hero — the 8-panel louver slider                               */
/* Eyebrow and title turn with the panels; text and buttons sit on a   */
/* layer above that cross-fades.                                       */
/* ------------------------------------------------------------------ */
const L = routes.lagos;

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
  /** the line under the title (date, place), as in the wireframe */
  line?: string;
  text: string;
  ctas: { label: string; href: string }[];
};
export const heroSlides: HeroSlide[] = [
  {
    key: "lagos",
    img: "/images/hero/lagos.png",
    alt: "A woman in a purple feathered cape and cowrie collar, eyes closed, hands on her heart, against Aké red",
    pos: "60% 30%",
    eyebrow: "Aké Lagos",
    title: "Thank you, Lagos",
    echo: ["#F38A32", "#FFD27A"],
    line: "14th edition · Native Intelligence · 19 to 21 November 2026",
    text: "Three days of books, ideas, film, music and poetry. Watch the sessions you missed, and be first to hear the 2027 dates.",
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
    eyebrow: "2026 theme",
    title: "Native Intelligence",
    echo: ["#F38A32", "#E0457B"],
    text: "While the world asks what artificial intelligence can do, the 14th Aké Festival asked what human intelligence must keep protecting: deep reading, memory, indigenous knowledge and original thought.",
    ctas: [{ label: "Read about the theme", href: at(L, sec.lagos.theme) }],
  },
  {
    key: "london",
    img: "/images/hero/london.png",
    alt: "A man in a woven aso-oke robe and red coral beads, with a drawn yellow crown, against logo blue",
    pos: "70% 30%",
    eyebrow: "New · Aké London",
    title: "Aké comes to London",
    echo: ["#8FB8FF", "#F38A32"],
    line: "Saturday 3 July 2027 · Gateway House, Woolwich",
    text: "One day of African books in London: book chats, Eat the Book, the Ginjaa Bookshop and an evening of Word and Song.",
    ctas: [
      { label: "Explore Aké London", href: routes.london },
      { label: "Join the waitlist", href: at(routes.london, sec.london.waitlist) },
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
