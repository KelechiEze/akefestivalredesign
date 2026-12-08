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
├── app/                          ← one folder per page (URL = folder path)
│   ├── layout.tsx                fonts (Lato), preloader, site shell, page titles
│   ├── globals.css               all site styles, ported from the wireframe
│   ├── page.tsx                  /                      Home (Lagos | London split)
│   ├── lagos/page.tsx            /lagos                 Festivals › Aké Lagos (theme, programme,
│   │                                                    guests, what's on, register, venue,
│   │                                                    get involved, past festivals)
│   ├── review/page.tsx           /review                Aké Review (issues, back copies)
│   ├── media/page.tsx            /media                 Watch Live, on demand, gallery, press
│   ├── news/page.tsx             /news                  stories, video, Ten Questions
│   ├── about/page.tsx            /about                 Book Buzz Foundation, partners, contact,
│   │                                                    privacy, site map
│   └── london/                   Festivals › Aké London (blue theme + sub-bar)
│       ├── page.tsx              /london                About the day
│       ├── tickets/              /london/tickets
│       ├── eat-the-book/         /london/eat-the-book
│       ├── venue/                /london/venue          Venue & Travel
│       └── partners/             /london/partners
│
├── components/
│   ├── layout/    site-shell.tsx (strip, header + menus, London sub-bar), footer.tsx
│   │              (newsletter), preloader.tsx, providers.tsx
│   ├── ui/        wire.tsx (photo/video slots, buttons, cards, logos, accordion,
│   │              Elizabeth line, rings), icons.tsx
│   └── features/  interactive.tsx (tabs, book shelf, news filter, back-copies order,
│                  countdown, tickets, forms), post.tsx (news rows)
│
└── lib/site.ts    routes, the approved menu, section anchors, all copy and lists,
                   and which real photo/video fills each slot
```

Section links use anchors, e.g. `/lagos#programme`, `/media#gallery`, `/about#contact`
(see `sec` in `site.ts`). London pages switch to the blue theme automatically.

Old akefestival.org URLs (e.g. `/whats-on/bookchats`, `/about-the-festival`) redirect
permanently to their new page or section — see `next.config.ts`.

## Working on content

- **Text, menus, lists:** edit `src/lib/site.ts`.
- **Photos:** a slot shows a labelled placeholder until given a real image —
  `<Photo label="…" src="/images/…" />`. Assignments live in `photos` in `site.ts`.
- **Forms** confirm on screen but are not connected to any service yet.
- **Sample content** (book shelf, news stories, video interviews, Ten Questions) and
  `£[price]` follow the wireframe until real content and prices are confirmed.

## Performance rules

- No smooth-scroll libraries; scrolling is native.
- Animate only `transform` / `opacity`; prefer CSS over JS loops.
- Don't toggle classes on `<html>`/`<body>` during scroll.
