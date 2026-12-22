/*
  The festival archive: every Aké Lagos year, its recordings on the Aké
  YouTube channel (youtube.com/@AkefestivalOrg) and its photos per event type.

  The photos are still frames from the recordings themselves (YouTube's
  in-video frames), so each shows the session as it happened. Years with no
  recordings online are listed with none. Generated from the channel's
  playlists on 14 December 2026; add new years at the top.

  2016–2025 use the festival's own photos where Aké has sent them
  (public/images/gallery/<year>-<type>-<n>.jpg, sent 22 December 2026);
  the other types keep their recording frames. 2020 and 2021 were virtual, so they have no photos.
*/
export type ArchiveKind =
  | "bookchat"
  | "panel"
  | "conversation"
  | "film"
  | "poetry"
  | "music"
  | "bookstore"
  | "market"
  | "eatbook"
  | "school"
  | "volunteers"
  | "interview";
/** event types, as named in the What's On menu; Conversations to School visits have photos but no recordings */
export const archiveKinds: { key: ArchiveKind; label: string }[] = [
  { key: "bookchat", label: "Bookchats" },
  { key: "panel", label: "Panel discussions" },
  { key: "conversation", label: "Conversations" },
  { key: "film", label: "Film" },
  { key: "poetry", label: "Poetry" },
  { key: "music", label: "Music" },
  { key: "bookstore", label: "Bookstore" },
  { key: "market", label: "Marketplace" },
  { key: "eatbook", label: "Eat the Book" },
  { key: "school", label: "School visits" },
  { key: "volunteers", label: "Volunteers" },
  { key: "interview", label: "Interviews" },
];
export type Recording = { id: string; kind: ArchiveKind; title: string };
export type ArchiveYear = {
  year: string;
  theme?: string;
  playlist?: string;
  /** the year's card on Media › Gallery (else its first photo) */
  cover?: string;
  recordings: Recording[];
  /** each type's photos: the first two show on the year page, all of them open in the viewer */
  gallery: Partial<Record<ArchiveKind, string[]>>;
};
/** the festival's own photos of one event type: /images/gallery/2019-panel-1.jpg … -n.jpg */
const G = (year: string, name: string, n: number) => Array.from({ length: n }, (_, i) => `/images/gallery/${year}-${name}-${i + 1}.jpg`);
const pl = (id: string) => `https://www.youtube.com/playlist?list=${id}`;
export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
/**
  The festival's own programme card for a recording (public/images/watch/2026),
  shown as its thumbnail in Watch on demand. Recordings without one use
  YouTube's thumbnail. "There is Goodness Waiting at Home & The Lies We Tell"
  (VPTAx6mYTL0) has no card yet.
*/
const W = (n: string) => `/images/watch/2026/${n}.jpg`;
export const recordingCards: Record<string, string> = {
  "7cSGUN_rzWk": W("whyteface-it-comes-in-waves"),
  qZRvfYSBnHI: W("future-of-creative-work-ai"),
  CAC4shrUliU: W("building-beyond-you-communities"),
  aBetDfpejuQ: W("ours-where-you-go"),
  hkWOIArPwGw: W("memory-myth-machine"),
  "T4OXwUzG-00": W("how-to-build-a-library"),
  IGUj0kMiIGc: W("asantewaa-sanya"),
  "61nXmYipMyo": W("state-of-verse"),
  LuU1XfSE47I: W("mother-land-distant-stars"),
  tgT0E_T62bM: W("built-to-last"),
  z5vTN6bmg5s: W("heir-of-the-shadow-season-of-the-serpent"),
  OvVZQNy3X3c: W("savy-henry"),
  c5WHll53maw: W("heroes-of-our-own"),
  "-k8K0jh5vcQ": W("unremarkable-things-grace"),
  eafVkA8pSIs: W("granta-nigerian-literature-now"),
  "9yPCuqHNgjI": W("seeking-sexual-freedom-touched"),
  "3WpzRvlxwqc": W("on-close-examination"),
  "TNK0x_i-VM8": W("death-of-the-author-fist-of-memory"),
  wZaXDgpN1fA: W("palm-wine-and-poetry"),
};
/** a recording's thumbnail: its programme card if Aké made one, else YouTube's */
export const recThumb = (id: string) => recordingCards[id] ?? ytThumb(id);

export const archive: ArchiveYear[] = [
  {
    year: "2026",
    theme: "Native Intelligence",
    playlist: pl("PLIQoT2R_0WG8"),
    recordings: [
      { id: "TNK0x_i-VM8", kind: "bookchat", title: "Death of the Author & The Fist Of Memory" },
      { id: "3WpzRvlxwqc", kind: "bookchat", title: "On Close Examination" },
      { id: "9yPCuqHNgjI", kind: "bookchat", title: "Seeking Sexual Freedom & Touched" },
      { id: "-k8K0jh5vcQ", kind: "bookchat", title: "The Most Unremarkable Things  & Grace" },
      { id: "z5vTN6bmg5s", kind: "bookchat", title: "Season Of The Serpent & Heir of the Shadow" },
      { id: "VPTAx6mYTL0", kind: "bookchat", title: "There is Goodness Waiting at Home & The Lies We Tell" },
      { id: "LuU1XfSE47I", kind: "bookchat", title: "The Comfort of Distant Stars & Mother/Land" },
      { id: "IGUj0kMiIGc", kind: "bookchat", title: "Asantewaa Your Turn Now & Sanya" },
      { id: "aBetDfpejuQ", kind: "bookchat", title: "Ours & Where You Go, I Will Go" },
      { id: "CAC4shrUliU", kind: "bookchat", title: "Communities Networks Ecosystems: Why they fail and how to build them" },
      { id: "7cSGUN_rzWk", kind: "bookchat", title: "It Comes In Waves & Whyteface" },
      { id: "eafVkA8pSIs", kind: "panel", title: "Granta Magazine – Nigerian Literature Now" },
      { id: "c5WHll53maw", kind: "panel", title: "Heroes of Our Own: Nigerian Comics and Animation Go Global" },
      { id: "tgT0E_T62bM", kind: "panel", title: "Built to Last" },
      { id: "61nXmYipMyo", kind: "panel", title: "The State of Verse" },
      { id: "hkWOIArPwGw", kind: "panel", title: "Memory, Myth and the Machine" },
      { id: "qZRvfYSBnHI", kind: "panel", title: "The Future of Creative Work with Artificial Intelligence" },
      { id: "T4OXwUzG-00", kind: "film", title: "How to Build a Library" },
      { id: "wZaXDgpN1fA", kind: "poetry", title: "Palm Wine and Poetry" },
      { id: "OvVZQNy3X3c", kind: "music", title: "Savy Henry" },
    ],
    gallery: {
      /* 2026: the festival's own photos (public/images/gallery/2026-*), a recording frame where there is only one */
      bookchat: ["/images/gallery/2026-bookchat-death-of-the-author.jpg", "/images/gallery/2026-bookchat-caine-prize.jpg"],
      panel: ["/images/gallery/2026-panel-granta-1.jpg", "/images/gallery/2026-panel-state-of-verse-1.jpg"],
      film: ["/images/gallery/2026-film.jpg", "https://i.ytimg.com/vi/T4OXwUzG-00/maxres2.jpg"],
      poetry: ["/images/gallery/2026-palm-wine-poetry.jpg", "/images/gallery/2026-hauwa-maina-prize.jpg"],
      music: ["https://i.ytimg.com/vi/OvVZQNy3X3c/maxres2.jpg", "https://i.ytimg.com/vi/OvVZQNy3X3c/maxres3.jpg"],
    },
  },
  {
    year: "2025",
    cover: "/images/gallery/2025-bookchat-1.jpg",
    theme: "Reclaiming Truth",
    playlist: pl("PLTaabSM9NNi89dg--mFzD7v4rrSA-xojH"),
    recordings: [
      { id: "q9eoLsWXcdg", kind: "bookchat", title: "Pride and Joy & Wilderness of Mirrors" },
      { id: "PVjXJ9duBvY", kind: "bookchat", title: "Gas Light & The Crimson Vigilante" },
      { id: "L91dYrdyv2I", kind: "bookchat", title: "Tunde Onakoya, The Chess Champion" },
      { id: "XNtS44Y6rAk", kind: "bookchat", title: "Sweet Heat & Hafsatu Bebe" },
      { id: "HsZIxNRLYWU", kind: "bookchat", title: "The Bone River & Firstborn of the Sun" },
      { id: "MkQLaU9Wdi8", kind: "bookchat", title: "Mrs Kuti" },
      { id: "W_h9AxvTEdU", kind: "bookchat", title: "The Lion’s Den & Let Me Liberate You" },
      { id: "3T2IsDdAG3E", kind: "bookchat", title: "Dealing with the Dead & Congo Inc" },
      { id: "zWv7OURzFEA", kind: "panel", title: "Mainstream Media and the Loss of Trust" },
      { id: "1uT5S6ryJpo", kind: "panel", title: "Global Media and Selective Empathy" },
      { id: "dSJbedTFe-4", kind: "panel", title: "Why Speculative Fiction Matters" },
      { id: "F1Fq7XnL_pM", kind: "panel", title: "Children's Stories that Matter" },
      { id: "15umn-OjTDg", kind: "panel", title: "Whose Truth Is It Anyway?" },
      { id: "UkgsJM_C6GU", kind: "panel", title: "The Rise of Romance" },
      { id: "D--L-zIa08M", kind: "film", title: "When Nigeria Happens" },
      { id: "BkcV8UjJJ3Y", kind: "poetry", title: "Palm Wine and Poetry" },
      { id: "AGxSci_5ipY", kind: "music", title: "The Recurrence" },
      { id: "WZZO7fMA4bY", kind: "interview", title: "Bernardine Evaristo" },
    ],
    gallery: {
      bookchat: ["/images/gallery/2025-bookchat-1.jpg", "https://i.ytimg.com/vi/q9eoLsWXcdg/maxres2.jpg"],
      panel: ["https://i.ytimg.com/vi/zWv7OURzFEA/maxres2.jpg", "https://i.ytimg.com/vi/1uT5S6ryJpo/maxres2.jpg"],
      film: ["https://i.ytimg.com/vi/D--L-zIa08M/maxres2.jpg", "https://i.ytimg.com/vi/D--L-zIa08M/maxres3.jpg"],
      poetry: ["https://i.ytimg.com/vi/BkcV8UjJJ3Y/maxres2.jpg", "https://i.ytimg.com/vi/BkcV8UjJJ3Y/maxres3.jpg"],
      music: ["https://i.ytimg.com/vi/AGxSci_5ipY/maxres2.jpg", "https://i.ytimg.com/vi/AGxSci_5ipY/maxres3.jpg"],
    },
  },
  {
    year: "2024",
    cover: "/images/gallery/2024-bookchat-2.jpg",
    playlist: pl("PLTaabSM9NNi8uERAGPIO5c4tOZQu6zslO"),
    recordings: [
      { id: "Z2C-sfWkaB8", kind: "bookchat", title: "The Rest of You & An Angel’s Demise" },
      { id: "qxa5VCSdZqI", kind: "bookchat", title: "She Who Knows & The Incredible Dreams of Garba Dakaskus" },
      { id: "QUfN5AOZP-g", kind: "bookchat", title: "Broken: Not a Halal Love Story & The Bishop’s Prodigal Daughter" },
      { id: "tEHA41YeQrw", kind: "bookchat", title: "These Letters End in Tears & And Then He Sang a Lullaby" },
      { id: "XmIp_hLGU14", kind: "bookchat", title: "African Goth: The Djinn Waits a Hundred Years" },
      { id: "InXIrcmyxhQ", kind: "bookchat", title: "The Parlour Wife & The Stolen Daughter" },
      { id: "FZvLgh2Gb6M", kind: "bookchat", title: "We Were Girls Once, and Abi Dare’s sequel to The Girl with the Louding Voice" },
      { id: "2g8c2Sx9azY", kind: "bookchat", title: "The Maid and the Crocodile & The Smoke that Thunders" },
      { id: "75NK1iPEx_c", kind: "bookchat", title: "I’ll See You in Ijebu & Ugo and Sim Sim Learn about Down Syndrome" },
      { id: "7Mu6DSUCpsM", kind: "bookchat", title: "For Such A Time As This & The Brevity of Beautiful Things" },
      { id: "96-vVrgBPBg", kind: "panel", title: "Curating Black Culture" },
      { id: "JfRgyE8jgWE", kind: "panel", title: "Finding Freedom" },
      { id: "N0JQjcMr0Ug", kind: "panel", title: "Spreading the Magic of Books and Reading" },
      { id: "eCAXbBCFbAM", kind: "panel", title: "Documenting New Voices" },
      { id: "jCJLQ4pNwjQ", kind: "panel", title: "A Case for Democracy" },
      { id: "-XxY0uILRgM", kind: "panel", title: "Let the Music Move You" },
      { id: "jPRP1wQCzMk", kind: "panel", title: "Demystifying Cancer" },
      { id: "Izcq25hdF4U", kind: "film", title: "Film Screening" },
      { id: "5JaFVN3Zw2M", kind: "poetry", title: "Palm wine and Poetry" },
      { id: "YVCuOS_9CLs", kind: "music", title: "Comedy and Music" },
    ],
    gallery: {
      bookchat: G("2024", "bookchat", 4),
      panel: G("2024", "panel", 3),
      film: ["https://i.ytimg.com/vi/Izcq25hdF4U/maxres2.jpg", "https://i.ytimg.com/vi/Izcq25hdF4U/maxres3.jpg"],
      poetry: ["https://i.ytimg.com/vi/5JaFVN3Zw2M/maxres2.jpg", "https://i.ytimg.com/vi/5JaFVN3Zw2M/maxres3.jpg"],
      music: ["https://i.ytimg.com/vi/YVCuOS_9CLs/maxres2.jpg", "https://i.ytimg.com/vi/YVCuOS_9CLs/maxres3.jpg"],
    },
  },
  {
    year: "2023",
    cover: "/images/gallery/2023-bookchat-1.jpg",
    playlist: pl("PLTaabSM9NNi_dJDmBJedXFw0XO1Khwnwf"),
    recordings: [
      { id: "_5ZlTthc7s0", kind: "bookchat", title: "Beata Mairesse Umubyeyi, Hemley Boum, Edwige Dro" },
      { id: "vfOolT-zVJU", kind: "bookchat", title: "Petina Gappah, Kinna Likimani" },
      { id: "YcgDopw04Gk", kind: "bookchat", title: "Book chat" },
      { id: "oCUbTYRXKqw", kind: "bookchat", title: "Book chat" },
      { id: "dVZBWyso6wU", kind: "bookchat", title: "Book chat" },
      { id: "YRwTE0zOGr4", kind: "bookchat", title: "Book chat" },
      { id: "NM_Dn5NCubs", kind: "bookchat", title: "Book chat" },
      { id: "dFru47e0SPs", kind: "bookchat", title: "Bolu Babalola, Amyn Bawa-Allah" },
      { id: "cS96Singd9Q", kind: "bookchat", title: "Book chat" },
      { id: "abvVXM75hx0", kind: "bookchat", title: "Book chat" },
      { id: "Na2NF81HoUw", kind: "bookchat", title: "Book chat" },
      { id: "HuAOiQPiXhw", kind: "panel", title: "Using Film to Drive Narrative Change in Africa" },
      { id: "jX0Uv2rONvg", kind: "panel", title: "African Women in Publishing" },
      { id: "PjQlvrPycIo", kind: "panel", title: "The Impact of Artificial Intelligence on Africa" },
      { id: "sdK5dXf7B-k", kind: "panel", title: "Towards a Sustainable Publishing Industry in Africa" },
      { id: "-To7OJB3jO4", kind: "panel", title: "The Democratisation of Knowledge" },
      { id: "2CtUFG0oL0U", kind: "panel", title: "What’s Cooking in Nigeria’s Gender Wars" },
      { id: "jTqOfQJPbhs", kind: "panel", title: "Using Film to Drive Narrative Change in Africa" },
      { id: "5XrjomNAsTo", kind: "film", title: "BTS and Conversation | Jagun Jagun with Femi Adebayo" },
      { id: "q0owY8RsJyA", kind: "poetry", title: "Palm wine and Poetry" },
      { id: "c2NGeUVQo3k", kind: "music", title: "BANTU Plays the Classics" },
    ],
    gallery: {
      bookchat: G("2023", "bookchat", 3),
      panel: ["https://i.ytimg.com/vi/jX0Uv2rONvg/maxres2.jpg", "https://i.ytimg.com/vi/PjQlvrPycIo/maxres2.jpg"],
      film: ["https://i.ytimg.com/vi/5XrjomNAsTo/maxres2.jpg", "https://i.ytimg.com/vi/5XrjomNAsTo/maxres3.jpg"],
      music: ["https://i.ytimg.com/vi/c2NGeUVQo3k/maxres2.jpg", "https://i.ytimg.com/vi/c2NGeUVQo3k/maxres3.jpg"],
      poetry: G("2023", "poetry", 2),
      bookstore: G("2023", "bookstore", 2),
      volunteers: G("2023", "volunteers", 4),
    },
  },
  {
    year: "2022",
    cover: "/images/gallery/2022-music-1.jpg",
    theme: "Homecoming",
    playlist: pl("PLTaabSM9NNi-A4D64xISuG8vxbGr-0Pu_"),
    recordings: [
      { id: "V_JNcBI9kew", kind: "bookchat", title: "Olaokun Soyinka, Wanjiru Koinange, Ayesha Attah" },
      { id: "v-3aIqhXQhk", kind: "bookchat", title: "Kovie Biakolo, Howard French, Kojo Karam" },
      { id: "T9N9hQbHdjE", kind: "bookchat", title: "Bisi Adjapon, Zukiswa Wanner" },
      { id: "n3SsS_OgFBw", kind: "bookchat", title: "Ifedayo Agoro, Jennifer Nansubuga Makumbi" },
      { id: "SP7V2u7rOik", kind: "bookchat", title: "Omotoke Solarin-Sodara, Tendai Huchu" },
      { id: "dc7lItOdivs", kind: "bookchat", title: "Amyn Bawa-Allah, Francesca Ekwuyasi, Aiwanose Odafen" },
      { id: "oO2lKp7SBX0", kind: "bookchat", title: "Alexandra Antwi-Boasiako,  Umar Turaki, Nokuthula Mazibuko-Msimang" },
      { id: "E1-Kq0XWIds", kind: "bookchat", title: "Mohale Mashigo, Nnedi Okorafor" },
      { id: "NH8Bed7g9Ho", kind: "bookchat", title: "Kenanao Phele, Khadija Abdalla Bajaber, Leye Adenle" },
      { id: "_W6scSpOrUU", kind: "bookchat", title: "Toni Kan, Celeste Mohammed, Chimeka Garricks" },
      { id: "vR0J5cbLv-g", kind: "bookchat", title: "In Conversation With Abdulrazak Gurnah" },
      { id: "nJ5913w-IeI", kind: "panel", title: "Navigating Vulnerability In A Macho World" },
      { id: "hMSEHFClu8k", kind: "panel", title: "New Approaches To Publishing And Distribution In Africa" },
      { id: "qKxN2EdNLZM", kind: "panel", title: "Sauuti:The Making Of A Shared World Of African Science Fiction" },
      { id: "x7mIacmlSvs", kind: "panel", title: "Japa Vs Civic And Political Participation" },
      { id: "J6oE1rUlKhU", kind: "panel", title: "When The Lion Tells Its Tale:  Who Gets To Tell African Stories?" },
      { id: "AzoMqB7bCro", kind: "panel", title: "Does Africa Need A Sexual Revolution?" },
      { id: "J-swRrEFfYM", kind: "panel", title: "Art For Advancing Civic Participation" },
      { id: "Po2R17dE9h0", kind: "panel", title: "Introducing New Ya Fiction From Across Africa" },
      { id: "qWZX7EBW3wc", kind: "panel", title: "Will We See Inclusive Economic Growth In Our Lifetime?" },
      { id: "iIBTykbwi2M", kind: "panel", title: "African Feminist Identities Across Generations" },
      { id: "E1ll1QVCAe0", kind: "film", title: "The King'S Horseman" },
      { id: "8F7ly_gBpws", kind: "poetry", title: "Palm Wine & Poetry" },
      { id: "Rr69jbkkAwk", kind: "music", title: "Concert: Ade Bantu, Brymo, Adunni & Nefertiti, Ria Sean, Abeni Salawa" },
      { id: "jKe_iKHclhc", kind: "interview", title: "Chess in Slum" },
      { id: "s9nkWSpRLjA", kind: "interview", title: "FAR FROM  BEING A COUNTRY - Ade Bantu, Femi Elufowoju jr" },
      { id: "78p4wpuzaOQ", kind: "interview", title: "LIFE AND TIMES SERIES | Kinna Likimani, Veronique Tadjo" },
    ],
    gallery: {
      bookchat: G("2022", "bookchat", 2),
      interview: G("2022", "interview", 1),
      panel: G("2022", "panel", 1),
      film: ["https://i.ytimg.com/vi/E1ll1QVCAe0/maxres2.jpg", "https://i.ytimg.com/vi/E1ll1QVCAe0/maxres3.jpg"],
      poetry: G("2022", "poetry", 2),
      music: G("2022", "music", 2),
    },
  },
  {
    year: "2021",
    theme: "Generational Discordance",
    playlist: pl("PLTaabSM9NNi8tzRU6BQTjHi_GfnhxW5Fh"),
    recordings: [
      { id: "DElDP8D54f0", kind: "bookchat", title: "Formation: The Making of Nigeria from Jihad to Amalgamation" },
      { id: "31doZq-NJJg", kind: "panel", title: "Gender & Feminism" },
      { id: "oUw72pr5814", kind: "panel", title: "Wealth & Success" },
      { id: "-jAxUcAv9Nk", kind: "panel", title: "Spirituality & Religion" },
      { id: "FB9hFMznIA4", kind: "panel", title: "Politics & Activism" },
      { id: "g7bGf3Lc-C8", kind: "panel", title: "Navigating Manhood/Personhood" },
      { id: "qR9KipTRYQQ", kind: "panel", title: "Out of the Shadows" },
      { id: "KJ8YLr2u8lA", kind: "panel", title: "Love, Sex & Relationship" },
      { id: "RC8qLRurKjQ", kind: "panel", title: "Consequences of Conspiracy Theories on Healthcare in Africa" },
      { id: "UPqSDxwoKFg", kind: "panel", title: "Taking Back Africa's Stolen Treasures" },
    ],
    gallery: {
      bookchat: ["https://i.ytimg.com/vi/DElDP8D54f0/maxres2.jpg", "https://i.ytimg.com/vi/DElDP8D54f0/maxres3.jpg"],
      panel: ["https://i.ytimg.com/vi/31doZq-NJJg/maxres2.jpg", "https://i.ytimg.com/vi/oUw72pr5814/maxres2.jpg"],
    },
  },
  {
    year: "2020",
    theme: "African Time",
    playlist: pl("PLTaabSM9NNi_7Gtvc8-2qBGJOpdZSc7wH"),
    recordings: [
      { id: "60Vx3kyZG0I", kind: "bookchat", title: "Echoes Across the Niger: Historical Tales of Contemporary Events | Olanrewaju Akinsola" },
      { id: "YR-qHc_TsBQ", kind: "bookchat", title: "This Skin We’re In | Desmond Cole" },
      { id: "ufckHDjL5hs", kind: "bookchat", title: "Way of the Junglepreneur | David O. Fasanya" },
      { id: "4_KhWf1jZN4", kind: "bookchat", title: "Washington Black | Esi Edugyan" },
      { id: "m1r4s7dagPQ", kind: "bookchat", title: "Lote | Shola von Reinhold" },
      { id: "zS6tbjaWSps", kind: "bookchat", title: "That Reminds Me | Derek Owusu" },
      { id: "XkIbdUEnISo", kind: "bookchat", title: "Riot Baby | Tochi Onyebuchi" },
      { id: "RKzvUgwSTe8", kind: "bookchat", title: "Love In Colour | Bolu Babalola" },
      { id: "v-UgQYxi_6g", kind: "bookchat", title: "The Chiffon Trenches | André Leon Talley" },
      { id: "r-iVxK7Nzdw", kind: "bookchat", title: "Back to Black: Retelling Black Radicalism for the 21st Century | Kehinde Andrews" },
      { id: "fBkDDJ7oMds", kind: "bookchat", title: "Girl With the Louding Voice | Abi Dare" },
      { id: "Krt2dkN19s0", kind: "bookchat", title: "Luster | Raven Leilani" },
      { id: "epymnSZ0Qao", kind: "bookchat", title: "Loin de Douala | Max Lobe" },
      { id: "gzBXHmvgJhA", kind: "bookchat", title: "We, the Scarred | Mukoma wa Ngugi" },
      { id: "wWu2Q9H42wo", kind: "bookchat", title: "Silver Sparrow | Tayari Jones" },
      { id: "8YQqJ9Q-ssU", kind: "bookchat", title: "The Private Joys of Nnenna Maloney | Okechukwu Nzelu" },
      { id: "-xQ8UqDEsvU", kind: "bookchat", title: "Ogadinma | Ukamaka Olisakwe" },
      { id: "TinR2XlDo0M", kind: "bookchat", title: "Tous tes Enfants Dispersés | Beata U Mairesse" },
      { id: "7AXWDiYSQAE", kind: "bookchat", title: "Dictionnaire enjoué des cultures africaines | Abdourahman Waberi" },
      { id: "A4FNfxWHBQc", kind: "bookchat", title: "Out of Darkness, Shining Light | Petina Gapah" },
      { id: "s58BkCGIpUo", kind: "bookchat", title: "Hubris: A Brief  Political History of the Nigerian Army | Akintunde Akinkunmi" },
      { id: "Q1Oq_G-UACw", kind: "bookchat", title: "The Dragonfly Sea | Yvonne A. Owuor" },
      { id: "fCNQ8oi6z30", kind: "bookchat", title: "Dreams and Assorted Nightmares | Abubakar Adam Ibrahim" },
      { id: "ly2PJEsaGNw", kind: "bookchat", title: "The Shadow King | Maaza Mengiste" },
      { id: "ZNK0YKv2gP4", kind: "panel", title: "‘The Place of Faith’ in a Health Crisis" },
      { id: "au_2by3Ph1k", kind: "panel", title: "Africa's Isms: Colourism and Racism" },
      { id: "QuYZ_x0YUnI", kind: "panel", title: "The Media and Their Duty to Africa’s Youth" },
      { id: "2cj6QZmpE2c", kind: "panel", title: "Exploring the Life and Legacy of Winnie Mandela" },
      { id: "o-tCaw1V1DE", kind: "panel", title: "Harnessing Anger for Change" },
      { id: "3yW7IZzH8dQ", kind: "panel", title: "Folktales Sans Moonlight: Writing for Today’s African Children" },
      { id: "wYNdwR2JQMo", kind: "panel", title: "Why Africa Needs Feminist Giants" },
      { id: "RhSRDexBQE0", kind: "panel", title: "Experience v Energy: Filling the Vacuum of Leadership in Africa" },
      { id: "zodLoXP9Bak", kind: "panel", title: "Writing Queer, Writing Black" },
      { id: "ayIcDCQvvWI", kind: "panel", title: "How Efficiently Can Technology Solve Africa’s Problems?" },
      { id: "Sa_Hk6Z_Xjo", kind: "panel", title: "Social Media, the Truth, and the Threat of State Policing" },
      { id: "AywFl66QDw8", kind: "panel", title: "Agba Meji: Yoruba Comedy on Social Media" },
      { id: "kmQsIzk4QpI", kind: "panel", title: "When African History Meets Futurism" },
      { id: "khFueKWtAxo", kind: "panel", title: "Emerging Technologies for Development in Africa" },
      { id: "lXGOp8E7HmQ", kind: "panel", title: "Publishing while Black" },
      { id: "bSX8EV88ICI", kind: "panel", title: "A Cultural Response to Coronavirus in Africa" },
      { id: "huC6lKTtJBM", kind: "panel", title: "Building Sustainable Cultural Institutions for Africa" },
      { id: "o_ngw6ouwqs", kind: "panel", title: "“Esu is not Satan” and Other Entanglements – A New Anthology of Yoruba Deities" },
      { id: "8gVoke9BKuo", kind: "panel", title: "The Revolutionary Power of Sexual Pleasure" },
      { id: "a6HXKC3IF6Q", kind: "panel", title: "Dealing with a Post-COVID-19 Mental Health Crisis" },
      { id: "u-FkUzokKM4", kind: "panel", title: "Securing the Intellectual Property of Creative Africans" },
      { id: "IzqmQJCxoQY", kind: "panel", title: "Decolonising Africa on Feminist Time" },
      { id: "Q_XvLmkt3yE", kind: "panel", title: "Preserving Our Land for Our Children" },
      { id: "I_giw-rXdy8", kind: "panel", title: "Music to Our Ears: Chronicling Nigeria’s Music" },
      { id: "dfrwDCfFqP0", kind: "panel", title: "Teeming African Youth: New Approaches to Tackling Unemployment" },
      { id: "4Hz6hdTZUOA", kind: "panel", title: "A propos de traduction et de la circulation de nos œuvres French" },
      { id: "TLswrLNLTyQ", kind: "poetry", title: "Poetry  |  South Africa, Nigeria, Ghana, Senegal, Jamaica, UK, Uganda, and Sudan." },
      { id: "r3m75JDh5ww", kind: "music", title: "African Time" },
    ],
    gallery: {
      bookchat: ["https://i.ytimg.com/vi/60Vx3kyZG0I/sd2.jpg", "https://i.ytimg.com/vi/YR-qHc_TsBQ/sd2.jpg"],
      panel: ["https://i.ytimg.com/vi/ZNK0YKv2gP4/sd2.jpg", "https://i.ytimg.com/vi/au_2by3Ph1k/maxres2.jpg"],
      poetry: ["https://i.ytimg.com/vi/TLswrLNLTyQ/maxres2.jpg", "https://i.ytimg.com/vi/TLswrLNLTyQ/maxres3.jpg"],
      music: ["https://i.ytimg.com/vi/r3m75JDh5ww/maxres2.jpg", "https://i.ytimg.com/vi/r3m75JDh5ww/maxres3.jpg"],
    },
  },
  {
    year: "2019",
    cover: "/images/gallery/2019-bookstore-2.jpg",
    playlist: pl("PLTaabSM9NNi9BLR_4ErIKuJpZtARdWz0E"),
    recordings: [
      { id: "hh07w_kDrTM", kind: "bookchat", title: "Jumoke Verissimo" },
      { id: "pvDqfX2mPpI", kind: "bookchat", title: "Abdourahman Waberi, Leila Aboulela" },
      { id: "TI9PcwyQwzg", kind: "bookchat", title: "Temi Oh, Wole Talabi" },
      { id: "K9DRFRzrpII", kind: "bookchat", title: "Uzodinma Iweala, Thando Mgqolozana" },
      { id: "5REoUBpt8iQ", kind: "bookchat", title: "Bernadine Evaristo, Nicole Dennis-Benn" },
      { id: "H6gkvV4ftGk", kind: "bookchat", title: "Mohale Mashigo, Leye Adenle" },
      { id: "W5zQDUgPwSM", kind: "bookchat", title: "Tope Folarin, Bassey Ikpi" },
      { id: "Dhe646zJvgE", kind: "bookchat", title: "Mona Eltahawy" },
      { id: "d8o3HVOgLAM", kind: "bookchat", title: "Helon Habila" },
      { id: "FUxedHfUc7s", kind: "panel", title: "Intimacy and the Exploration of Self; New Nonfiction Writing" },
      { id: "XJpz0ueLVQI", kind: "panel", title: "Demystifying Skin" },
      { id: "ZKuXvZ_9M70", kind: "panel", title: "Fifty Years after Things Fall Apart" },
      { id: "j9yzh8zjEh8", kind: "panel", title: "The Making of a Graphic Novel" },
      { id: "eQDaBWXXsVs", kind: "panel", title: "The Changing Shape of Corporate Africa" },
      { id: "aCrlCR9O85I", kind: "panel", title: "Looking Back on Four Hundred Years Of Slavery" },
      { id: "Y74FH2ccBqE", kind: "panel", title: "Teetering on the Brink Religious Extremism in Nigeria" },
      { id: "crb38rHKO9w", kind: "panel", title: "Panel Discussion Pan Africanism, A Fantasy?" },
      { id: "_tyoVDM1Jx0", kind: "panel", title: "Scars, Body Modification & Self/Social Acceptance" },
      { id: "pZb72eOi3BA", kind: "panel", title: "Eliminating Sexual Violence in Public/Private Places" },
      { id: "ZsDz8VUs2i0", kind: "panel", title: "The Long of the Short Story" },
      { id: "CAfQGCQx7XY", kind: "panel", title: "Roots and Representation: Black Women in Film" },
      { id: "-LF-HOzyqK0", kind: "panel", title: "Yoruba; Linguistic Vehicle or Value System" },
      { id: "Pm7Z3oX7yts", kind: "panel", title: "A Ticking Time Bomb; Mental Health in Nigeria" },
      { id: "Y77ZLDy6v3E", kind: "panel", title: "Are Women Dominating African Speculative Fiction?" },
      { id: "06iGVJCML5U", kind: "panel", title: "What's Brewing in Nigeria Beverage Sector?" },
      { id: "J77OBKMQFaM", kind: "panel", title: "Historical Fiction for Today's Africa" },
      { id: "5fziJxK-LT8", kind: "poetry", title: "The Poetry Event" },
      { id: "5RE-Fxr_0Qs", kind: "music", title: "Ake Concert 2019" },
      { id: "gwk1T-ALYrs", kind: "interview", title: "Life and Times Series (Tsitsi Dangarembga)" },
    ],
    gallery: {
      bookchat: G("2019", "bookchat", 2),
      panel: G("2019", "panel", 2),
      poetry: G("2019", "poetry", 2),
      music: G("2019", "concert", 2),
      bookstore: G("2019", "bookstore", 2),
      market: G("2019", "marketplace", 1),
      eatbook: G("2019", "eat-the-book", 2),
      school: G("2019", "school", 2),
    },
  },
  {
    year: "2018",
    cover: "/images/gallery/2018-bookchat-1.jpg",
    playlist: pl("PLTaabSM9NNi_BsdalDzuW2SZRn1iuURd3"),
    recordings: [
      { id: "A3J4bP3MLuI", kind: "interview", title: "Ade Bantu" },
      { id: "LgO7SM34rgs", kind: "interview", title: "Arit Okpo" },
      { id: "_w7yY1uZFGY", kind: "interview", title: "Bisi Adjapon" },
      { id: "bZLcNinHrjQ", kind: "interview", title: "Bobo Omotayo" },
    ],
    gallery: {
      bookchat: G("2018", "bookchat", 3),
      panel: G("2018", "panel", 1),
    },
  },
  {
    year: "2017",
    cover: "/images/gallery/2017-panel-1.jpg",
    playlist: pl("PLTaabSM9NNi8Ql7hDVoQdpgwVCP4adhLk"),
    recordings: [
      { id: "4T9r008tNWo", kind: "interview", title: "Zukiswa Wanner" },
      { id: "29UkL2C53fQ", kind: "interview", title: "Yolanda Mercy" },
      { id: "vcCqGoQ4xgM", kind: "interview", title: "Tope Oshin" },
      { id: "_rfCQ-hlzTE", kind: "interview", title: "Pumla Gqola" },
      { id: "6eRt21dcnYo", kind: "interview", title: "Tom Illube" },
      { id: "mqYVnGRdNT8", kind: "interview", title: "Oreva Irri" },
      { id: "imGhaYJKAPk", kind: "interview", title: "Maimouna Jallow" },
      { id: "30_8bRCgFpE", kind: "interview", title: "Ojoma Ochai" },
      { id: "dsFVgDRK8Sw", kind: "interview", title: "Leyla Hussein" },
      { id: "aC4gk3IG6dg", kind: "interview", title: "Kikelomo Woleosho" },
      { id: "ZXai-BK1awk", kind: "interview", title: "Jessica Horn" },
      { id: "8FQe4ME05LA", kind: "interview", title: "Giles Foden" },
      { id: "C07GvoHZZrg", kind: "interview", title: "Hannah Azieb Pool" },
      { id: "3bGJ_8PRSCo", kind: "interview", title: "Femi Oyebode" },
      { id: "HcMwcNM3CKs", kind: "interview", title: "Ishmael Beah" },
      { id: "DCDMIRX8Wo8", kind: "interview", title: "Isabella Akinseye" },
      { id: "NNs1yu4U-jk", kind: "interview", title: "Ifeoma Chukwuogo" },
      { id: "0Lk8f9jwL-k", kind: "interview", title: "Henry Bassey" },
      { id: "uH_stLrGjLA", kind: "interview", title: "Esther Armah" },
      { id: "s0JT31gUQxE", kind: "interview", title: "Emmanuel Iduma" },
      { id: "Xx6CCoIB_Cs", kind: "interview", title: "Diekara Oloruntoba" },
      { id: "lVsmxxJHt64", kind: "interview", title: "Dayo Olopade" },
      { id: "0--74aVHQfM", kind: "interview", title: "Charmaine Pereira" },
      { id: "gzVW0MnXBo4", kind: "interview", title: "C J Obasi" },
      { id: "SMUzoSht8Xo", kind: "interview", title: "Amara Okolo" },
      { id: "Iv8KZLekvwM", kind: "interview", title: "Adebola Williams" },
    ],
    gallery: {
      bookchat: G("2017", "bookchat", 1),
      panel: G("2017", "panel", 1),
      music: G("2017", "music", 2),
    },
  },
  {
    year: "2016",
    cover: "/images/gallery/2016-conversation-1.jpg",
    recordings: [
      { id: "JlQ8ayE0BME", kind: "bookchat", title: "Panashe Chigumadzi and Chinelo Okparanta" },
      { id: "XinqXo9r3lo", kind: "bookchat", title: "Teju Cole and Helon Habila" },
    ],
    gallery: {
      bookchat: G("2016", "bookchat", 4),
      conversation: G("2016", "conversation", 3),
      music: G("2016", "music", 1),
      bookstore: G("2016", "bookstore", 1),
      school: G("2016", "school", 2),
    },
  },
  {
    year: "2015",
    recordings: [],
    gallery: {},
  },
  {
    year: "2014",
    recordings: [],
    gallery: {},
  },
  {
    year: "2013",
    recordings: [],
    gallery: {},
  },
];
export const archiveYear = (year: string) => archive.find((a) => a.year === year);

/**
  Media › Gallery › a year › an event: the event's own photos, by its
  recording id (e.g. "TNK0x_i-VM8": ["/images/gallery/2026/death-of-the-author-1.jpg", …]).
  Events Aké has not sent photos for yet open on numbered placeholder
  frames (EVENT_PLACEHOLDERS of them).
*/
const E = (n: string) => `/images/gallery/2026-${n}.jpg`;
export const eventPhotos: Record<string, string[]> = {
  /* 2026, matched by the books in hand and the name cards on stage */
  "TNK0x_i-VM8": [E("bookchat-death-of-the-author")],
  "3WpzRvlxwqc": [E("bookchat-on-close-examination")],
  "9yPCuqHNgjI": [E("bookchat-seeking-sexual-freedom")],
  "-k8K0jh5vcQ": [E("bookchat-grace")],
  aBetDfpejuQ: [E("bookchat-ours-where-you-go")],
  eafVkA8pSIs: [E("panel-granta-1"), E("panel-granta-2")],
  "61nXmYipMyo": [E("panel-state-of-verse-1"), E("panel-state-of-verse-2")],
  "T4OXwUzG-00": [E("film")],
  wZaXDgpN1fA: [E("palm-wine-poetry"), E("hauwa-maina-prize")],
};
/** an event type's own photos (not recording frames), opened as "All photos" on the year page */
export const allPhotosId = (year: string, kind: ArchiveKind) => `${year}-${kind}-all`;
for (const a of archive)
  for (const [kind, pics] of Object.entries(a.gallery)) {
    const own = pics.filter((src) => src.startsWith("/images/"));
    if (own.length) eventPhotos[allPhotosId(a.year, kind as ArchiveKind)] = own;
  }
export const EVENT_PLACEHOLDERS = 8;
