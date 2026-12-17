# Aké Arts & Book Festival — website

Next.js 16 (App Router) · React 19 · built to the approved wireframe (Aké Lagos + Aké London).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks)
npm run lint
```

## Where things live

Every page has its own folder under `src/app/` holding its `page.tsx` (the
folder path is the URL). A `page.tsx` only sets the title and loads data; the
page itself is built in `src/components/features/<area>/`, one folder per
area of the site.

```
src/
├── app/                                  routes: one folder per page, URL = folder path
│   ├── layout.tsx                        fonts, preloader, site shell, stylesheets, titles
│   ├── globals.css                       home, Aké Lagos, header and footer styles
│   ├── page.tsx                          /                          Home
│   ├── lagos/
│   │   ├── page.tsx                      /lagos                     Aké Lagos overview
│   │   ├── theme/page.tsx                /lagos/theme
│   │   ├── programme/page.tsx            /lagos/programme           programme, venue, hotels
│   │   ├── guests/page.tsx               /lagos/guests
│   │   ├── whats-on/page.tsx             /lagos/whats-on
│   │   └── apply/
│   │       ├── page.tsx                  /lagos/apply
│   │       ├── volunteering/page.tsx     /lagos/apply/volunteering
│   │       └── vendors/page.tsx          /lagos/apply/vendors
│   ├── london/
│   │   ├── page.tsx                      /london                    About the day
│   │   ├── tickets/page.tsx              /london/tickets
│   │   ├── eat-the-book/page.tsx         /london/eat-the-book
│   │   ├── venue/page.tsx                /london/venue
│   │   ├── partners/page.tsx             /london/partners
│   │   └── media/ news/ about/ merch/    London copies of the shared pages: each page.tsx
│   │       shop/ cart/                   re-exports the main one, so it shows the London header
│   ├── review/
│   │   ├── page.tsx                      /review                    Aké Review, past issues
│   │   └── [year]/page.tsx               /review/2026               one issue
│   ├── media/
│   │   ├── page.tsx                      /media                     on demand, gallery, press
│   │   └── gallery/
│   │       ├── page.tsx                  /media/gallery
│   │       └── [year]/page.tsx           /media/gallery/2025
│   ├── news/
│   │   ├── page.tsx                      /news
│   │   └── [slug]/page.tsx               /news/<story>
│   ├── about/page.tsx                    /about
│   ├── merch/page.tsx                    /merch                     merch hero + collection
│   ├── shop/
│   │   ├── page.tsx                      /shop                      everything, ?cat= filters
│   │   └── [slug]/page.tsx               /shop/classic-tee          one product
│   └── cart/page.tsx                     /cart                      cart and checkout
│
├── components/
│   ├── layout/            site shell (header, menus, cart button), footer, preloader, providers
│   ├── ui/                icons, placeholder slots, forms
│   ├── shared/            pieces several pages use
│   │   ├── motion-kit.tsx         reveals, echo headline, shutters, arrow, easing
│   │   ├── page-kit.tsx           page hero, section heads, accordion, logo tiles, marquee
│   │   ├── section-dock.tsx       the floating section menu
│   │   ├── watch-news.tsx         Watch on demand + latest news (home, Media)
│   │   └── gallery-wall.tsx       photo wall and viewer (home)
│   └── features/          one folder per area of the site
│       ├── home/          louver hero, theme scroll, book covers, partner marquee
│       ├── lagos/         hero, sections (programme, guests, what's on…), sub-pages
│       ├── london/        about the day, tickets, eat the book, venue, partners
│       ├── review/        past issues, one issue, add to cart
│       ├── media/         media page, gallery, photo cloud, gallery by year
│       ├── news/          news page, story page, socials, press
│       ├── about/         about page
│       └── shop/          merch page, shop grid, product page, cart drawer and page,
│                          drawn product pictures (product-art.tsx)
│
├── lib/
│   ├── site/              all site copy and data (import "@/lib/site")
│   ├── shop/
│   │   ├── catalog.ts             products, prices, colours, sizes, delivery rates
│   │   └── cart.ts                the cart store (saved in the browser)
│   ├── social/            the social feed
│   ├── clean-url.ts       section links without "#…" in the address bar
│   └── use-scroll-lock.ts
│
└── styles/pages/          page styles, numbered, loaded in order by index.css
                           (46-shop.css: shop, cart, merch; 45-motion-perf.css: shutters)

public/images/
├── brand/  hero/  theme/  photos/  gallery/  watch/  partners/
├── books/review/          Aké Review covers, 2014–2026
├── guests/                guest headshots (cut from the programme cards)
├── venues/                festival venue and hotel photos
└── shop/                  real product photos

docs/reference/            design references (recordings and stills)
```

To change wording, edit `src/lib/site/`; components only arrange it.

## Working on content

- **Text, menus, lists:** edit `src/lib/site/` (one module per area).
- **Photos:** a slot shows a labelled placeholder until given a real image —
  `<Photo label="…" src="/images/…" />`. Assignments live in `photos` in `src/lib/site/media.ts`.
- **Forms** confirm on screen but are not connected to any service yet.
- **Shop:** products and prices are in `src/lib/shop/catalog.ts`. Payment (Paystack) is not
  connected: checkout says so and keeps the cart.
- **Sample content** (book shelf, news stories, video interviews, Ten Questions) and
  `£[price]` follow the wireframe until real content and prices are confirmed.

## Backend (planned)

The backend, database, payments and staff admin are built in phases, following
[docs/backend/README.md](docs/backend/README.md) strictly: Firebase (Firestore),
Paystack, Brevo, hosted on Vercel. Read it before starting any backend work.

## Performance rules

- No smooth-scroll libraries; scrolling is native.
- Animate only `transform` / `opacity`; prefer CSS over JS loops.
- Don't toggle classes on `<html>`/`<body>` during scroll.
