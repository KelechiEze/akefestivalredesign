# Aké website: backend, database and payments build plan

This document is the plan for turning the Aké site from a front end only into a working shop and set of forms: a database, payments, emails, a staff admin and, last, content editing for staff.

Plain-English setup guides (exact steps, and who does what) are in [docs/guides/](../guides/README.md).

**Status:** agreed; Phase 0 in progress · **Created:** 2026-12-16 · **Branch it applies to:** `main` and onward

---

## 1. Rules of the build

1. **This document is the source of truth.** The build follows it strictly. If something needs to change (a tool, a data field, the order of work), change it **here first**, add a line to the [changelog](#10-changelog), then change the code.
2. **Phases run in order.** A phase starts only when the one before it meets every exit criterion and is signed off. A phase that is *gated* (waiting on a decision from Aké) can be skipped and done later only if the phases after it don't depend on it; the doc says when that's the case.
3. **The server sets every price.** Totals, delivery fees and discounts are always worked out on the server from the catalog. A price sent by the browser is ignored.
4. **The database is reached from the server only.** Firestore is read and written with the Firebase Admin SDK in server code. Firestore security rules deny all access from browsers, with no exceptions: the admin dashboard (Phase 4) also reads through the server.
5. **Secrets live only in environment variables** (Vercel project settings, and `.env.local` on a developer's machine, which is never committed). All backend code lives in `src/server/`, and every file there starts with `import "server-only"` (the same pattern as `src/lib/social/feed.ts`), so it can't end up in the browser.
6. **Test keys until go-live.** Paystack, Stripe, Brevo and Firebase use test, sandbox or staging accounts until Phase 6.
7. **Read the Next.js docs first.** This project runs Next.js 16, which differs from older versions (see `AGENTS.md`). Before writing Server Actions, Route Handlers or caching code, read the matching guide in `node_modules/next/dist/docs/` (for example `app/getting-started/mutating-data.md`, `app/getting-started/route-handlers.md`, `app/guides/forms.md`).
8. **Only the dependencies listed in [§3](#3-architecture) are added.** Anything else goes into this document first.
9. **The front end doesn't change look.** The backend plugs into the existing pages and components. Design changes are out of scope.
10. **Everyone who sends something gets an email confirming it.** Every form, sign-up, order or request a person makes sends them a branded confirmation email (Aké / Aké London design, `src/server/email/`), as well as the staff alert where there is one. A new feature that takes someone's details isn't finished until its confirmation email exists. On the site, a form's result is always shown in a modal, never as a line of text under the form: success opens the form's "check your email" modal (`src/components/ui/form-sent-modal.tsx`), and a problem with the whole form (bot check, too many sends, server error) opens the notice modal (`src/components/ui/form-notice-modal.tsx`). Only a mistake in one field stays as a red note under that field. The admin console keeps its small inline notes.

---

## 2. Where things stand today

The site is front end only: no backend, no database, no payments.

| Area | Works today | Missing | Where it lives |
|---|---|---|---|
| Cart | Add to cart, drawer, cart page; saved in the visitor's browser (localStorage) | No orders are stored anywhere | `src/lib/shop/cart.ts` |
| Checkout | Collects contact, delivery and address; totals with delivery (Lagos ₦2,500, rest of Nigeria ₦4,500, collect free, free delivery from ₦30,000) | Pay button takes no payment and says so | `src/components/features/shop/cart-page.tsx` |
| Products & prices | Catalog with colours and sizes; Aké Review issues | Prices are placeholders, except the Classic Tee (₦10,000) and the Review issues at Ouida's prices. No stock counts. | `src/lib/shop/catalog.ts` |
| Forms (contact, vendors/stands, volunteering, waitlist, partners, newsletter) | Look and behave like forms | **Nothing is sent**: they clear and show a note | `src/components/ui/site-form.tsx`, `src/components/ui/newsletter-form.tsx` |
| Newsletter unsubscribe | Page exists | Not connected | `src/app/(site)/newsletter/unsubscribe/` |
| London tickets | Ticket picker UI | No ticketing provider chosen | `src/components/features/london/tickets-page.tsx` |
| London shop | Same shop as Lagos (re-exported) | Prices are in naira; currency for London undecided | `src/app/(site)/london/shop/` |
| News social feed | Code wired | Needs `BEHOLD_FEED_URL` / `JUICER_FEED_ID` | `src/lib/social/feed.ts` |
| Content (news, guests, programme) | All on the site | Lives in code; a developer must edit it | `src/lib/site/*.ts` |
| Old URLs | Redirect to new pages | | `next.config.ts` |

---

## 3. Architecture

```
                         ┌──────────────── Vercel ────────────────┐
 Visitor's browser ────► │ Next.js 16 site                        │
  (cart in localStorage) │  • pages (as today)                    │
                         │  • Server Actions: forms, createOrder, │
                         │    startPayment, admin actions         │
                         │  • Route Handlers: payment webhooks,   │
                         │    News RSS                            │
                         └───┬──────────────┬──────────────┬──────┘
                             │              │              │
                   Firebase Admin SDK   Paystack API     Brevo API
                             │              │              │
                ┌────────────▼───┐   ┌──────▼───────┐  ┌───▼──────────────┐
                │ Firestore      │   │ Paystack     │  │ Brevo            │
                │ Firebase Auth  │   │ (NGN)        │  │ receipts, staff  │
                │ (staff login)  │   │ Stripe (GBP, │  │ alerts, news-    │
                │ Firebase       │   │ only if      │  │ letter lists     │
                │ Storage (P7)   │   │ Option B)    │  └──────────────────┘
                └────────────────┘   └──────┬───────┘
                                            │ webhook (payment confirmed)
                                            └──► /api/paystack/webhook
```

### Stack

| Need | Choice | Notes |
|---|---|---|
| Hosting | **Vercel** | Made by the Next.js team; supports this Next 16 setup (`cacheComponents`, partial prefetching) as is |
| Database | **Firebase Firestore** | Staff can also look at data in the Firebase console |
| Admin login | **Our own server-side sign-in** | Emailed one-time code (OTP) for two allow-listed admins, sessions kept in Firestore; no Firebase in the browser (Phase 4) |
| File storage | **Firebase Storage** | Product and news images (Phase 7) |
| Payments, Nigeria | **Paystack** | Card, bank transfer, USSD; hosted payment page, so card details never reach our servers |
| Payments, London merch | **Undecided**: Paystack (NGN) or Stripe (GBP) | See Phase 5 |
| London tickets | Ticketing provider (Eventbrite, Ticket Tailor or TicketSource) | The provider takes payment; no custom code |
| Email | **Brevo** | Order receipts, staff alerts, newsletter lists, double opt-in |
| Bot check | **Cloudflare Turnstile** | Free, usually invisible "are you human" check on every public form; the token is verified on the server. No npm package: one script tag and a `fetch` to Cloudflare |

### Allowed dependencies

| Package | Used for | From phase |
|---|---|---|
| `firebase-admin` | Firestore, Auth checks, Storage from the server | 0 |
| `zod` | Validating every form and action input on the server | 1 |

Paystack, Brevo, Stripe and Turnstile are called through their REST APIs with `fetch`. No SDKs. `server-only` is provided by Next.js itself, so it isn't a separate dependency.

### Where new code goes

All backend code lives in **one folder, `src/server/`**, kept apart from the front end. Every file in it starts with `import "server-only"`, so the build fails if a page or component tries to pull it into the browser. Route Handlers must sit under `src/app/` (that's how Next.js routes URLs); they stay thin and call into `src/server/`.

```
src/server/                    backend: server-only code
  env.ts                       reads and checks the environment variables
  firebase.ts                  Admin SDK setup: db, auth, storage
  brevo.ts                     send email, add or remove contacts
  turnstile.ts                 verify the bot-check token
  rate-limit.ts                per-visitor limits for forms
  paystack.ts                  initialize and verify transactions, check signatures
  orders.ts                    order pricing, creation and status changes
  actions/                     Server Actions ("use server"): forms.ts, checkout.ts, admin.ts
src/app/api/paystack/webhook/route.ts   thin wrapper around src/server/paystack.ts
src/app/(site)/cart/confirmation/page.tsx
src/app/(site)/                every public page, under the site layout (header, preloader, footer)
src/app/(admin)/ake-console/   admin dashboard (Phase 4). Only reachable through the secret ADMIN_PATH (see Phase 4)
src/server/admin/              admin sign-in, sessions, data readers, event log, CSV (Phase 4)
firestore.rules                security rules (deny all browser access)
```

### Security measures

Security is built in from Phase 0, not added at the end. Each item says which phase brings it in.

| # | Measure | What it stops | Phase |
|---|---|---|---|
| 1 | All backend code in `src/server/` with `import "server-only"` | Secrets or database code reaching the browser | 0 |
| 2 | Firestore rules deny every browser read and write; only the server (Admin SDK) touches data | Anyone reading or changing data directly | 0 |
| 3 | Secrets only in Vercel environment variables (encrypted) and `.env.local`; separate staging and production keys; `.env*` is git-ignored | Leaked keys; a test mistake touching live data | 0 |
| 4 | Security headers on every response: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation off), `poweredByHeader: false` | Downgrade to http, clickjacking, MIME sniffing, leaking full URLs | 0 |
| 5 | Two-step verification on every account: Google (Firebase), Vercel, GitHub, Brevo, Paystack, Cloudflare | Account takeover from a stolen password | 0 (Aké and developer) |
| 6 | The Firebase service account has only the roles it needs (Firestore user, not project owner) | A leaked key doing more damage than necessary | 0 |
| 7 | Every Server Action re-checks everything: `zod` validation with length limits on every field, unknown fields dropped | Malformed or oversized input, injection | 1 |
| 8 | Cloudflare Turnstile token verified on the server for every public form and the newsletter | Automated spam and sign-up bots | 1 |
| 9 | Honeypot field plus a per-visitor rate limit (IP stored only as a salted hash) | Bots that get past Turnstile; flooding | 1 |
| 10 | Staff emails escape all user input (no raw HTML from forms) | Someone injecting links or scripts into staff emails | 1 |
| 11 | Server Actions return only a success flag and field errors, never stack traces or database data | Leaking internal details to attackers | 1 |
| 12 | Next.js built-in Server Action protection: POST only, Origin must match Host, encrypted action IDs | Cross-site request forgery | 1 (built in) |
| 13 | Content-Security-Policy: sent as `Content-Security-Policy-Report-Only` first, enforced at go-live once every third-party source (YouTube, Turnstile, social feeds, Paystack) is listed. Hash-based (SRI) rather than nonces, so pages stay static and fast | Injected scripts (XSS) | 1 (report-only), 6 (enforced) |
| 14 | Paystack webhook: signature checked, amount re-checked against the stored order, each event processed once | Forged payment confirmations | 3 |
| 15 | Admin: emailed one-time code for the two allow-listed emails; a server-side session checked in every admin page, action and route, not only in the layout | Non-admins reaching the admin | 4 |
| 17 | Admin URL is a long random secret (`ADMIN_PATH`, not in the repo), rewritten by `src/proxy.ts`; the internal path and `/admin` return 404; admin pages send `noindex`, `no-store` and `Referrer-Policy: no-referrer` | Finding, indexing or leaking the admin address | 4 |
| 18 | One-time codes: random 6 digits, only an HMAC hash stored, 10-minute expiry, single use, tied to the browser that asked (cookie), 5 tries then a 30-minute lock and an alert to both admins; any email not on `ADMIN_EMAILS` is refused ("Wrong email") and never gets a code | Guessing codes, using a stolen code elsewhere, non-admins getting in | 4 |
| 19 | Sessions and trusted devices: random tokens, only their hashes stored, `__Host-` cookies (HttpOnly, Secure, SameSite=Strict); session 8 h max, 30 min idle; device trust 30 days, bound to the browser; revocable; "sign out everywhere"; `ADMIN_LOCKDOWN=1` refuses all sign-ins | Stolen or stale sessions | 4 |
| 20 | Admin audit log (every sign-in, failure, lock, status change, stock edit, export) and an email to both admins on each new-device sign-in | Unnoticed misuse | 4 |
| 16 | `npm audit` before each phase is merged; Vercel's firewall (WAF) and attack-challenge mode available during traffic spikes | Known-vulnerable packages; floods at peak | every phase |

---

## 4. Data model (Firestore)

Money is stored as **whole naira** (integers), like the catalog. It's converted to kobo (×100) only when talking to Paystack. GBP amounts, if Option B is chosen, are stored in **pence**. Every document has `createdAt` and `updatedAt` (server timestamps).

### `orders/{orderId}`

| Field | Type | Notes |
|---|---|---|
| `reference` | string | Shown to customers and used with Paystack, e.g. `AKE-261216-7Q4K`. Also the document id (`orders/AKE-…`) |
| `status` | string | See the status flow below |
| `lines` | array | `{ productId, name, colour?, size?, qty, unitPrice }`, priced by the server |
| `subtotal` | number | |
| `delivery` | map | `{ key: "lagos" \| "nigeria" \| "uk" \| "pickup", label, price }`. Worked out by the server from deliver-or-collect and (Lagos) the address's state: Lagos State → `lagos`, any other state → `nigeria` (`deliveryFor` in `src/lib/shop/address.ts`) |
| `total` | number | `subtotal + delivery.price` |
| `currency` | string | `"NGN"` (or `"GBP"` under Option B) |
| `customer` | map | `{ name, email, phone }`; phone saved in international form (`+234…`, `+44…`) |
| `address` | map \| null | `{ line1, line2?, city, state?, postcode?, country }`. Lagos: `line2` is a landmark, `state` from the 36 states + FCT. London: UK `postcode` (checked and formatted). Null when collecting |
| `payment` | map | `{ provider, reference, channel?, paidAt? }` |
| `statusHistory` | array | `{ status, at, by }`; `by` is `"system"` or a staff email |
| `note` | string? | Staff note, e.g. "oversold: refund" |

**Status flow**

```
pending ──► paid ──► packed ──► shipped ──────────────► completed
   │          │          └────► ready_for_collection ──► completed
   │          └──► refunded
   ├──► failed      (payment declined)
   └──► cancelled   (abandoned: still pending after 24 hours)
```

### `inventory/{productId__colour__size}`

`{ productId, colour, size, stock }`. Variants with no colour or size use `-`, for example `ake-review-2024__-__-`. A product with no inventory document is treated as **not stocked** once Phase 6 is live. Before then (staging), a missing document means "available".

### `submissions/{id}`

`{ form, fields, email, status: "new" | "read" | "done", createdAt }`, where `form` is one of `contact`, `vendors`, `volunteering`, `waitlist`, `partners`. `fields` holds the validated values of that form.

### `paymentEvents/{eventId}`

One document per webhook event received (`{ provider, event, reference, receivedAt }`). Saving it is how we make sure **each event is processed only once**.

### `rateLimits/{hash}`

`{ count, windowStart }`. The hash is a one-way hash of the visitor's IP and the form name; raw IPs are never stored. Used to block form spam.

### Admin collections (Phase 4)

Only hashes of codes and tokens are stored, never the codes or tokens themselves.

| Collection | Holds |
|---|---|
| `adminChallenges/{id}` | A sign-in code request: email, code hash, expiry (10 min), attempts, used |
| `adminSessions/{tokenHash}` | A signed-in session: email, created, last seen, expiry, hashed IP and browser, rough place |
| `adminDevices/{tokenHash}` | A trusted browser (30 days): email, browser hash, created, last used, label |
| `adminLocks/{emailHash}` | A 30-minute lock after 5 wrong codes |
| `adminAudit/{id}` | What happened in the admin: who, what, when |
| `systemEvents/{id}` | What happened on the site that isn't an order or entry: spam blocked, emails that failed, webhook events ignored, cron runs |

### Added in Phase 7 (CMS)

`news`, `guests`, `programme`, `products`, `settings/shop` (delivery rates, free-delivery threshold). Their fields mirror the current TypeScript types in `src/lib/site/` and `src/lib/shop/catalog.ts`.

### Newsletter subscribers

Kept in **Brevo only** (one list each for Lagos and London; "Both" means both lists). They aren't copied into Firestore, so there's one place to unsubscribe from.

### Brevo lists for form entries

Every form also files the person into a Brevo list, in a folder per city: **Aké Lagos** (Lagos – Contact #8, Lagos Newsletter #3) and **Aké London** (London – Contact #9, London – Stands #10, London – Waitlist #5, London Newsletter #4). Contact messages go to London when the topic is "Aké London", otherwise Lagos. The full entry stays in Firestore `submissions`; Brevo holds the person, their name and their choice (`CONTACT_TOPIC`, `STAND_BUSINESS`, `STAND_CATEGORY`, `WAITLIST_INTEREST`). Only the waitlist and newsletter lists may be sent campaigns; contact and stands lists are records, not mailing lists.

---

## 5. Environment variables

Set them in Vercel (Production and Preview separately) and in `.env.local` for local development. `src/server/env.ts` checks the ones each phase needs at startup and fails loudly if any is missing.

| Variable | Phase | What it is |
|---|---|---|
| `SITE_URL` | 0 | Public URL of the site (used in Paystack return links and emails). Emails fall back to `https://akefestivalredesign.vercel.app` when it's missing or not https, so logos load |
| `FIREBASE_PROJECT_ID` | 0 | Firebase project (staging or production) |
| `FIREBASE_CLIENT_EMAIL` | 0 | Service account email |
| `FIREBASE_PRIVATE_KEY` | 0 | Service account key (newlines stored as `\n`) |
| `BREVO_API_KEY` | 1 | Brevo API key |
| `BREVO_SENDER_EMAIL` | 1 | The "from" address, on Aké's verified domain |
| `BREVO_LIST_LAGOS` / `BREVO_LIST_LONDON` | 1 | Brevo list IDs |
| `BREVO_LIST_WAITLIST`, `BREVO_LIST_LONDON_STANDS`, `BREVO_LIST_LAGOS_CONTACT`, `BREVO_LIST_LONDON_CONTACT` | 1 | Brevo lists each form files people into: **5** London – Waitlist, **10** London – Stands, **8** Lagos – Contact, **9** London – Contact ([guide 13](../guides/13-where-form-entries-go.md)) |
| `BREVO_DOI_TEMPLATE_ID` | 1 | Brevo double opt-in email template |
| `STAFF_NOTIFY_EMAIL` | 1 | Where form submissions and new-order alerts go. Several addresses allowed, comma-separated; the first is the reply-to on emails to visitors |
| `BREVO_TEMPLATE_CONTACT_REPLY`, `BREVO_TEMPLATE_CONTACT_STAFF` | 1 | Optional. A Brevo transactional template number; when set, it replaces the coded email ([guide 11](../guides/11-email-templates.md)) |
| `RATE_LIMIT_SALT` | 1 | Random string used to hash IPs |
| `TURNSTILE_SECRET_KEY` | 1 | Cloudflare Turnstile secret, server only |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | 1 | Cloudflare Turnstile site key (public by design; it only identifies the widget) |
| `PAYSTACK_SECRET_KEY` | 3 | `sk_test_…` until Phase 6, then `sk_live_…`. A live key is refused outside Production and a test key in Production |
| `CRON_SECRET` | 3 | Random string; Vercel sends it to the daily check on unpaid orders |
| `ADMIN_PATH` | 4 | The secret admin address: 32 or more random letters and digits (e.g. `openssl rand -hex 24`). The admin lives at `SITE_URL/<ADMIN_PATH>`. Missing or short = admin switched off. Never put it in the repo or in chat |
| `ADMIN_EMAILS` | 4 | Who may sign in, comma-separated: `office@akefestival.org,kelechieze2000@gmail.com` |
| `ADMIN_SECRET` | 4 | Random string of 32+ characters (`openssl rand -hex 32`); key for hashing codes and tokens. Changing it signs everyone out |
| `ADMIN_LOCKDOWN` | 4 | Optional. `1` refuses every admin sign-in (emergency switch) |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | 5 | Only if Option B (GBP) is chosen |
| `BEHOLD_FEED_URL`, `JUICER_FEED_ID` | any | Existing social-feed keys |

---

## 6. Phases

Each phase lists: **Goal** · **Aké provides** · **Tasks** · **Exit criteria**. Tick the boxes as the work lands.

### Phase 0: Foundations and accounts

**Goal:** accounts exist, the site can talk to Firebase from the server, and nothing is visible to the public yet.

**Aké provides:** a Google account to own the Firebase projects; access to the domain's DNS (for email sending); a Vercel team or account; **the Paystack business account opened in Aké's own name** (CAC registration documents, the business bank account, director ID and BVN). Paystack approval can take days, so it starts now even though Phase 3 uses it.

**Tasks**
- [ ] Two Firebase projects: `ake-staging` and `ake-production`. Turn on Firestore (region close to Lagos and London, e.g. `europe-west`) and Authentication.
- [ ] `firestore.rules`: deny all reads and writes (`allow read, write: if false;`). Deploy them to both projects. (File written; deploy once the projects exist.)
- [ ] Service account for each project; put the keys in Vercel (Preview → staging, Production → production).
- [x] Vercel project linked to the repo (https://akefestivalredesign.vercel.app/); Preview deploys on branches.
- [x] Cloudflare account created by Aké, developer invited as a member; Turnstile widget for akefestival.org and akefestivalredesign.vercel.app (keys go straight into Vercel, never into chat).
- [x] Add `firebase-admin`. Create `src/server/firebase.ts` (single Admin app instance, server-only) and `src/server/env.ts`.
- [x] Brevo account; verify Aké's sending domain (Brevo code, two DKIM records and DMARC added on Bluehost, 2026-12-17). Sender `office@akefestival.org` verified; lists created: Lagos = 3, London = 4.
- [x] Security headers in `next.config.ts` and `poweredByHeader: false` (see [Security measures](#security-measures), item 4).
- [ ] Two-step verification on the Google, Vercel, GitHub and Brevo accounts; service account limited to Firestore access (items 5 and 6).
- [x] Paystack account: Book Buzz Foundation's existing, **already live** account; Kelechi added to the team (2026-12-18), test secret key in Vercel and `.env.local` (guide 10).

**Exit criteria**
- [ ] A temporary server-only check on a staging Preview deploy writes a document to Firestore and reads it back. Remove the check afterwards.
- [ ] A Firestore request straight from a browser is refused by the rules.
- [x] Brevo shows the domain as verified.
- [ ] No secret appears in the repo or the browser bundle (search the build output for `PRIVATE_KEY` and `sk_`).

### Phase 1: Forms and newsletter

**Goal:** every form on the site really sends, and newsletter sign-ups land in Brevo.

**Split into two parts (2026-12-18):** the site owner is building the newsletter's Brevo templates herself, so:
- **Phase 1a, forms (start now):** contact, stands, waitlist and the other forms. They need no Brevo template: the staff alert is a plain email built in code (`htmlContent`, all user input escaped) and sent through Brevo's transactional API. In development, with no `BREVO_API_KEY` set, the alert is printed in the terminal instead of sent. Until Aké's Cloudflare account exists, Cloudflare's published Turnstile **test keys** are used (development and Preview only). Built and live (guide 9 retired once done).
- **Phase 1b, newsletter (when the owner's opt-in template exists):** the newsletter form, double opt-in (`BREVO_DOI_TEMPLATE_ID`) and `/newsletter/unsubscribe`.

The exit criteria below are met per part: 1a's are the first two, 1b's the third.

**Aké provides:** the wording of the opt-in email. (Decided: all form and staff emails go to office@akefestival.org; sender "Aké Arts & Book Festival" <office@akefestival.org>; separate Lagos and London lists; the Aké team writes and sends the newsletter, quarterly.)

**Tasks**
- [x] Add `zod`. One schema per form, built from the field names the forms already use (e.g. `first`, `email`, `phone`, `c-topic`, `s-type`, `a-kind`, `l-city`).
- [x] `src/server/actions/forms.ts`: one Server Action per form. Each one validates, checks the honeypot, applies the rate limit, saves to `submissions`, and emails `STAFF_NOTIFY_EMAIL` through Brevo.
- [x] Honeypot: a hidden field that real people leave empty; filled means bot, so return fake success and save nothing.
- [x] Cloudflare Turnstile on every public form (the newsletter gets it in 1b): the widget in the form, and `src/server/turnstile.ts` verifies the token before anything is saved or sent. A failed check returns a general error.
- [ ] `Content-Security-Policy-Report-Only` header listing the site's third-party sources (security item 13).
- [x] Rate limit (`src/server/rate-limit.ts`): for example, 5 submissions per form per hour per visitor, counted in `rateLimits`.
- [x] `SiteForm` (`src/components/ui/site-form.tsx`) takes an `action` prop. It shows a pending state, the real success message, and field errors from the server. Remove the "isn't connected yet" note.
- [ ] Newsletter (`src/components/ui/newsletter-form.tsx`): create the Brevo contact with **double opt-in**; the Lagos / London / Both choice picks the list(s).
- [ ] `/newsletter/unsubscribe`: removes the email from the Brevo lists. Brevo's own unsubscribe link in each email keeps working too.
- [ ] Add a line to each form about how the data is used (final wording comes in Phase 6).

**Exit criteria**
- [ ] Each form, submitted on staging, creates a `submissions` document **and** a staff email.
- [ ] Invalid input shows field errors; the honeypot and the rate limit block test spam.
- [ ] A test sign-up gets the opt-in email; after confirming, it's in the right Brevo list(s). Unsubscribe removes it.

### Phase 2: Orders and server-side checkout

**Goal:** the checkout creates a real order with a price the server has worked out. No payment yet.

**Aké provides:** starting stock numbers for staging (rough numbers are fine; real ones come in Phase 6).

**Tasks**
- [x] `src/server/orders.ts`: `priceCart(lines, deliveryKey)` recomputes every line with `productById`, and delivery with `deliveries` and `FREE_FROM`, all from `src/lib/shop/catalog.ts`. Unknown products, colours or sizes, or a quantity over 20 (the cart's `MAX`), are rejected.
- [x] Stock check against `inventory`. Out-of-stock lines come back to the page with a clear message.
- [x] `createOrder` Server Action (`src/server/actions/checkout.ts`): validate customer and address (an address is required unless collecting), price the cart, write an order with status `pending` and a new `reference`.
- [x] Structured addresses per shop (Lagos: street, landmark, town, state; London: UK lines, town, postcode), `autocomplete` names for one-tap autofill, and a pre-filled guess of state and town from Vercel's location headers (`ake-place` cookie, no pop-up). London is validated but not saved until Phase 5.
- [x] The checkout form in `cart-page.tsx` submits to `createOrder` (the browser sends only the cart lines: product, colour, size, quantity).
- [x] A seed script for staging `inventory` (`scripts/seed-inventory.mjs`).

**Exit criteria**
- [ ] Editing prices in the browser (dev tools or a hand-made request) doesn't change the stored total.
- [ ] Out-of-stock and unknown items are refused with a message.
- [ ] A `pending` order with the correct lines, delivery and total appears in Firestore.

### Phase 3: Paystack payments (test mode)

**Goal:** people can pay, and only an order Paystack has confirmed counts as paid.

**Aké provides:** the Paystack account (test keys are enough to build; live keys come in Phase 6).

**Tasks**
- [x] `src/server/paystack.ts`:
  - `initialize(order)`: `POST https://api.paystack.co/transaction/initialize` with `email`, `amount` (**kobo** = naira × 100), `reference` (the order's), `callback_url` (`SITE_URL/cart/confirmation`) and `metadata.orderId`.
  - `verify(reference)`: `GET https://api.paystack.co/transaction/verify/{reference}`.
  - `checkSignature(rawBody, header)`: HMAC-SHA512 of the raw body with `PAYSTACK_SECRET_KEY`, compared to `x-paystack-signature` with a constant-time comparison.
- [x] After `createOrder`, the checkout calls `initialize` and sends the visitor to Paystack's `authorization_url`.
- [x] Webhook `src/app/api/paystack/webhook/route.ts` (`POST`):
  1. Read the **raw** body (`await request.text()`), check the signature, and reject with 401 if it doesn't match.
  2. Ignore an event that's already in `paymentEvents`; otherwise save it. **Shared account:** Book Buzz Foundation's other payments arrive on the same webhook, so an event whose reference isn't `AKE-…` with a matching order is answered `200` and ignored.
  3. On `charge.success`: check that the amount and currency match the order. Then, **in one Firestore transaction**, set the order to `paid`, fill in `payment`, and reduce `inventory`. If stock ran out in the meantime, still mark it `paid` but add `note: "oversold: refund or restock"` and flag it in the staff email.
  4. After the transaction: send the customer receipt and the staff new-order alert through Brevo.
  5. Answer `200` quickly; slow work must not delay the answer.
- [x] `/cart/confirmation`: reads `?reference=`, calls `verify`, and shows paid / failed / still processing. When paid, it empties the cart (`cart` actions in `src/lib/shop/cart.ts`). The webhook stays the source of truth; this page also marks the order paid if the webhook hasn't arrived yet, using the same function, so a payment is never processed twice.
- [x] Declined payment → order `failed`, cart kept, "try again" link. Orders still `pending` after 24 hours become `cancelled` (Vercel Cron job, **daily** (Hobby plan; hourly on Pro): `vercel.json` → `/api/cron/orders`, guarded by `CRON_SECRET`; each order is checked with Paystack first, so a missed webhook still ends `paid`).
- [x] Customer emails for unpaid orders, each sent once: **payment didn't go through** (declined), one **finish your order** reminder (2 h), **order cancelled** (24 h). Their "Return to your cart" button (`/cart/resume`, HMAC-signed link) refills the cart on any device. With a test key, every order email is marked `[TEST]`. Paystack's own receipts are left as Book Buzz Foundation set them (shared account). Guide 14.
- [x] Remove the "Online payment is not switched on yet" note from the cart page (Lagos; London keeps it until Phase 5).
- [x] Order receipt and staff new-order alert: coded templates (`src/server/email/order-templates.ts`), swappable for Brevo templates with `BREVO_TEMPLATE_ORDER_RECEIPT` / `BREVO_TEMPLATE_ORDER_STAFF`.

**Exit criteria**
- [ ] With Paystack **test cards**, a successful payment leads to a `paid` order, reduced stock, a receipt email and a staff alert.
- [ ] A declined card leaves the order `failed` and the cart intact; abandoning on Paystack leaves the order `pending`, and it's later `cancelled`.
- [ ] Sending the same webhook twice changes nothing the second time.
- [ ] A webhook with a wrong signature is rejected.
- [ ] A payment for a different amount than the order is not marked paid.

### Phase 4: Admin dashboard and fulfilment

**Goal:** the two admins see **everything** the site records in one place, run orders and read form entries, without a developer or the Firebase, Paystack and Brevo consoles.

**Decided (2026-12-19):** admins are **office@akefestival.org** and **kelechieze2000@gmail.com**. Sign-in is an **emailed 6-digit code**, after which that browser is **trusted for 30 days**. No authenticator app. The look and motion copy the reference video (`docs/reference/admindashboard.mp4`) in Aké colours. Sign-in is our own server code (no Firebase Auth, no `firebase` client SDK).

**Tasks**
- [ ] Public pages move into the `src/app/(site)/` route group (same URLs, same look). The admin gets its own layout in `src/app/(admin)/ake-console/`, so none of its code or its address is in the site's browser code.
- [ ] Secret address: `src/proxy.ts` rewrites `/<ADMIN_PATH>/…` to `/ake-console/…`; `/ake-console` itself and `/admin` give the normal 404. Admin responses send `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store`, `Referrer-Policy: no-referrer`.
- [ ] Sign-in (`src/server/admin/auth.ts`): email + Turnstile; a code only for `ADMIN_EMAILS`, any other email refused with "Wrong email"; rate limits per IP and per email; code rules as in security item 18; session and device rules as in item 19; new-device alert email to both admins; audit log.
- [ ] Every admin page, Server Action and the export route calls `requireAdmin()` itself.
- [ ] Pages (sidebar): **Overview**, **Orders**, **Payments** (only `AKE-…` references: the Paystack account is shared), **Form entries**, **Newsletter & lists** (Brevo), **Emails** (Brevo send log), **Customers**, **Stock**, **Activity**, **Security**, **System**.
  - Orders: filter by status, date and shop; detail; buttons to move status (`packed`, `shipped`, `ready_for_collection`, `completed`, `refunded`) with an optional note; each change is added to `statusHistory`.
  - Moving to `shipped` or `ready_for_collection` emails the customer; marking `refunded` sends a refund confirmation (same look as the other order emails).
  - Form entries per form, marked new / read / done.
  - CSV export of orders, payments, entries and customers ("Download as Excel"): UTF-8 with a byte-order mark, and cells starting with `=`, `+`, `-` or `@` escaped.
  - Stock: view and edit `inventory`.
- [ ] `systemEvents` log written (without slowing anything down) by the forms, checkout, webhook and cron, so spam blocked, failed emails, ignored webhooks and cron runs show in the admin.
- [ ] Pages refresh themselves every 30 seconds while open.
- [ ] Refunds happen in the **Paystack dashboard**; the admin then marks the order `refunded`.
- [ ] Guide 17 (`docs/guides/17-admin-dashboard.md`): setting the env vars, signing in, losing access.

**Exit criteria**
- [ ] A signed-out visitor, a wrong address and a non-admin email get no admin data, including through direct Server Action calls; `/ake-console` and `/admin` are 404.
- [ ] Five wrong codes lock the email and alert both admins; an expired code, a reused code and a code typed in another browser all fail.
- [ ] A test order goes from `paid` to `completed` in the admin and the customer gets the right emails.
- [ ] Every form entry, order and payment made on staging appears in the admin within 30 seconds.
- [ ] CSV exports open correctly in Excel or Google Sheets.
- [ ] The admin address is not in the built browser code (`.next/static`).

### Phase 5: Aké London (gated on decisions)

**Gate:** needs Aké's choice of **ticket provider** and **London merch currency**. Phases 6 and 7 can go ahead for Lagos without this phase; London then goes live when it's done.

**Tickets** (whichever provider is chosen)
- [ ] Tickets are sold and paid for on the provider's side. `/london/tickets` embeds their widget or links to their checkout, replacing the "The checkout would open here" placeholder. No orders are stored in our database.

**Merch: one of these options**
- **Option A: Paystack in naira.** No new payment code. Label the London shop clearly ("Prices in naira; your bank converts"). Check that collection at Aké London works in the checkout.
- **Option B: Stripe in pounds.**
  - [ ] Add a GBP price (in pence) to each product sold in London; orders store `currency: "GBP"`.
  - [ ] Stripe Checkout Session created by a Server Action (REST through `fetch`); webhook `src/app/api/stripe/webhook/route.ts` checks the `stripe-signature` header with `STRIPE_WEBHOOK_SECRET` and then follows the same steps as the Paystack webhook (one-time processing, transaction, emails).
  - [ ] UK delivery rates, from Aké.

**Exit criteria**
- [ ] A test ticket purchase works end to end with the chosen provider.
- [ ] The chosen merch option passes the same tests as Phase 3 (success, decline, replayed webhook).

### Phase 6: Go-live

**Goal:** real money and real data, with the legal basics in place.

**Aké provides:** final products, photos, prices and stock; delivery rates; the privacy policy (or approval of a draft); the live Paystack account.

**Tasks**
- [ ] Real prices in `catalog.ts` and real stock in production `inventory`; turn on "no inventory document = not stocked".
- [ ] Live Paystack secret key in Vercel Production; set the live webhook URL in the Paystack dashboard: `https://<domain>/api/paystack/webhook`. **First check the current Live Webhook URL:** the account is shared and already live, Paystack allows one URL per mode, and another Book Buzz Foundation system may be using it; agree the approach with Kehinde before changing it.
- [ ] Privacy policy page covering the **Nigeria Data Protection Act 2023** and **UK GDPR**: what's collected, why, how long it's kept, who processes it (Firebase, Paystack, Brevo, Vercel), and how to ask for data to be deleted.
- [ ] Final consent wording on all forms; the newsletter stays double opt-in.
- [ ] Daily Firestore backup (scheduled export to a Cloud Storage bucket, kept for 30 days).
- [ ] Error alerts: webhook failures and failed emails trigger an email to the developer (Vercel log alerts or a simple alert email from the handler).
- [ ] Production Firestore rules double-checked (still deny-all).

**Go-live checklist (exit criteria)**
- [ ] One **real** low-value purchase on production, paid by card and refunded afterwards: the order, stock, emails and admin all correct.
- [ ] One real form submission and one newsletter sign-up on production.
- [ ] A backup export exists and is readable.
- [ ] All test keys removed from Production env; staging still uses test keys.
- [ ] Owner signs off.

### Phase 7: CMS (staff content editing)

**Goal:** staff can edit news, guests, programme, products and shop settings themselves; changes show on the site without a new deploy.

**Aké provides:** who edits what; approval of the editing screens.

**Tasks**
- [ ] Firestore collections `news`, `guests`, `programme`, `products`, `settings/shop` (see [§4](#4-data-model-firestore)).
- [ ] One-off import script: copies today's content from `src/lib/site/*.ts` and `src/lib/shop/catalog.ts` into Firestore (staging first, then production).
- [ ] Data functions in `src/server/content.ts` with `"use cache"`, `cacheTag(...)` and `cacheLife(...)` (the project has `cacheComponents` on; read `app/getting-started/caching.md` and `app/getting-started/revalidating.md` first). Pages switch from the code files to these functions with no visual change.
- [ ] Admin editors under `/admin/content/...`: list, create, edit, publish/unpublish. Image upload to **Firebase Storage**; image hosts added to `images.remotePatterns` in `next.config.ts`.
- [ ] Saving calls `updateTag(...)` so the page refreshes right away.
- [ ] Checkout pricing (Phase 2) reads products and delivery settings from Firestore instead of `catalog.ts`; the same "server sets the price" rule applies.
- [ ] News RSS route (`src/app/(site)/news/rss.xml/route.ts`) for the Brevo newsletter: newsletters are built from News stories, with Lagos and London subscribers getting matching stories.
- [ ] Once everything reads from Firestore, remove the static content files that are no longer used.

**Exit criteria**
- [ ] A staff member publishes a news story and changes a product price; both appear on the live site within seconds, with no deploy.
- [ ] A new price is the price charged at checkout.
- [ ] Every page looks the same as before the move (side-by-side check of key pages).

---

## 7. Open decisions

| Decision | Who decides | Blocks |
|---|---|---|
| Paystack account opened in Aké's name, and who handles it | Aké | Phase 3 (start the application in Phase 0) |
| Opt-in email wording (sender, lists and who writes newsletters are decided) | Aké | Phase 1 |
| Real products, photos, prices and stock | Aké | Phase 6 (rough stock for Phase 2) |
| Who packs and delivers orders; confirm delivery rates and the ₦30,000 free-delivery threshold | Aké | Phase 4 / 6 |
| London ticket provider (Eventbrite / Ticket Tailor / TicketSource) | Aké | Phase 5 |
| London merch currency: Option A (naira) or Option B (pounds via Stripe) | Aké | Phase 5 |
| Privacy policy text | Aké (with legal advice if needed) | Phase 6 |
| Who edits which content | Aké | Phase 7 |

---

## 8. Testing

| Phase | How to test |
|---|---|
| 0 | Staging Preview deploy; Firebase console; a browser request to Firestore (should fail) |
| 1 | Submit every form on staging; check Firestore, the staff inbox and the Brevo test list; spam tests (honeypot, rapid submits) |
| 2 | Tamper with cart data in dev tools; out-of-stock and unknown products; check stored orders |
| 3 | Paystack test cards (success, decline); abandon on the payment page; replay a webhook; send a webhook with a bad signature; mismatched amount |
| 4 | Sign in as staff, non-staff and signed out; walk an order through every status; CSV export |
| 5 | Provider test purchase; Stripe test cards (Option B) |
| 6 | The go-live checklist, including one real refunded purchase |
| 7 | Edit content and prices, compare pages before and after, and check that checkout uses the new price |

Before merging each phase, `npm run build` and `npm run lint` must pass.

---

## 9. Costs to expect

- **Paystack:** a fee on each successful payment (a percentage plus a small flat fee for local cards; higher for international cards). Check the current rates on paystack.com before quoting them.
- **Stripe (Option B only):** a fee on each payment, UK rates.
- **Vercel, Firebase, Brevo:** free or low tiers should cover a festival site of this size; review usage after the first festival.
- **Ticketing provider:** its own booking fee, usually passed on to the buyer.

---

## 10. Changelog

Every change to this plan gets a line here before the code changes.

| Date | Change | By |
|---|---|---|
| 2026-12-16 | Document created: Firebase (Firestore/Auth/Storage), Vercel, Paystack, Brevo; London currency open; CMS as the last phase | — |
| 2026-12-18 | Decided: every Aké email (form submissions, staff and order alerts, sender, reply-to) goes to office@akefestival.org | Kelechi |
| 2026-12-18 | Plain-English setup guides added in `docs/guides/`. Firebase: a dedicated `ake-website` service account with only the Cloud Datastore User role; Firestore in europe-west2 (London) | Kelechi |
| 2026-12-18 | Admin folder `src/app/admin/` created with a README map only (no routes). CSV export detail: Excel-friendly encoding and formula escaping | Kelechi |
| 2026-12-18 | Phase 1 split: **1a forms** start now (no Brevo template needed: staff alerts are built in code; dev prints them when no Brevo key is set; Cloudflare's Turnstile test keys until Aké's account exists). **1b newsletter** waits for the owner's Brevo opt-in template. Form work is tested on a branch's Preview deploy, not pushed to `main`, until 1a's exit criteria pass. Guide 9 added | Kelechi |
| 2026-12-18 | All backend code moves into one folder, `src/server/` (Server Actions in `src/server/actions/`). Added Cloudflare Turnstile and its two env vars. Added the Security measures table (headers, 2FA, least-privilege service account, CSP report-only then enforced). Brevo domain, sender and lists done. News content: the stories already on the front end are the content; no WordPress import | Kelechi |
| 2026-12-19 | Contact form connected (Phase 1a). Emails are coded templates in `src/server/email/` (site look, Aké/Aké London logo), sent with `htmlContent`; each can be replaced by a Brevo transactional template by setting `BREVO_TEMPLATE_*` (same `params` sent either way). Added a confirmation email to the visitor alongside the staff alert. Dev-only preview at `/api/dev/email-preview`. `zod` added | Kelechi |
| 2026-12-19 | Contact form live on akefestivalredesign.vercel.app: `backend` merged into `main`. Backend work now happens on the `backend` branch and goes to `main` once it works on a Preview | Kelechi |
| 2026-12-19 | Stands (`vendors`) and London sign-up (`waitlist`, until Aké decides it should be the newsletter) forms connected. All forms share one pipeline (`src/server/forms/pipeline.ts`); each sends an office alert and a visitor confirmation (Aké London design), each swappable for a Brevo template (`BREVO_TEMPLATE_STAND_*`, `BREVO_TEMPLATE_WAITLIST_*`) | Kelechi |
| 2026-12-19 | Rule 10: every form, sign-up, order or request sends the person a confirmation email. Email deliverability checked: Brevo DKIM and DMARC in place on akefestival.org; SPF doesn't list Brevo (optional, see guide 12) | Kelechi |
| 2026-12-19 | Waitlist: sign-ups also go into Brevo list #5 "Aké London Waitlist" (contact field `WAITLIST_INTEREST` = London / Lagos / Both), so the team can email everyone from Brevo when the line-up is out. No office alert for waitlist sign-ups (nobody needs to reply); still saved in Firestore and confirmed to the person | Kelechi |
| 2026-12-19 | Brevo organised by city: folders "Aké Lagos" and "Aké London"; new lists Lagos – Contact (#8), London – Contact (#9), London – Stands (#10); waitlist renamed "Aké London – Waitlist" (#5); newsletter lists moved into their city folders. Contact and stands entries now also filed into their list. Guide 13 explains it all | Kelechi |
| 2026-12-19 | Paystack: the account is Book Buzz Foundation's, already live (no verification needed). Phases 2 and 3 built together now, Lagos shop (₦) only; London stays off until Phase 5. Webhook ignores events that aren't our orders (shared account); the live webhook URL must not be overwritten without agreement | Kelechi |
| 2026-12-19 | Phases 2 and 3 code built (Lagos): server-priced orders (`orders/{reference}`), Paystack initialize/verify/webhook, `/cart/confirmation`, daily clean-up cron, order receipt and office alert, Turnstile and a 10-per-hour limit on checkout. Exit criteria still to be tested with Paystack test cards (guide 10, Step 7). New env var `CRON_SECRET` | Kelechi |
| 2026-12-19 | Shop emails completed (guide 14): payment failed, one reminder at 2 h, cancelled at 24 h, `/cart/resume` links; test-key emails marked `[TEST]`; cron now hourly at `/api/cron/orders`. Decided: leave Paystack's account-wide receipt settings alone (shared with Book Buzz Foundation); order alerts go to `STAFF_NOTIFY_EMAIL`; status emails (shipped, ready, refunded) stay in Phase 4 | Kelechi |
| 2026-12-19 | Checkout addresses: Lagos delivery price from the state (Lagos State / elsewhere in Nigeria), structured addresses per shop, UK-only delivery for London with a link to the Lagos shop, phone numbers normalised, rough state/town pre-fill from Vercel headers (no location pop-up; mention in the Phase 6 privacy policy). London checkout validated, payment still off | Kelechi |
| 2026-12-19 | Guides tidied: finished setup guides removed (3 Brevo, 4 Firebase staging, 5 Cloudflare, 8 key file, 9 forms); the guides index is now a done / to-do list. Phase 1a and Cloudflare ticked. Production Firebase on hold until Kelechi asks | Kelechi |
| 2026-12-19 | Phase 4 redesigned as the admin dashboard: secret `ADMIN_PATH` address, emailed one-time code then 30-day trusted browser (decided by Kelechi; no authenticator app), our own server-side sessions instead of Firebase Auth (the `firebase` client SDK is no longer planned), admins office@akefestival.org and kelechieze2000@gmail.com, every record shown (orders, payments, entries, Brevo lists and emails, stock, activity, security, system). Public pages move into the `(site)` route group. Security items 15 and 17–20, env vars `ADMIN_*`, admin collections and `systemEvents` added | Kelechi |
| 2026-12-20 | Admin sign-in: an email that isn't on `ADMIN_EMAILS` now gets "Wrong email. Please enter an admin email." instead of the same answer as an admin (Kelechi's decision; it means someone can tell whether an address is an admin, kept in check by Turnstile and the per-visitor limit). The email step waits for the bot check instead of failing on a quick first press. Admin look: soft Lagos red and white, full width | Kelechi |
| 2026-12-20 | Order emails show a picture of each item: the real photo, the Aké Review cover, or the drawn product rendered as a PNG by `/api/shop/image/[id]` (email apps don't show SVG). Images load from the public site address | Kelechi |
| 2026-12-20 | Unpaid-orders cron moved from hourly to **daily** (07:00 UTC, `0 7 * * *`): the Vercel project is on the Hobby plan, which only allows daily cron jobs and refused the deploy. Reminders and cancellations now go at the next daily run (reminder 2–26 h, cancel 24–48 h). Payments are still marked paid at once by the webhook and the confirmation page. Back to hourly once on Vercel Pro | Kelechi |
| 2026-12-20 | Paystack fees recorded: each paid order stores Paystack's fee (`payment.fee`, from the verify reply or webhook `fees`). The admin order page, Payments page and Excel export show Customer paid, Paystack fee and Received. Orders paid earlier get their fee filled in by "Check with Paystack" (no emails re-sent, stock unchanged) | Kelechi |
| 2026-12-22 | Form results moved into modals: no more message line under the contact, stand and waitlist forms or under the checkout's Pay button. Whole-form problems open `FormNoticeModal`; the London shop's "payment not on yet" opens it in the calmer info tone. Field mistakes stay under their field. Rule 10 updated | Kelechi |
