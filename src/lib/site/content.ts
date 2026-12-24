/* Text and lists from the approved wireframe: books, posts, FAQs, tickets. */
import type { StaticImageData } from "next/image";
import review2026 from "@/assets/review/ake-review-2026.png";

/* ------------------------------------------------------------------ */
/* Content (sample content from the wireframe, to be replaced)          */
/* ------------------------------------------------------------------ */
/** Festival books: sample covers for the layout; the kind and edition tags are placeholders until the festival list is confirmed. */
export type Book = { id: string; t: string; a: string; kind: string; f: "lagos" | "london"; bg: string; ink: string };
export const books: Book[] = [
  { id: "the-maze-runner", t: "The Maze Runner", a: "James Dashner", kind: "Novel", f: "lagos", bg: "#c5d93a", ink: "#141414" },
  { id: "half-of-a-yellow-sun", t: "Half of a Yellow Sun", a: "Chimamanda Ngozi Adichie", kind: "Novel", f: "lagos", bg: "#111111", ink: "#f5a623" },
  { id: "the-melanin-and-the-mist", t: "The Melanin and the Mist", a: "Wanjiku Maureen Gatharia Hamblin", kind: "Memoir", f: "london", bg: "#3a2a1f", ink: "#f3e6d0" },
  { id: "eden", t: "Edén", a: "Estefanía Cortés", kind: "Fiction", f: "london", bg: "#0f5560", ink: "#f2efe6" },
  { id: "the-vector", t: "The Vector", a: "Kai Sullivan", kind: "Science fiction", f: "lagos", bg: "#d0201b", ink: "#ffffff" },
  { id: "the-alchemist", t: "The Alchemist", a: "Paulo Coelho", kind: "Novel", f: "london", bg: "#6b8f2e", ink: "#ffffff" },
  { id: "the-scorch-trials", t: "The Scorch Trials", a: "James Dashner", kind: "Novel", f: "lagos", bg: "#f08a3a", ink: "#141414" },
  { id: "the-paper-ocean", t: "The Paper Ocean", a: "Daniel Cove", kind: "Novel", f: "london", bg: "#efe9dc", ink: "#1f4f86" },
  { id: "gattaca", t: "Gattaca", a: "Andrew Niccol", kind: "Science fiction", f: "lagos", bg: "#0e1116", ink: "#e9b53a" },
  { id: "wake-in-fright", t: "Wake in Fright", a: "Kenneth Cook", kind: "Novel", f: "london", bg: "#f5a623", ink: "#141414" },
  { id: "dream-trips-made-real", t: "Dream Trips Made Real", a: "Eiko Ojala", kind: "Travel", f: "lagos", bg: "#f4f4f2", ink: "#1d6fb8" },
];
export const bookCover = (b: Book) => `/images/books/hd/${b.id}.webp`;
/** A light copy for the spine’s strip of art. */
export const bookSpine = (b: Book) => `/images/books/hd/spine/${b.id}.webp`;

export type Post = {
  c: "Lagos" | "London" | "Aké Review";
  t: string;
  d: string;
  q?: boolean;
  v?: boolean;
  s?: string;
};
export const posts: Post[] = [
  { c: "Lagos", t: "Native Intelligence: looking back at Aké 2026", d: "December 2026" },
  { c: "London", t: "Aké is coming to London on 3 July 2027", d: "December 2026" },
  { c: "Aké Review", t: "Reading the new issue of Aké Review", d: "November 2026" },
  { c: "Lagos", t: "Ten books from the 2026 festival to read this holiday", d: "November 2026" },
  { c: "Lagos", q: true, t: "Ten Questions with a 2026 festival guest", d: "December 2026" },
  {
    c: "Lagos",
    v: true,
    t: "Guest interview: a 2026 festival writer on their new novel",
    d: "December 2026",
    s: "Five minutes on the book, the writing of it and what the festival audience asked.",
  },
  {
    c: "London",
    v: true,
    t: "Guest interview: why this writer is coming to Aké London",
    d: "Coming soon",
    s: "Published when the guest is confirmed. Shot on a phone or at the festival, posted on YouTube, embedded here.",
  },
];
export const newsFilters = ["All", "Lagos", "London", "Aké Review", "Video", "Ten Questions"] as const;

export const tenQuestions = [
  "What was the first book you loved?",
  "Where do you write?",
  "What started this book?",
  "Which character surprised you?",
  "What did you cut that you miss?",
  "Who do you read for courage?",
  "What does Aké mean to you?",
  "Which African writer should everyone read?",
  "What are you reading now?",
  "What is next?",
];

export type IconName = "book" | "panel" | "film" | "poem" | "shop" | "music" | "quiz" | "moon" | "plate" | "mic" | "cal";

export const whatsOn: [IconName, string, string][] = [
  ["book", "Bookchats", "Writers talk about their new books with a host and the audience."],
  ["panel", "Panel discussions", "Big questions argued out on stage, around the year’s theme."],
  ["film", "Film", "Screenings of African films, with the filmmakers where possible."],
  ["poem", "Poetry", "Readings and performance from established and new poets."],
  ["shop", "Bookstore", "The festival bookshop, with signings after sessions."],
  ["music", "Music", "Live concerts to close the festival days."],
  ["moon", "Bedtime story", "Stories read aloud for children and the young at heart."],
];

export const londonDay: [IconName, string, string][] = [
  ["book", "Book chats and panels", "Conversations with writers from Africa and the diaspora."],
  ["plate", "Eat the Book", "Chefs cook dishes from African novels, served at lunch with readings."],
  ["shop", "Ginjaa Bookshop", "African titles that are hard to find in the UK, plus signings."],
  ["mic", "Word and Song", "An evening of poetry and live music to close the day."],
];

/**
  Aké London › Tickets, exactly as Aké sent them (December 2026).
  `addOn`: Eat the Book Experience, added to an Early Bird or Full Day ticket.
*/
export const TICKETS_TITLE = "Aké Festival London 2027: Tickets";
export const TICKETS_LINE = "Saturday 3 July 2027, Gateway House, Woolwich";
export type LondonTicket = { k: string; price: number; note?: string; items: string[]; addOn?: boolean; takesAddOn?: boolean; hl?: boolean };
export const londonTickets: LondonTicket[] = [
  {
    k: "Early Bird Ticket",
    price: 50,
    note: "On sale until Sunday 31 January 2027",
    items: ["Access to all 7 speaker sessions", "Access to Word and Song Night (session 8)", "Access to the Mammy Market", "No goodie bag"],
    takesAddOn: true,
  },
  {
    k: "Full Day Ticket",
    price: 65,
    note: "On sale now, while tickets last",
    items: ["Access to all 7 speaker sessions", "Access to Word and Song Night (session 8)", "Access to the Mammy Market", "An Aké goodie bag"],
    takesAddOn: true,
    hl: true,
  },
  {
    k: "Word and Song Ticket",
    price: 30,
    items: ["Access to Word and Song Night", "Access to the Mammy Market", "Eat the Book Experience cannot be added to this ticket"],
  },
  {
    k: "Eat the Book Experience",
    price: 20,
    items: [
      "Eat dishes from the pages of African books, cooked by African chefs",
      "In the Mammy Market at Gateway House",
      "Available from 12:00 to 15:00 on 3 July 2027",
      "Can be added to the Early Bird or Full Day ticket",
      "Limited places; any remaining places sold on the day",
      "Wristband entry",
    ],
    addOn: true,
  },
];

/**
  Aké London › About the day: each part of the day in its own box. Ticket
  details are as Aké sent them (December 2026); "tickets" names the tickets
  that include it. "photo" is a photo from past Aké festivals that shows
  that part of the day (shown beside the details, changing every 5 seconds).
*/
export type LondonActivity = {
  icon: IconName;
  t: string;
  line: string;
  when?: string;
  points: string[];
  tickets: string[];
  price?: string;
  photo: { src: string; alt: string };
};
const G = "/images/gallery";
export const londonActivities: LondonActivity[] = [
  {
    icon: "panel",
    t: "Speaker sessions",
    photo: { src: `${G}/2024-panel-1.jpg`, alt: "Four writers in conversation on an Aké stage" },
    line: "Seven sessions with writers from Africa and the diaspora.",
    points: ["Access to all 7 speaker sessions", "Conversations with writers from Africa and the diaspora"],
    tickets: ["Early Bird", "Full Day"],
  },
  {
    icon: "plate",
    t: "Eat the Book Experience",
    photo: { src: `${G}/2019-eat-the-book-2.jpg`, alt: "Guests tasting dishes at Eat the Book" },
    line: "Dishes from the pages of African books, cooked by African chefs.",
    when: "12:00 to 15:00",
    price: "£20",
    points: [
      "Eat dishes from the pages of African books, cooked by African chefs",
      "In the Mammy Market at Gateway House",
      "Available from 12:00 to 15:00 on 3 July 2027",
      "Can be added to the Early Bird or Full Day ticket",
      "Limited places; any remaining places sold on the day",
      "Wristband entry",
    ],
    tickets: ["Add-on to Early Bird", "Add-on to Full Day"],
  },
  {
    icon: "shop",
    t: "The Mammy Market",
    photo: { src: `${G}/2026-marketplace-2.jpg`, alt: "Shoppers at a stall in the Aké market" },
    line: "The market at Gateway House, open with every ticket.",
    points: ["Access to the Mammy Market", "Stands for food, skincare, crafts and more", "Home of the Eat the Book Experience"],
    tickets: ["Early Bird", "Full Day", "Word and Song"],
  },
  {
    icon: "book",
    t: "Ginjaa Bookshop",
    photo: { src: `${G}/2023-bookstore-1.jpg`, alt: "A table of African books in the festival bookshop" },
    line: "African titles that are hard to find in the UK, plus signings.",
    points: ["African titles that are hard to find in the UK", "Book signings with the day's writers"],
    tickets: ["Early Bird", "Full Day", "Word and Song"],
  },
  {
    icon: "mic",
    t: "Word and Song Night",
    photo: { src: `${G}/2017-music-1.jpg`, alt: "A singer with a guitar on the Aké stage" },
    line: "Session 8: an evening of poetry and live music to close the day.",
    points: ["Access to Word and Song Night (session 8)", "An evening of poetry and live music to close the day"],
    tickets: ["Early Bird", "Full Day", "Word and Song"],
  },
];

/**
  Aké London › Programme: hidden until the programme is launched. Set
  PROGRAMME_LIVE (flags.ts) to true, fill the rows (time, activity, details)
  and put the PDF at PROGRAMME_PDF (public/files/) to show the page and its
  links again.
*/
export { PROGRAMME_LIVE } from "./flags";
export const PROGRAMME_PDF = "/files/ake-london-2027-programme.pdf";
export const londonProgramme: { time: string; activity: string; details: string }[] = [];

export const elizabethLine = [
  "Paddington",
  "Bond Street",
  "Tottenham Court Road",
  "Farringdon",
  "Liverpool Street",
  "Whitechapel",
  "Canary Wharf",
  "Custom House",
  "Woolwich",
  "Abbey Wood",
];

export const londonFaq: [string, string][] = [
  ["When will the line-up be announced?", "We will name writers as they confirm. Sign up above to hear first."],
  ["Is there an age limit?", "Age guidance will be set per session and shown on each session page."],
  ["Can I get a refund?", "Refund and transfer terms will be published here before tickets go on sale."],
  ["Is the venue accessible?", "We are confirming step-free access, seating and companion tickets with Gateway House."],
  ["I am a journalist. How do I get a press pass?", "Use the press pass form on the Press page."],
];

export const goodToKnow: [string, string][] = [
  [
    "What the ticket includes",
    "Early Bird and Full Day tickets cover all 7 speaker sessions, Word and Song Night (session 8) and the Mammy Market; Full Day adds an Aké goodie bag. The Word and Song ticket covers Word and Song Night and the Mammy Market. Eat the Book Experience is a £20 add-on to the Early Bird or Full Day ticket.",
  ],
  ["Refunds and transfers", "Terms to be set with the ticketing service before sales open."],
  ["Accessibility and companion tickets", "Details to be confirmed with the venue."],
  ["Age guidance", "Shown on each session page."],
  ["Arrival", "Doors open at 09:00. Bring your ticket on your phone."],
];

export const partnerTiers: [string, string][] = [
  ["Partner", "Four places. Our closest partners for the day."],
  ["Sponsor", "Six places. Named on a session or space."],
  ["Supporter", "Twelve places. Logo and thanks on the day."],
];

export const programmeTimes = ["10:00", "11:15", "12:30", "14:00", "15:30"];

export const reviewIssues = Array.from({ length: 13 }, (_, i) => ({ name: `Issue ${i + 1}`, year: "Year to confirm" }));
export const issueColors = ["#AD1F1F", "#60100F", "#F38A32", "#7A2E5E", "#2E5E4E", "#1F3A5F"];

/* Aké Review on Ouida Books' shop, newest first. Covers, volumes, cover
   lines, cover stories and quotes are as printed on each issue; prices as
   listed on Ouida Books (December 2026). */
export type ShelfIssue = {
  year: string;
  volume?: string;
  cover: string | StaticImageData;
  href: string;
  quote?: string;
  who?: string;
  lines?: string[];
  also?: string[];
  price: string;
};
const ouida = (y: string) => `https://ouidalagos.com/product/ake-review-${y}/`;
/* The newest cover is imported (src/assets), not served from /public: the
   build gives it a hashed file name and next/image sends only resized
   copies, so there is no plain /images/… link to the original. */
const covers: Record<string, StaticImageData> = { "2026": review2026 };
const shelfCover = (y: string): string | StaticImageData => covers[y] ?? `/images/books/review/ake-review-${y}.jpg`;
const latest = ["Festival Guide", "Ten Questions", "Reflections", "Fiction", "Poetry", "Art", "Puzzle"];
const classic = ["Interviews", "Ten Questions", "Short Fiction", "Poetry", "Art & Photography"];
export const reviewShelf: ShelfIssue[] = [
  { year: "2026", volume: "Volume XIII", lines: latest },
  { year: "2025", volume: "Volume XII", lines: latest },
  { year: "2024", volume: "Volume XI", lines: latest },
  { year: "2023", volume: "Volume X", lines: ["Festival Guide", "Ten Questions", "Interviews", "Prose", "Poetry", "Art", "Programme of Events", "Photography"] },
  {
    year: "2022",
    volume: "Volume 9",
    quote: "For me, life is stronger than death. Resilience and survival are about continuing the cycle of life.",
    who: "Interview with Véronique Tadjo",
    lines: ["Interviews", "Ten Questions", "Reflections", "Poetry", "Art & Photography"],
  },
  {
    year: "2021",
    volume: "Volume 8",
    quote: "Living among strangers to whom your alienness matters is alienating.",
    who: "Interview with Abdulrazak Gurnah",
    lines: classic,
  },
  { year: "2020", volume: "Volume 7", quote: "I simply hope my books will be read", who: "Interview with Maryse Condé", lines: classic },
  { year: "2019", volume: "Volume 6", lines: classic },
  {
    year: "2018",
    volume: "Volume 5",
    quote: "The plan was to do a definitive work on dictatorships in Africa…",
    who: "Interview with Nuruddin Farah",
    lines: classic,
  },
  { year: "2017", volume: "Volume 4", lines: classic },
  { year: "2016", volume: "Volume 3", lines: classic },
  {
    year: "2015",
    volume: "Volume 2",
    quote: "Ours Is Not Yet a Humane Society",
    who: "Interview with Niyi Osundare",
    lines: ["Interviews", "Ten Questions", "Short Fiction", "Poetry", "Art"],
    also: ["Home Is Always A Slippery Word: interview with 2015 Caine Prize winner Namwali Serpell"],
  },
  {
    year: "2014",
    quote: "Celebrating Wole Soyinka at 80",
    lines: ["Interviews", "Short Fiction", "Poetry", "Articles"],
    also: [
      "Injustice Breeds Injustice: Ken Saro-Wiwa Jr, 20 years on",
      "If There's a Glass Ceiling, Take a Hammer and Smash It! Interview with Edwige Renée Dro and Hawa Golakai",
    ],
  },
].map((i) => ({ ...i, cover: shelfCover(i.year), href: ouida(i.year), price: i.year === "2026" ? "₦25,000" : "₦20,000" }));
export const shelfIssue = (year: string) => reviewShelf.find((i) => i.year === year);

export const LONDON_DATE = "2027-07-03";
export const calendarHref =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ak%C3%A9%20Festival%20London&dates=20270703T080000Z/20270703T200000Z&location=Gateway%20House%2C%20Woolwich%2C%20London";
export const mapsHref = "https://www.google.com/maps/search/Gateway+House+Woolwich";
