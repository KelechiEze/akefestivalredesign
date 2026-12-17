/*
  News: Aké Festival 2026 in the press. Each story is a summary written for
  this site, with one short quote, and links to the full article on the
  publication's own site (where it belongs). Where several outlets ran the
  same piece, they are all credited. Photos are frames from Aké's own
  recordings of the session the story is about, or photos supplied by Aké.
*/
export type NewsCity = "Lagos" | "London";
export type Outlet = { name: string; url: string; author?: string };
export type PressStory = {
  slug: string;
  headline: string;
  dek: string;
  date: string;
  topic: "Festival" | "AI & writing" | "Book chats" | "Conversations" | "Honours";
  /** which festival the story belongs to (Lagos when not set) */
  city?: NewsCity;
  outlets: Outlet[];
  image: string;
  imageAlt: string;
  body: string[];
  quote?: { text: string; by: string };
  tags: string[];
  /** Aké's own recording of the session */
  yt?: string;
  /** an extra photo inside the story */
  inline?: { src: string; alt: string };
};

const frame = (id: string, n = 2) => `https://i.ytimg.com/vi/${id}/maxres${n}.jpg`;

const stories: PressStory[] = [
  {
    slug: "lola-shoneyin-fellow-royal-society-of-literature",
    city: "London",
    headline: "Lola Shoneyin elected a Fellow of the Royal Society of Literature",
    dek: "Aké's founder and festival director joins the UK's society of writers, at a ceremony in London.",
    date: "2026-07-20",
    topic: "Honours",
    outlets: [{ name: "Brittle Paper", url: "https://brittlepaper.com/2026/07/lola-shoneyin-elected-fellow-of-the-royal-society-of-literature/", author: "Blessing Uwisike" }],
    image: "/images/guests/lola-shoneyin.jpg",
    imageAlt: "Lola Shoneyin",
    body: [
      "Lola Shoneyin, poet, novelist, publisher and the founder and director of Book Buzz Foundation, which runs the Aké Arts and Book Festival, has been elected a Fellow of the Royal Society of Literature. The society was founded in 1820 and has about 800 Fellows.",
      "Shoneyin is best known for her novel The Secret Lives of Baba Segi's Wives (2010) and three volumes of poetry. She was named on Hay Festival's Africa39 list, and she also founded Ouida Books and its Lagos bookshop.",
      "At her induction at The Fable in London, she signed the society's Roll Book with a dip pen that once belonged to George Eliot. The honour comes as Aké prepares its first day in London, on Saturday 3 July 2027.",
    ],
    tags: ["Lola Shoneyin", "Royal Society of Literature", "London"],
  },
  {
    slug: "gloria-chinyere-okwu-cancer-memoir",
    headline: "How living with cancer inspired me to write my memoir – Gloria Chinyere Okwu",
    dek: "The writer and cancer advocate on turning years of violence and illness into On Close Examination.",
    date: "2026-12-11",
    topic: "Conversations",
    outlets: [
      { name: "TheNEWS", url: "https://thenewsnigeria.com.ng/2026/12/11/how-living-with-cancer-inspired-me-to-write-my-memoir-gloria-chinyere-okwu/", author: "Nehru Odeh" },
      { name: "P.M. News", url: "https://pmnewsnigeria.com/2026/12/11/why-i-turned-my-cancer-journey-into-a-memoir-gloria-chinyere-okwu/" },
    ],
    image: "/images/news/gloria-okwu-ake-2026.jpg",
    imageAlt: "Gloria Chinyere Okwu on stage at Aké Festival 2026",
    inline: { src: "/images/news/gloria-okwu-portrait.jpg", alt: "Gloria Chinyere Okwu" },
    body: [
      "Gloria Chinyere Okwu, a writer, communications specialist and cancer advocate now living with stage four cancer, told an Aké audience how her memoir On Close Examination came to be. Published by Ouida Books in 2026, it traces years of domestic violence, first in her parents' home and later in her marriage, and her long fight with cancer.",
      "She said the first nudge to write her own story came in 2009, but she did not think anyone would find it interesting. She began much later in a 60-leaf notebook, without a laptop, starting and stopping until the book finally took shape.",
      "It was her second time on the Aké stage: in 2024 she sat on a panel about cancer with Dr Olaokun Soyinka. This time she read from the memoir in a book chat with Hadiza Kere Abdulrahman on Saturday 21 November, and the reading moved the room.",
    ],
    quote: { text: "I remember it was on this same stage two years ago that I came to talk about cancer.", by: "Gloria Chinyere Okwu" },
    tags: ["On Close Examination", "Memoir", "Cancer", "Ouida Books"],
    yt: "3WpzRvlxwqc",
  },
  {
    slug: "ake-at-14-ripple-effects-of-ai-on-black-creatives",
    headline: "Aké Arts and Book Festival at 14: examining the ripple effects of AI on today's Black creatives",
    dek: "From writers accused of using AI to book chats on grief, faith and building institutions: a look back at the 14th edition.",
    date: "2026-12-08",
    topic: "AI & writing",
    outlets: [{ name: "JAY Lit", url: "https://jaylit.com/ake-book-and-art-festival-at-14-examining-the-ripple-effects-of-ai-on-todays-black-creatives/", author: "Sarah Adeyemo" }],
    image: frame("CAC4shrUliU"),
    imageAlt: "Ojoma Ochai and Tara Fela-Durotoye in a book chat at Aké 2026",
    body: [
      "JAY Lit's review of the 14th festival starts with a question facing writers everywhere: after finishing a manuscript, should they now expect to be accused of using artificial intelligence? Aké put three Black authors who lost, or nearly lost, publishing deals over AI suspicions on its stage, among them Jerry Falade.",
      "The piece also follows the book chats: Ojoma Ochai and Tara Fela-Durotoye on what it costs to build institutions in Nigeria; Nnedi Okorafor and Wole Talabi on AI and what makes us human; Fatima Bala's warm welcome; Tope Owolabi on family, faith and migration; and the applause that met Gloria Chinyere Okwu.",
      "And, of course, the ritual of buying books: nobody, it notes, should leave a book festival without one.",
    ],
    tags: ["Artificial intelligence", "Book chats", "Native Intelligence"],
    yt: "CAC4shrUliU",
  },
  {
    slug: "sexual-freedom-granta-memoir-as-festival-ends",
    headline: "Sexual freedom, Granta on Nigerian writing, a memoir on violence and cancer as Aké Festival 2026 ends",
    dek: "The closing day: Nana Darkoa Sekyiamah and Shae Primus, the Granta Nigeria issue, and Gloria Chinyere Okwu.",
    date: "2026-11-30",
    topic: "Book chats",
    outlets: [{ name: "TheArtHub", url: "https://thearthubng.com/sexual-freedom-granta-on-nigerian-writing-memoir-on-violence-and-cancer-as-ake-festival-2026-ends/", author: "Lordson Noel" }],
    image: frame("eafVkA8pSIs"),
    imageAlt: "The Granta panel on Nigerian literature at Aké 2026",
    body: [
      "TheArtHub was in a full room for the festival's last day, Saturday 21 November. Nana Darkoa Sekyiamah and Shae Primus kept returning to freedom: for Sekyiamah, the right to choose, which needs knowing first; for Primus, unlearning the shame she grew up with in church. Both read from their books and drew questions from all over the hall.",
      "Granta brought its new issue on Nigerian literature to Lagos rather than launching it only abroad. Josie Mitchell hosted Dipo Faloyin, Ngozi John and Sada Malumfashi, who talked about what they inherited as writers, from Hausa novels of the 1930s to Baldwin, and agreed that Nigerian writing is not one straight line.",
      "The day closed with Gloria Chinyere Okwu reading from On Close Examination, in conversation with Dr Hadiza Abdulrahman.",
    ],
    tags: ["Granta", "Seeking Sexual Freedom", "Touched", "On Close Examination"],
    yt: "eafVkA8pSIs",
  },
  {
    slug: "shae-primus-intimacy-and-feminine-energy",
    headline: "How women can use intimacy and feminine energy to manifest their desires — Shae Primus",
    dek: "The author of Touched on pleasure, power and healing, at her Aké book chat with Nana Darkoa Sekyiamah.",
    date: "2026-11-30",
    topic: "Conversations",
    outlets: [{ name: "TheNEWS", url: "https://thenewsnigeria.com.ng/2026/11/30/how-women-can-use-intimacy-and-feminine-energy-to-manifest-whatever-they-want-shae-primus/", author: "Nehru Odeh" }],
    image: frame("9yPCuqHNgjI"),
    imageAlt: "Shae Primus and Nana Darkoa Sekyiamah in a book chat at Aké 2026",
    body: [
      "American author, speaker and relationship expert Shae Primus read from her memoir Touched: Stories of Pleasure, Power and Awakening at a book chat on Saturday 21 November, alongside Nana Darkoa Sekyiamah and her book Seeking Sexual Freedom, with Halima Mason moderating.",
      "Primus spoke without censorship about womanhood, sexuality and healing, describing intimacy as a spiritual experience and a source of power that women have been taught to ignore. She argued that native beliefs were demonised and replaced, and that women lose a great deal of who they are as a result.",
    ],
    quote: { text: "We're not tapping into our power. We're the creators.", by: "Shae Primus" },
    tags: ["Touched", "Seeking Sexual Freedom", "Womanhood"],
    yt: "9yPCuqHNgjI",
  },
  {
    slug: "ai-bias-colonial-prejudice-western-publishing",
    headline: "AI bias and colonial prejudice in western publishing take the spotlight at Aké Festival '26",
    dek: "Jerry Falade, Marvellous Michael Anson and Osahon Ize-Iyamu on who gets accused of using AI, and who has to prove otherwise.",
    date: "2026-11-27",
    topic: "AI & writing",
    outlets: [{ name: "TheArtHub", url: "https://thearthubng.com/ai-bias-colonial-prejudice-in-western-publishing-prizes-take-spotlight-at-ake-festival-26/", author: "Godwin Okondo" }],
    image: frame("qZRvfYSBnHI"),
    imageAlt: "The panel on creative work and artificial intelligence at Aké 2026",
    body: [
      "African writers warned that accusations of AI-written work, made by self-appointed gatekeepers in the West, risk becoming one more way of questioning African intellect. If AI tools flag writing that doesn't fit their pattern, the panel asked, where does that leave Africa's native intelligence?",
      "Hosted by AI specialist Jude Umeh, the panel heard Jerry Falade recount the multimillion-dollar deal for his debut that unravelled after someone ran his manuscript through an AI detector. He questioned why the burden of proof falls so heavily on Black writers. Marvellous Michael Anson traced part of the problem to the colonial roots of English and the narrow standards writers shaped by indigenous languages are judged against.",
    ],
    quote: { text: "How many white writers have been accused of using AI?", by: "Jerry Falade" },
    tags: ["Artificial intelligence", "Publishing", "Jerry Falade"],
    yt: "qZRvfYSBnHI",
  },
  {
    slug: "igoni-barrett-rukky-brume-whyteface-it-comes-in-waves",
    headline: "Igoni Barrett and Rukky Brume talk Whyteface and It Comes in Waves at Aké Festival 2026",
    dek: "The festival's first book chat: a sequel nobody expected, and a debut about grief in a loving family.",
    date: "2026-11-27",
    topic: "Book chats",
    outlets: [
      { name: "TheArtHub", url: "https://thearthubng.com/igoni-barrett-rukky-brume-talk-whiteface-it-comes-in-waves-at-ake-festival-2026/", author: "Lordson Noel" },
      { name: "Bookartville", url: "https://bookartville.com/barrett-ignores-spoiler-alerts-and-brume-sees-charm-in-trauma-at-ake-fest-book-chat/" },
    ],
    image: frame("7cSGUN_rzWk"),
    imageAlt: "A. Igoni Barrett and Rukky Brume in a book chat at Aké 2026",
    body: [
      "In the festival's first book chat, hosted by Nnamdi Ehirim, A. Igoni Barrett talked about Whyteface, which follows the hero of Blackass four years on: a good job in Abuja, money, a townhouse, and still the feeling of only climbing more ladders. He takes a month in Europe to see the place people keep telling him he is from, and, looking the way he does, overhears what he never would have otherwise.",
      "Barrett said he came back to the character because the story wasn't finished and he needed to clear it from his subconscious. Rukky Brume spoke about her debut, It Comes in Waves, written from the isolation of losing her father: a story where the parents are not the source of trauma, told mostly in dialogue so it feels like walking into a real family's conversation.",
    ],
    tags: ["Whyteface", "It Comes in Waves", "Grief", "Book chats"],
    yt: "7cSGUN_rzWk",
  },
  {
    slug: "igoni-barrett-blackass-not-inspired-by-kafka",
    headline: "Blackass wasn't inspired by Kafka's The Metamorphosis – Igoni Barrett",
    dek: "The idea came at the 2012 Occupy Nigeria protests in Abuja, he told his Aké audience.",
    date: "2026-11-25",
    topic: "Conversations",
    outlets: [
      { name: "TheNEWS", url: "https://thenewsnigeria.com.ng/2026/11/25/blackass-wasnt-inspired-by-kafkas-the-metamorphosis-igoni-barrett/", author: "Nehru Odeh" },
      { name: "P.M. News", url: "https://pmnewsnigeria.com/2026/11/25/kafkas-metamorphosis-didnt-inspire-my-novel-blackass-igoni-barrett/" },
    ],
    image: frame("7cSGUN_rzWk", 3),
    imageAlt: "A. Igoni Barrett speaking at Aké 2026",
    body: [
      "A. Igoni Barrett says Blackass, so often compared to Kafka's The Metamorphosis in Europe and the United States, did not start with Kafka. The idea came in 2012 at the Occupy Nigeria protests in Abuja, where he met Lola Shoneyin: a young man wakes on the morning of a big job interview to find he has turned white.",
      "He wrote it in his notebook and forgot it. Three years later, looking through his ideas, he chose the most far-fetched one. Kafka, he allowed, became an important reference once he sat down to write.",
    ],
    quote: { text: "There is no time Blackass gets mentioned without Franz Kafka's The Metamorphosis getting mentioned.", by: "A. Igoni Barrett" },
    tags: ["Blackass", "Whyteface", "Kafka"],
    yt: "7cSGUN_rzWk",
  },
  {
    slug: "future-of-creative-work-with-artificial-intelligence",
    headline: "Aké 2026: What is the future of creative work with artificial intelligence?",
    dek: "From the Ife bronzes to AI detectors: an essay on why African writers are now asked to prove their humanity.",
    date: "2026-11-25",
    topic: "AI & writing",
    outlets: [{ name: "The Culture Custodian", url: "https://culturecustodian.com/ake-2026-what-is-the-future-of-creative-work-with-artificial-intelligence/", author: "Seyi Lasisi" }],
    image: frame("qZRvfYSBnHI", 3),
    imageAlt: "The audience at the AI panel, Aké 2026",
    body: [
      "Seyi Lasisi sets the AI accusations against a long history of the West refusing to credit African makers, from the Ife and Benin bronzes to Great Zimbabwe. In 2026, he argues, the same dismissal arrives as an AI allegation, as when Jerry Falade lost a reported $2 million-plus deal for his debut crime novel.",
      "Aké answered by curating sessions that asked writers to think the issue through, among them The Future of Creative Work with Artificial Intelligence, moderated by Jude Umeh.",
    ],
    tags: ["Artificial intelligence", "Essay", "Native Intelligence"],
    yt: "qZRvfYSBnHI",
  },
  {
    slug: "jerry-falade-publishing-deal-ai-allegations",
    headline: "Aké Festival: Jerry Falade revisits publishing deal controversy over AI allegations",
    dek: "His debut drew 14 publishers in the US alone. Then came the rumour that AI wrote it.",
    date: "2026-11-22",
    topic: "AI & writing",
    outlets: [{ name: "Naira Stories", url: "https://nairastories.com/ake-festival-jerry-falade-revisits-publishing-deal-controversy-over-ai-allegations/", author: "Grateful Ogunjebe" }],
    image: frame("qZRvfYSBnHI", 1),
    imageAlt: "Jerry Falade on the AI panel at Aké 2026",
    body: [
      "On the panel The Future of Creative Work with Artificial Intelligence, anchored by Jude Umeh with Marvellous Michael Anson and Osahon Ize-Iyamu, Jerry Falade described how his crime thriller Call Me, I'll Hide the Body drew around 14 publishers in the United States, more in the UK and interest from South Korea and Ukraine: 22 business days from agent to a multimillion-dollar offer.",
      "Then a journalist called about rumours, based partly on an AI detection tool he calls unreliable, that the book was AI-written. Writers' styles vary, he said; experimenting doesn't make a book machine-made. He has since noticed the same accusations made against other writers of colour.",
    ],
    quote: { text: "Imagine having to livestream your writing process just to demonstrate that you actually wrote your own work.", by: "Jerry Falade" },
    tags: ["Artificial intelligence", "Publishing", "Call Me, I'll Hide the Body"],
    yt: "qZRvfYSBnHI",
  },
  {
    slug: "writers-creatives-native-intelligence-and-artificial-intelligence",
    headline: "Aké Festival: Writers, creatives meet at the intersection of native intelligence and artificial intelligence",
    dek: "What native intelligence means, to Africans especially, in an age of AI.",
    date: "2026-11-22",
    topic: "Festival",
    outlets: [{ name: "Naira Stories", url: "https://nairastories.com/ake-festival-writers-creatives-meet-at-intersection-of-native-intelligence-and-artificial-intelligence/", author: "Grateful Ogunjebe" }],
    image: frame("hkWOIArPwGw"),
    imageAlt: "The panel Memory, Myth and the Machine at Aké 2026",
    body: [
      "Writers and creatives from Nigeria, Africa and further afield met at the Silkwood Hotel, Ikeja GRA, from 19 to 21 November to ask how native intelligence and artificial intelligence are reshaping each other. The festival was supported by Sterling Bank, the Open Society Foundations and the Lagos State Government.",
      "Lola Shoneyin said the stories drawn from native knowledge are real and have a soul. She thanked the Lagos State Government for four years of support and Sterling Bank for backing the foundation since 2017.",
    ],
    quote: { text: "Whose intelligence are we building the future on?", by: "Lola Shoneyin" },
    tags: ["Native Intelligence", "Artificial intelligence", "Lola Shoneyin"],
    yt: "hkWOIArPwGw",
  },
  {
    slug: "celebrated-african-writers-converge-in-lagos",
    headline: "Celebrated African writers converge in Lagos for Aké Festival",
    dek: "Nnedi Okorafor, Chika Unigwe, Wole Talabi and A. Igoni Barrett at the 14th edition.",
    date: "2026-11-21",
    topic: "Festival",
    outlets: [{ name: "Punch", url: "https://punchng.com/celebrated-african-writers-converge-in-lagos-for-ake-festival/", author: "Punch reporters" }],
    image: frame("TNK0x_i-VM8"),
    imageAlt: "Nnedi Okorafor and Wole Talabi in a book chat at Aké 2026",
    body: [
      "Nnedi Okorafor, Chika Unigwe, Wole Talabi and A. Igoni Barrett were among the writers in Lagos for the 14th Aké Arts and Book Festival, which asked what indigenous African knowledge means in an increasingly technology-driven world.",
    ],
    tags: ["Native Intelligence", "Nnedi Okorafor", "Chika Unigwe"],
    yt: "TNK0x_i-VM8",
  },
  {
    slug: "native-intelligence-meets-artificial-intelligence",
    headline: "Native intelligence meets artificial intelligence at Aké Festival",
    dek: "Lola Shoneyin opens the 14th edition with a question for the age of AI.",
    date: "2026-11-20",
    topic: "Festival",
    outlets: [{ name: "Tribune", url: "https://tribuneonlineng.com/native-intelligence-meets-artificial-intelligence-at-ake-festival/", author: "Kingsley Alumona" }],
    image: frame("Nv7RfcOaNNs", 3),
    imageAlt: "The welcome ceremony of Aké Festival 2026",
    body: [
      "The 14th Aké Arts and Book Festival brought writers, poets, publishers and artists to the Silkwood Hotel, Ikeja GRA, to weigh the value of African knowledge in a world that runs on technology and AI.",
      "Lola Shoneyin said knowledge carried in languages, memories, proverbs and songs has long been dismissed as folklore, though it fed modern knowledge systems, and that machines have now learnt from it without permission or pay. Dr Oreoluwa Finnih-Awokoya, for Governor Babajide Sanwo-Olu, restated Lagos's support for culture; Sterling Bank's Abubakar Suleiman urged Nigerians to invest their heritage in the future.",
    ],
    quote: { text: "Machines have learnt from our knowledge, instructions, essays and stories, often without permission or compensation.", by: "Lola Shoneyin" },
    tags: ["Native Intelligence", "Opening", "Lagos State"],
    yt: "Nv7RfcOaNNs",
  },
  {
    slug: "ake-festival-2026-opens-call-to-protect-native-intelligence",
    headline: "Aké Festival 2026 opens in Lagos with call to protect 'Native Intelligence'",
    dek: "Three days, 24 events, and a theme about who gets to define knowledge.",
    date: "2026-11-19",
    topic: "Festival",
    outlets: [{ name: "THISDAY", url: "https://www.thisdaylive.com/2026/11/19/ake-festival-2026-opens-in-lagos-with-call-to-protect-native-intelligence/", author: "Yinka Olatunbosun" }],
    image: frame("Nv7RfcOaNNs"),
    imageAlt: "The opening of Aké Festival 2026 at the Silkwood Hotel, Ikeja",
    body: [
      "Writers, poets, filmmakers and thinkers from across Africa and the diaspora opened the 14th Aké Arts and Book Festival at the Silkwood Hotel, Ikeja GRA, on Thursday 19 November. Under the theme Native Intelligence, the three days set ancestral knowledge and indigenous languages against an age shaped by AI: 24 events, including 11 book chats, six panels, film screenings and Palmwine and Poetry Night.",
      "Founder and festival director Lola Shoneyin said the theme challenges how society defines and values knowledge, and that African writers shouldn't need Western validation. She also welcomed a new Lagos State initiative giving N20,000 book grants and festival access to 100 young residents under 25.",
    ],
    quote: { text: "We are constantly in pursuit of the unsayable.", by: "Lola Shoneyin" },
    tags: ["Native Intelligence", "Opening", "Lola Shoneyin"],
    yt: "Nv7RfcOaNNs",
  },
];

/** newest first */
export const pressStories = [...stories].sort((a, b) => b.date.localeCompare(a.date));

/** ARISE TV's report on the festival (YouTube). */
export const pressVideo = {
  title: "14th edition of Aké Arts and Book Festival",
  outlet: "ARISE News",
  date: "2026-12-01",
  yt: "kvySfYJscEA",
  minutes: 2,
};

export const storyCity = (s: PressStory): NewsCity => s.city ?? "Lagos";
/** every story, or one festival's (newest first, as listed) */
export const storiesFor = (city?: NewsCity) => (city ? pressStories.filter((s) => storyCity(s) === city) : pressStories);
export const pressStory = (slug: string) => pressStories.find((s) => s.slug === slug);
export const storyHref = (s: PressStory) => `/news/${s.slug}`;
/** view-transition names: a card's photo and headline morph into the story page */
export const vtImg = (s: PressStory) => `news-img-${s.slug}`;
export const vtTitle = (s: PressStory) => `news-title-${s.slug}`;
export const fmtDate = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
