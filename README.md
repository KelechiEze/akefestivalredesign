# Aké Arts & Book Festival — website revamp

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Motion

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks)
npm run lint
```

## Where things live

```
src/
├── app/                         ← one folder per page (URL = folder path)
│   ├── layout.tsx               root layout: fonts, <title> template
│   ├── globals.css              brand palette, keyframes, scroll-driven parallax (.px)
│   ├── icon.png, apple-icon.png browser tab icon (Aké rings mark)
│   ├── page.tsx                 /  — the landing page
│   │
│   ├── theme/                              Festival › Theme
│   ├── festival/
│   │   ├── register/                       Festival › Register
│   │   ├── festival-venue/                 Festival › Festival Venue
│   │   ├── guests/                         Festival › Guests
│   │   ├── programme/                      Festival › Programme
│   │   ├── attending-ake/where-to-stay/    Festival › Where To Stay
│   │   ├── apply/volunteering/             Festival › Apply › Volunteering
│   │   ├── apply/vendors/                  Festival › Apply › Vendors
│   │   └── watch-live/                     "Watch Live" button
│   ├── whats-on/
│   │   ├── bookchats/                      What's On › Bookchats
│   │   ├── panel-discussions/              What's On › Panel Discussions
│   │   ├── films/                          What's On › Film
│   │   ├── poetry/                         What's On › Poetry
│   │   ├── festival-bookshop/              What's On › Bookstore
│   │   ├── music/                          What's On › Music
│   │   └── bedtime-story/                  What's On › Bedtime Story
│   ├── book-quiz/                          What's On › Book Quiz
│   ├── ake-review/covers/                  Aké Review › Covers
│   ├── media-gallery/                      Media › Gallery
│   ├── press/                              Media › Press
│   ├── press-pass/                         Media › Press Pass
│   ├── akefest-blog/                       Blog
│   └── about-the-festival/                 About Us
│       ├── partners/                       About Us › Partners
│       └── contact/                        About Us › Contact Us
│
├── components/
│   ├── home/      sections used only by the landing page
│   │   ├── hero.tsx, hero-dust.tsx
│   │   ├── editorial.tsx         Ticker, Intro, PartnersRow, WhatsOn, ThemeBlob
│   │   ├── theme-news.tsx        ThemeHeadline, NewsFeed
│   │   ├── media.tsx             FestivalBooks, Watch, Gallery
│   │   ├── experiences-strands.tsx  tickets + programme strands
│   │   └── info-newsletter.tsx   info tiles, newsletter
│   ├── layout/    site-wide pieces
│   │   ├── nav.tsx, footer.tsx
│   │   ├── chrome.tsx            preloader, page progress bar
│   │   ├── providers.tsx         app context (ready state, scrollTo, scroll lock)
│   │   └── page-placeholder.tsx  temporary body for pages not built yet
│   └── ui/        shared building blocks
│       ├── motion-kit.tsx        Reveal, MaskLines, Pill, ArrowLink, FestButton…
│       ├── icons.tsx, shapes.tsx, overlay.tsx
│
└── lib/
    ├── routes.ts    every page: path, title, and the akefestival.org page it replaces
    └── content.ts   all copy, menu, images lists — edit text here, not in components
```

## Working on a page

1. Open its folder, e.g. `src/app/whats-on/bookchats/page.tsx`.
2. Replace `<PagePlaceholder route={route} />` with the real content. Put
   components used only by that page next to it (e.g. `bookchats/_components/`).
   Folders starting with `_` never become URLs.
3. Each page's `<title>` comes from `routes.ts` via `export const metadata`.

**Adding a page:** add an entry to `src/lib/routes.ts`, create the folder under
`src/app/`, and link it from the menu in `src/lib/content.ts` (`nav`).

URLs intentionally match akefestival.org, so existing links and search results
keep working after launch.

## Performance rules (keep scrolling lag-free)

- No smooth-scroll libraries; scrolling is native.
- Scroll-linked effects are CSS scroll-driven animations (`.px` classes in
  `globals.css`), not `useScroll`.
- Animate only `transform`/`opacity`. Use 2D `translate()`, not `translate3d`.
- Don't toggle classes on `<html>`/`<body>` during scroll. Don't add `will-change` casually.
