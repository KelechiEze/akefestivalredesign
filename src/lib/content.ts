import { routes } from "@/lib/routes";

// Copy sourced from akefestival.org (2026 edition). Update here, not in components.

export const festival = {
  name: "Aké Arts & Book Festival",
  short: "Aké Festival",
  theme: "Native Intelligence",
  themeBlurb:
    "Native Intelligence sits at the crossroads of what we have long known and what the machine is only now learning to mimic.",
  dates: "19–21 November 2026",
  datesShort: "19–21 Nov 2026",
  city: "Lagos, Nigeria",
  edition: 14,
  creatives: 1000,
  days: 3,
  organiser: "Book Buzz Foundation",
};

/*
  Navigation — mirrors the akefestival.org menu exactly (labels, order, links).
  `anchor` = this landing page has that content, so the link scrolls there instead.
  `whatsOn` = also selects that strand in the What's On card.
*/
export type NavChild = { label: string; href: string; anchor?: string; whatsOn?: boolean; group?: string };
export type NavItem = { label: string; href: string; anchor?: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "Home", href: routes.home.path, anchor: "#top" },
  {
    label: "Festival",
    href: "#",
    children: [
      { label: "Theme", href: routes.theme.path, anchor: "#theme" },
      { label: "Register", href: routes.register.path },
      { label: "Festival Venue", href: routes.venue.path },
      { label: "Guests", href: routes.guests.path },
      { label: "Programme", href: routes.programme.path, anchor: "#strands" },
      { label: "Where To Stay", href: routes.whereToStay.path },
      { label: "Volunteering", href: routes.volunteering.path, group: "Apply" },
      { label: "Vendors", href: routes.vendors.path, group: "Apply" },
    ],
  },
  {
    label: "What's On",
    href: "#",
    children: [
      { label: "Bookchats", href: routes.bookchats.path },
      { label: "Panel Discussions", href: routes.panels.path },
      { label: "Film", href: routes.film.path },
      { label: "Poetry", href: routes.poetry.path },
      { label: "Bookstore", href: routes.bookstore.path },
      { label: "Music", href: routes.music.path },
      { label: "Book Quiz", href: routes.bookQuiz.path },
      { label: "Bedtime Story", href: routes.bedtimeStory.path },
    ].map((c) => ({ ...c, anchor: "#whats-on", whatsOn: true })),
  },
  {
    label: "Aké Review",
    href: "#",
    children: [{ label: "Covers", href: routes.covers.path }],
  },
  {
    label: "Media",
    href: "#",
    children: [
      { label: "Gallery", href: routes.gallery.path, anchor: "#gallery" },
      { label: "Press", href: routes.press.path },
      { label: "Press Pass", href: routes.pressPass.path },
    ],
  },
  { label: "Blog", href: routes.blog.path },
  {
    label: "About Us",
    href: routes.about.path,
    children: [
      { label: "Partners", href: routes.partners.path, anchor: "#partners" },
      { label: "Contact Us", href: routes.contact.path },
    ],
  },
];
export const watchLive = routes.watchLive.path;

export const socials = {
  facebook: "https://www.facebook.com/AkeFestival/",
  instagram: "https://www.instagram.com/akefestival/",
  x: "https://twitter.com/akefestival",
  youtube: "https://www.youtube.com/@AkefestivalOrg/",
};

export const news = [
  {
    tag: "Festival News",
    title: "That's a wrap — watch Aké 2026 on demand",
    body: "Three days of Native Intelligence in Lagos are done. Catch up on the bookchats, panels and performances, from Nnedi Okorafor's “Death of the Author” to Wole Talabi's “The Fist of Memory”.",
    author: "Aké Festival",
    date: "November 2026",
  },
  {
    tag: "Book Spotlight",
    title: "Whyteface by A. Igoni Barrett",
    body: "Our book spotlight turns to A. Igoni Barrett's Whyteface — one of the conversations that lit up this year's bookchat stage.",
    author: "Aké Festival",
    date: "November 2026",
  },
  {
    tag: "2026 Theme",
    title: "Native Intelligence",
    body: "Native Intelligence sits at the crossroads of what we have long known and what the machine is only now learning to mimic.",
    author: "Book Buzz Foundation",
    date: "July 2026",
  },
];

export const experiences = [
  {
    key: "ticket",
    title: "Tickets",
    price: "₦20,000",
    body: "Includes the Festival Guide, the Aké Review 2026 edition, an ID card & lanyard and access to every event. Venue tickets ₦25,000.",
    cta: "Get Tickets",
    color: "var(--ake-red)",
  },
  {
    key: "green",
    title: "Green Room",
    price: "₦200,000",
    body: "Only ten spaces. Spend the festival close to the guests, with the full ticket experience and the comfort of the Green Room.",
    cta: "Join the Green Room",
    color: "var(--ake-orange)",
  },
  {
    key: "volunteer",
    title: "Volunteer",
    price: "Join the crew",
    body: "Be part of the team that brings together over 1,000 writers, poets, musicians, actors, filmmakers, artists and thinkers.",
    cta: "Apply to Volunteer",
    color: "var(--ake-ochre)",
  },
] as const;

export const strands = [
  {
    title: "Bookchats",
    items: [
      "A. Igoni Barrett",
      "Nnedi Okorafor",
      "Wole Talabi",
      "Nana Darkoa Sekyiamah",
      "Shae Primus",
      "Jowhor Ile",
      "Philip B. Williams",
    ],
    cta: "See the Bookchats",
  },
  {
    title: "Panel Discussions",
    items: [
      "Heroes of Our Own: Nigerian Comics & Animation Go Global",
      "Seeking Sexual Freedom",
      "Death of the Author",
      "Native Intelligence",
    ],
    cta: "See the Panels",
  },
  {
    title: "Music, Film & Poetry",
    items: [
      "Savy Henry",
      "Concert Night",
      "Film Screenings",
      "Poetry Performances",
      "Book Quiz",
      "Bedtime Story",
      "Bookstore & Signings",
    ],
    cta: "See What's On",
  },
];

export const tiles = [
  { key: "pin", label: "Where is it?", color: "var(--ake-red)", href: routes.venue.path },
  { key: "programme", label: "Programme", color: "var(--ake-orange)", href: routes.programme.path },
  { key: "stay", label: "Where to Stay", color: "var(--ake-ochre)", href: routes.whereToStay.path },
  { key: "review", label: "Aké Review", color: "var(--ake-ink)", href: routes.covers.path },
] as const;

// Placeholder wordmarks — swap for official partner logo files when supplied.
export const partners = [
  "Book Buzz Foundation",
  "Open Society Foundations",
  "Sterling",
  "Aké Review",
  "Book Buzz Foundation",
  "Open Society Foundations",
  "Sterling",
  "Aké Review",
];

export const footerLinks = [
  { label: "Volunteer", href: routes.volunteering.path },
  { label: "Vendors", href: routes.vendors.path },
  { label: "Press Pass", href: routes.pressPass.path },
  { label: "Partners", href: routes.partners.path },
  { label: "Contact", href: routes.contact.path },
  { label: "Gallery", href: routes.gallery.path },
];

export const contact = {
  address: "34 Ajanaku Street, Off Salvation Road, Opebi, Lagos",
  phone: "+234 818 038 9525",
};

/* ------------------------------------------------------------------ */
/* Sections mirrored from the akefestival.org homepage (verbatim copy). */
/* ------------------------------------------------------------------ */


/** The scrolling label strip under the site's nav. */
export const ticker = [
  "Book Chats",
  "Audience",
  "Book Quiz",
  "Discussions",
  "Book Store",
  "Book Signing",
  "Music",
  "Volunteer",
];

/** Homepage hero copy on akefestival.org. */
export const about = {
  eyebrow: "19–21 November, 2026 · Lagos, Nigeria",
  headline: ["Three days", "of cultural", "immersion."],
  body: "Now in its fourteenth year, Aké Arts & Book Festival has brought together over 1,000 writers, poets, musicians, actors, filmmakers, artists and thinkers to celebrate creativity, network and share stories. This year, the festival returns with a fantastic programme of events including panel discussions, book chats, poetry and music. Join us for three days of cultural immersion!",
  side: "Writers, poets, musicians, actors, filmmakers, artists and thinkers.",
  href: routes.about.path,
};

export const theme = {
  label: "2026 Theme",
  title: "Native Intelligence",
  headline: ["Long before", "the algorithm,", "there was the elder", "and the proverb."],
  paragraphs: [
    "Long before the algorithm, there was the elder and the proverb. Native Intelligence sits at the crossroads of what we have long known and what the machine is only now learning to mimic.",
    "Across the continent, artificial intelligence is reshaping how stories are told, how elections are fought, and how truth itself is reported. Yet beneath the noise, other ways of knowing persist, carried in language, in ritual, and in our communities.",
  ],
  href: routes.theme.path,
};

/** "What's On" menu on akefestival.org. Blurbs are short summaries — review with the team. */
export const whatsOn = [
  {
    title: "Bookchats",
    body: "Authors in conversation about their latest books — from A. Igoni Barrett and Nnedi Okorafor to Wole Talabi and Jowhor Ile.",
    href: routes.bookchats.path,
    image: "/images/gallery/DSC04384.jpg",
  },
  {
    title: "Panel Discussions",
    body: "Big ideas, open floor: from Nigerian comics and animation going global to seeking sexual freedom.",
    href: routes.panels.path,
    image: "/images/gallery/DSC_2830.jpg",
  },
  {
    title: "Film",
    body: "Screenings that bring African stories to the big screen.",
    href: routes.film.path,
    image: "/images/gallery/DSC_3197.jpg",
  },
  {
    title: "Poetry",
    body: "Spoken word and poetry performances that carry the festival from the page to the stage.",
    href: routes.poetry.path,
    image: "/images/gallery/IMG_8290.jpg",
  },
  {
    title: "Music",
    body: "Live sets and the festival Concert Night — this year featuring Savy Henry.",
    href: routes.music.path,
    image: "/images/watch/music_savyhenry.webp",
  },
  {
    title: "Bookstore",
    body: "The festival bookshop: browse every title on the programme and get your copy signed.",
    href: routes.bookstore.path,
    image: "/images/gallery/IMG_9128.jpg",
  },
  {
    title: "Book Quiz",
    body: "Put what you've read to the test against fellow book lovers.",
    href: routes.bookQuiz.path,
    image: "/images/gallery/IMG_8109.jpg",
  },
  {
    title: "Bedtime Story",
    body: "Stories for our youngest readers, told at the close of the day.",
    href: routes.bedtimeStory.path,
    image: "/images/gallery/DSC04191.jpg",
  },
];

export const spotlight = {
  label: "Book Spotlight",
  title: "Whyteface",
  author: "A. Igoni Barrett",
  image: "/images/Whyteface-Book-Mockup-on-Orange-Splash-1.png",
  paragraphs: [
    "Four years ago, a young man named Furo Wariboko woke up one morning in Lagos to find that he had transformed into a white man. Except for his ass. Now well established with a good job, going by Frank Whyte and living in a nicely appointed house in the capital city of Abuja, he is ready to set off on a real vacation—his first trip outside Nigeria.",
    "As Frank travels to Amsterdam, Oslo, and Milan, he finds himself, for the first time in years . . . blending in. His skin is not in the least remarkable. In Amsterdam he befriends his well-meaning but occasionally misguided Airbnb host. There he also meets a Nigerian expat living in America whom he is both delighted to see but who vexes him for reasons he can’t initially identify. In Oslo, he intervenes when a charismatic Kenyan writer is the victim of a racist taxi driver. In Milan he comes upon a woman who might be a distant relative who has survived a treacherous journey of migration. He quickly realizes that he feels most Nigerian when he is outside of Nigeria, and he begins to wonder what it might take to be treated, simply, as human.",
    "Hilarious, sharp-witted, and moving, each in turn and often all at once, A. Igoni Barrett’s Whyteface confronts the absurdities of Europe and the West’s ideas about the global south—both its xenophobic fear as well as its supposedly beneficent charity.",
  ],
  href: "https://ouidalagos.com/product/whyteface/",
  more: routes.bookstore.path,
};

/** 2026 Festival Books — covers in the order the site lists them. */
export const books: { file: string; title: string }[] = [
  ["asantewa_book", "Asantewa"],
  ["death_of_the_authorr", "Death of the Author"],
  ["grace", "Grace"],
  ["A_Womans_Body_is_a_Country", "A Woman's Body is a Country"],
  ["Heir_of_the_Shadow", "Heir of the Shadow"],
  ["sanya_oyin", "Sanya Oyin"],
  ["And_After_Many_Days_by_Jowhor_Ile", "And After Many Days"],
  ["It_Comes_In_Waves", "It Comes in Waves"],
  ["building_beyond_you", "Building Beyond You"],
  ["Leave_Your_Mes_At_Home", "Leave Your Mes at Home"],
  ["on_close_examination", "On Close Examination"],
  ["Dibi_Anitafika_Dubbin_Poetry-", "Di'bi Anitafika Dubbin Poetry"],
  ["nudi_branch", "Nudibranch"],
  ["Ours_by_Philip_B_Williams", "Ours"],
  ["iyanu", "Iyanu"],
  ["Whyteface-by-Igoni-Barrett-coverr", "Whyteface"],
  ["Where_You_Go_I_Will_Go", "Where You Go I Will Go"],
  ["Touched_cover", "Touched"],
  ["The_Fist_Of_Memory", "The Fist of Memory"],
  ["the_comfort_of_distant_stars", "The Comfort of Distant Stars"],
  ["thelieswetell", "The Lies We Tell"],
  ["Wander_like_a_queen", "Wander Like a Queen"],
  ["There_is_Goodness_Waiting_at_Home", "There is Goodness Waiting at Home"],
  ["The_World_Beyond_Digital_Rights_Management", "The World Beyond Digital Rights Management"],
  ["The_Havoc_of_Choice", "The Havoc of Choice"],
  ["The_Bone_River", "The Bone River"],
  ["firstborn_of_the_sun", "Firstborn of the Sun"],
  ["Kill_The_Poet_Save_The_World", "Kill the Poet, Save the World"],
  ["City_of_Memories", "City of Memories"],
  ["africa", "Africa"],
  ["Africa_is_not_a_Country", "Africa is Not a Country"],
  ["a_poets_attempt_freeze_time_", "A Poet's Attempt to Freeze Time"],
].map(([file, title]) => ({ file: `/images/books/${file}.png`, title }));

export const videos = [
  {
    id: "9yPCuqHNgjI",
    kind: "Book Chat",
    title: "Shae Primus ‘Touched’ and Nana Darkoa Sekyiamah ‘Seeking Sexual Freedom’",
    thumb: "/images/watch/seeking_sexual_freedom.webp",
  },
  {
    id: "c5WHll53maw",
    kind: "Panel Discussion",
    title: "Heroes Of Our Own: Nigerian Comics and Animation Go Global",
    thumb: "/images/watch/heroes_of_our_own.webp",
  },
  {
    id: "TNK0x_i-VM8",
    kind: "Book Chat",
    title: "Nnedi Okorafor ‘Death of the Author’ and Wole Talabi ‘The Fist of Memory’",
    thumb: "/images/watch/nnedi_wole_bookchat.webp",
  },
  {
    id: "OvVZQNy3X3c",
    kind: "Music",
    title: "Savy Henry",
    thumb: "/images/watch/music_savyhenry.webp",
  },
];
export const watchMore = "https://www.youtube.com/playlist?list=PLIQoT2R_0WG8";

/** "From last year" gallery. */
export const gallery = [
  "DSC_2830", "IMG_8109", "DSC04384", "IMG_8290", "DSC_3197", "IMG_9128",
  "DSC04191", "DSC_3212", "IMG_9195", "DSC_2969", "IMG_8507", "DSC04149",
  "DSC_3162", "IMG_9143", "DSC05161", "DSC_3228",
].map((f) => `/images/gallery/${f}.jpg`);
export const galleryHref = routes.gallery.path;
