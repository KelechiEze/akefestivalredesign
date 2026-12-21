/*
  Content for the Aké Lagos sub-pages (Theme, Programme and venue, Guests,
  Apply, Volunteering, Vendors, What's On). Wording is taken from the official
  akefestival.org pages, with festival-year details kept to what is current.
*/
import type { IconName } from "./content";
import { whatsOn } from "./content";
import { whatsOnPhotos } from "./lagos";

/* ---------- venue and where to stay (akefestival.org/festival/festival-venue, /attending-ake/where-to-stay) ---------- */
export const venue2026 = {
  name: "Silkwood Hotel Ikeja",
  address: ["261 Sobo Arobiodu Street", "Ikeja GRA, Lagos"],
  map: "https://www.google.com/maps/search/?api=1&query=Silkwood+Hotel+Ikeja+261+Sobo+Arobiodu+Street+Ikeja+GRA+Lagos",
  photo: "/images/venues/silkwood.jpg",
  intro:
    "Everyone is welcome at Ake Festival. The festival venue is in Ikeja GRA which is twelve minutes from the Murtala Mohammed International Airport. Ikeja GRA is safe with many places to eat, drink, stay and make merry. Whether you're an old hand or a rookie traveller, there are hotels in Lagos that will suit your budget. Below are some of the hotels and guest houses that are within walking distance (or a short ride) from the festival venue.",
  help: "For enquiries, or if you need a hand with securing accommodation, please send an email to office@akefestival.org. We're happy to help.",
  helpEmail: "office@akefestival.org",
};

export type Hotel = {
  name: string;
  address: string;
  distance: string;
  web?: string;
  email?: string;
  whatsapp?: string;
  /** the hotel's own photo: from its website, or (Ivy Emerald, Radisson Blu) its booking listing */
  photo?: string;
  rooms: { name: string; bed: string; price: string }[];
};
export const hotels: Hotel[] = [
  {
    name: "Ivy Emerald Hotel",
    address: "36, Ladoke Akintola Street, GRA, Ikeja, Lagos",
    distance: "400m walking distance to the festival venue",
    photo: "/images/venues/ivy-emerald.jpg",
    email: "ivyemeraldhotel@gmail.com",
    rooms: [
      { name: "Classic Room", bed: "1 Full Bed Size", price: "N95,000" },
      { name: "Superior Room", bed: "1 Queen Size Bed", price: "N110,000" },
      { name: "Deluxe Room", bed: "1 Queen Size Bed", price: "N130,000" },
    ],
  },
  {
    name: "Radisson Blu Hotel, Ikeja",
    address: "38/40 Isaac John Street, Ikeja GRA, Lagos, Nigeria.",
    distance: "500m walking distance to the festival venue",
    photo: "/images/venues/radisson.jpg",
    web: "https://www.radissonhotels.com/en-us/hotels/radisson-blu-ikeja-lagos",
    email: "reservations.ikeja@radissonblu.com",
    rooms: [
      { name: "Superior Bedroom", bed: "1 Queen Size Bed", price: "N400,000" },
      { name: "Executive Room- Lounge Access", bed: "1 Queen Size Bed", price: "N460,000" },
    ],
  },
  {
    name: "LimeRidge Signature Hotel",
    address: "30a, Ladoke Akintola Street, GRA, Ikeja, Lagos",
    distance: "550m walking distance to the festival venue",
    photo: "/images/venues/limeridge.jpg",
    web: "https://limeridgesignaturehotel.com/",
    email: "reservation@limeridgesignaturehotel.com",
    rooms: [
      { name: "Classic Room", bed: "1 Full Bed Size", price: "N95,000" },
      { name: "Executive Room", bed: "1 Full Bed Size", price: "N110,000" },
      { name: "Superior Room", bed: "1 Full Bed Size", price: "N120,000" },
    ],
  },
  {
    name: "Savoy Summerset Hotel",
    address: "43 Isaac John Street G.R.A Ikeja",
    distance: "800m walking distance to the festival venue",
    photo: "/images/venues/savoy.jpg",
    web: "https://savoysummerset.com/",
    email: "reservation@savoysummerset.com",
    rooms: [
      { name: "Standard Room", bed: "1 Full Size Bed", price: "N100,000" },
      { name: "Executive Room", bed: "1 Full Size Bed", price: "N115,000" },
    ],
  },
  {
    name: "The Classio Hotel by House J",
    address: "11 Joel Ogunnaike Street, G.R.A Ikeja",
    distance: "1.2km walking distance to the festival venue",
    whatsapp: "+234 810 040 0869",
    rooms: [
      { name: "Standard Bedroom", bed: "1 Full Size Bed", price: "N60,000" },
      { name: "Deluxe Bedroom", bed: "1 Full Size Bed", price: "N70,000" },
    ],
  },
];
/** every room includes breakfast for one guest (as listed on akefestival.org) */
export const hotelBreakfast = "Breakfast for 1 guest";

/* ---------- Apply (akefestival.org/festival/apply/…) ---------- */
export const applyPages = {
  volunteering: {
    title: "Volunteering",
    lead: "Every year, we are delighted to work with volunteers. Volunteers are a valuable component of Ake Festival and we give them an intense, immersive but fun experience. We receive about 400 applications every year.",
    status: "Applications for volunteering at Ake Arts & Book Festival 2026 are now closed.",
    photos: [
      { src: "/images/gallery/2026-volunteer-certificate.jpg", alt: "A volunteer receives her certificate of participation at Aké 2026" },
      { src: "/images/gallery/2026-hauwa-maina-prize.jpg", alt: "A volunteer wins the Hauwa Maina Prize for Poetic Storytelling at Aké 2026" },
    ],
  },
  vendors: {
    title: "Vendors",
    lead: "Are you a vendor interested in showcasing your products and services at Ake Arts and Book Festival? Complete the vendor application form to express your interest and be part of this exciting festival.",
    status: "Applications for 2026 are now closed.",
    photos: [
      { src: "/images/gallery/2026-marketplace-1.jpg", alt: "A vendor shows her jars to visitors at the Aké 2026 Marketplace" },
      { src: "/images/gallery/2026-marketplace-2.jpg", alt: "Shoppers at a Marketplace stand at Aké 2026" },
    ],
  },
};

/* ---------- What's On: one section per strand (akefestival.org/whats-on/…) ---------- */
export type Strand = { slug: string; icon: IconName; title: string; short: string; text: string[]; photo?: string };
const short = Object.fromEntries(whatsOn.map(([icon, title, body]) => [title, { icon, body }]));
const strand = (slug: string, title: string, text: string[]): Strand => ({
  slug,
  title,
  icon: short[title].icon,
  short: short[title].body,
  text,
  photo: whatsOnPhotos[short[title].icon],
});
export const strands: Strand[] = [
  strand("bookchats", "Bookchats", [
    "We pride ourselves in featuring the finest writers of African descent at Ake Festival. Our hour-long book chats are hosted by book lovers who tease out the juiciest secrets from our guest writers. From characterisation to plot, from writing style to thematic preoccupation, our book chats are lively and memorable.",
  ]),
  strand("panel-discussions", "Panel discussions", [
    "Conversations at Aké Festival are open, honest and constructive. Ake Arts & Book Festival is a safe space. We encourage our speakers to talk through uncomfortable topics and we always have brilliant moderators.",
  ]),
  strand("film", "Film", [
    "Screenings of African films, with the filmmakers where possible. Each screening is followed by a candid conversation about the film's creative journey, its social commentary, and the personal stories behind the script.",
  ]),
  strand("poetry", "Poetry", [
    "This has become the trademark Ake Festival sign-off event and a firm favourite with the audience, with guests in high spirits. After three intense days of books, mingling and chatting with creatives, guests and friends, we gather to be entertained by poets, musicians and spoken word artists, all with a cup of freshly- tapped palm wine in hand. The hall is abuzz, the mood is lively, and the poetry is moving and powerful.",
    "For us, there is no better way to bid farewell after an incredible outing.",
  ]),
  strand("bookstore", "Bookstore", [
    "Prepare to be dazzled by the array of books at the Ake Festival Bookstore.",
    "The Ake Festival bookstore stocks over 10,000 books, primarily by writers of African descent, books about Africa, and books that center black bodies and the black experience. Books authored by past Ake Festival guests are also available. We work with local and international publishers to bring you the best prices. Come and stock up for the year!",
  ]),
  strand("music", "Music", [
    "Live concerts close the festival days: a night of artistic brilliance that journeys through sound, rhythm, and emotion. Let the melodies move you, the music lift you, and the artistry remind us why we gather.",
  ]),
  strand("book-quiz", "Book quiz", ["A team quiz for readers who think they know their books."]),
  strand("bedtime-story", "Bedtime story", [
    "We invite you to unwind, relax, and lose yourself in the soothing embrace of captivating bedtime stories. In this enchanting corner, international story tellers give Ake guests and attendees special bedtime stories from their part of the world.",
  ]),
];

/* ---------- Marketplace: new, the stands at the festival ---------- */
export const marketplace = {
  slug: "marketplace",
  title: "Marketplace",
  lead: "Food, books, crafts and fashion stands at the festival.",
  kinds: ["Food", "Books", "Crafts", "Fashion"],
};
