/*
  Guest interviews for the News page: in-depth conversations recorded at the
  festival, from Aké's YouTube channel. Summaries follow Aké's own
  descriptions of each session.
*/
export type GuestInterview = {
  yt: string;
  guest: string;
  role: string;
  with: string;
  year: string;
  minutes: number;
  /** the book or project at the heart of the conversation */
  on: string;
  summary: string;
  topics: string[];
};

export const guestInterviews: GuestInterview[] = [
  {
    yt: "WZZO7fMA4bY",
    guest: "Bernardine Evaristo",
    role: "Booker Prize-winning author",
    with: "Angela Wachuka",
    year: "2025",
    minutes: 63,
    on: "Her literary journey and life",
    summary:
      "An in-depth interview exploring her rich literary journey and remarkable life: from her early challenges to her pioneering work navigating Black British identity, gender and her Nigerian roots, her trailblazing novels, her craft, her influences and her vision for storytelling and poetry.",
    topics: ["Black British identity", "Gender", "Nigerian roots", "Craft", "Poetry"],
  },
  {
    yt: "vR0J5cbLv-g",
    guest: "Abdulrazak Gurnah",
    role: "Winner of the 2021 Nobel Prize in Literature",
    with: "Kunle Ajibade",
    year: "2022",
    minutes: 55,
    on: "Afterlives",
    summary:
      "Headliner in 2021 virtually, and in person in 2022. In Afterlives we meet Ilyas, a boy stolen from his village by German colonial troops, who returns years later to find his parents gone and his sister Afiya given away, and Hamza, also back from the war, as they rebuild their lives until a new war on another continent disrupts them.",
    topics: ["Afterlives", "Colonial history", "War", "Memory"],
  },
  {
    yt: "78p4wpuzaOQ",
    guest: "Véronique Tadjo",
    role: "Writer, poet and academic; 2022 festival headliner",
    with: "Kinna Likimani",
    year: "2022",
    minutes: 52,
    on: "In the Company of Men",
    summary:
      "Her journey as a writer, focusing on In the Company of Men, winner of the Los Angeles Times Book Prize: a poignant fable drawn from real accounts of the Ebola outbreak in West Africa, on the strength and fragility of life and how we cope with a global crisis while combating fear and prejudice.",
    topics: ["Ebola", "Fable", "Fear and prejudice", "Life and Times"],
  },
  {
    yt: "E1-Kq0XWIds",
    guest: "Nnedi Okorafor",
    role: "Prize-winning author of Africanfuturism",
    with: "Mohale Mashigo",
    year: "2022",
    minutes: 54,
    on: "Broken Places & Outer Spaces",
    summary:
      "A brief departure from the genre that made her name: her early life as a college track star and budding entomologist, the scoliosis surgery that left her unable to move her legs, and how documenting it began her journey to science fiction. Plus her body of work, Africanfuturism and Africanjujuism.",
    topics: ["Memoir", "Scoliosis", "Africanfuturism", "Africanjujuism"],
  },
  {
    yt: "s9nkWSpRLjA",
    guest: "Femi Elufowoju jr",
    role: "Award-winning performer, opera and theatre director",
    with: "Ade Bantu",
    year: "2022",
    minutes: 69,
    on: "54.60 Africa: all 54 countries of the continent",
    summary:
      "Seven years ago he set out to visit each of the 54 countries on the African continent, with a book and musical in mind. Back with stories of horror and delight and encounters with angels, he recounts his adventures and life lessons in an interactive session that involves the audience in the telling.",
    topics: ["Travel", "Theatre", "Storytelling", "Pan-Africa"],
  },
  {
    yt: "jKe_iKHclhc",
    guest: "Tunde Onakoya",
    role: "Founder of Chess in Slums",
    with: "Kadaria Ahmed",
    year: "2022",
    minutes: 50,
    on: "Chess in Slums",
    summary:
      "Taking chess to deprived areas, teaching the locals and running competitions proved a surprising success. He talks about the project and what it gives society, shares stories of his many wins, and his other plans for Nigeria's youth.",
    topics: ["Chess", "Youth", "Community", "Education"],
  },
];
