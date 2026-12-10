# Aké Arts & Book Festival — website

Next.js 16 (App Router) · React 19 · built to the approved wireframe (Aké Lagos + Aké London).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks)
npm run lint
```

## Where things live

```
src/
├── app/                              routes only: one folder per page (URL = folder path)
│   ├── layout.tsx                    fonts, preloader, site shell, stylesheets, page titles
│   ├── globals.css                   home, Aké Lagos, header and footer styles
│   ├── page.tsx                      /                       Home
│   ├── lagos/page.tsx                /lagos                  Festivals › Aké Lagos
│   ├── review/page.tsx               /review                 Aké Review
│   ├── media/page.tsx                /media                  Watch Live, on demand, gallery, press
│   ├── news/page.tsx                 /news                   stories, video, Ten Questions
│   ├── about/page.tsx                /about                  Book Buzz Foundation, partners, contact
│   └── london/                       Festivals › Aké London (blue theme + sub-bar)
│       ├── page.tsx                  /london                 About the day
│       ├── tickets/  eat-the-book/  venue/  partners/
│
├── components/
│   ├── layout/        site-shell (header, menus, London sub-bar), footer, preloader, providers
│   ├── ui/            icons, wire (placeholder slots), site-form (the site's forms)
│   ├── shared/        used by several pages
│   │   ├── motion-kit.tsx        reveals, echo headline, shutter, arrow, easing
│   │   ├── page-kit.tsx          page hero, section heads, accordion, logo tiles, marquee, fields
│   │   ├── section-dock.tsx      the floating section menu
│   │   ├── watch-news.tsx        Watch on demand player + latest news (home, Media)
│   │   └── gallery-wall.tsx      photo wall and viewer (home, Media)
│   └── features/      one folder per page, each with a *-page.tsx entry
│       ├── home/                 louver hero, theme scroll, festival books, partner marquee
│       ├── lagos/                hero, sections
│       ├── review/  media/  news/  about/
│       └── london/               london-page, tickets-page, eat-the-book-page, venue-page,
│                                 partners-page, elizabeth-line
│
├── lib/
│   ├── site/          all site copy and data, verbatim from the wireframe (import "@/lib/site")
│   │   ├── routes.ts             pages, section anchors, link helpers
│   │   ├── navigation.ts         header menu, London sub-menu, footer columns, site map
│   │   ├── content.ts            books, posts, FAQs, ticket notes
│   │   ├── media.ts              photos, videos, sessions, gallery, partner logos
│   │   ├── home.ts  lagos.ts  pages.ts
│   │   └── index.ts              re-exports the modules above
│   └── use-scroll-lock.ts
│
└── styles/pages/      inner-page styles, one file per page, loaded in order by index.css

public/images/
├── brand/       Aké and Aké London logos
├── hero/        page hero backgrounds (1672 × 941)
├── theme/       the 2026 theme artwork
├── photos/      festival photos used across pages
├── gallery/     the Media gallery and in-page photos
├── books/  partners/  watch/

docs/reference/  design references (wireframe stills, sub-menu hover recording)
```

To change wording, edit `src/lib/site/`; components only arrange it.

## Working on content

- **Text, menus, lists:** edit `src/lib/site/` (one module per area).
- **Photos:** a slot shows a labelled placeholder until given a real image —
  `<Photo label="…" src="/images/…" />`. Assignments live in `photos` in `src/lib/site/media.ts`.
- **Forms** confirm on screen but are not connected to any service yet.
- **Sample content** (book shelf, news stories, video interviews, Ten Questions) and
  `£[price]` follow the wireframe until real content and prices are confirmed.

## Performance rules

- No smooth-scroll libraries; scrolling is native.
- Animate only `transform` / `opacity`; prefer CSS over JS loops.
- Don't toggle classes on `<html>`/`<body>` during scroll.
