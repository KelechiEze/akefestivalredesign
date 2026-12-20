# 1. How it all fits together

## The pieces, in simple terms

| Piece | What it is | Like… |
|---|---|---|
| **The website** (Next.js, on Vercel) | The pages people see, plus a hidden "back office" that does the work | The shop front and the staff room behind it |
| **Vercel** | Where the website lives on the internet | The building the shop is in |
| **Firebase** | The database: where form submissions (and later orders) are stored | The filing cabinet |
| **Brevo** | Sends emails and holds the newsletter lists | The post office |
| **Cloudflare Turnstile** | Checks that a form is filled in by a person, not a robot | The security guard at the door |

## What happens when someone fills in a form

1. A visitor fills in a form (contact, volunteer, vendor…) and clicks Send.
2. The security guard (Turnstile) quietly checks they're human.
3. The back office checks every answer is sensible (right email format, not
   too long, nothing dangerous).
4. The submission goes into the filing cabinet (Firebase).
5. The post office (Brevo) emails the Aké team: "New contact form message from…".
6. The visitor sees "Thank you, we've received your message".

## What happens when someone signs up for the newsletter

See [the newsletter guide](02-newsletter.md). In short: the website hands
them straight to Brevo, which asks them to confirm, then puts them on the
Lagos list, the London list or both.

## The order we build in

The backend is built in **phases**, one at a time. A phase starts only when
the one before it is finished and tested.

| Phase | What it gives the site | Status |
|---|---|---|
| 0. Foundations | Accounts, database connection, security basics | **In progress**: code done; waiting on Firebase and Cloudflare accounts |
| 1. Forms and newsletter | Every form really sends; newsletter sign-ups land in Brevo | Next |
| 2. Orders | The shop checkout creates real orders (no payment yet) | Later |
| 3. Payments | Paystack payments | Later |
| 4. Staff dashboard | Aké reads submissions, runs orders, **downloads Excel files** | Later |
| 5. London | London tickets and merch | Waiting on decisions |
| 6. Go-live | Real payments switched on, final checks | Later |
| 7. Content system | Aké edits news, guests and prices themselves; automatic newsletter | Last |

## Who does what, overall

**Aké:** creates the accounts (Firebase, Cloudflare), adds Kelechi as a member,
decides who receives form emails, imports the old mailing list at handover.

**Kelechi:** clicks through the account setups in the guides below, copies keys
into Vercel, tests each form, keeps the Aké team updated.

**Claude:** writes and checks all the code, keeps the plan up to date, writes
these guides and the messages to the team, and tells Kelechi exactly what to
click when a step needs a person.

## Where the backend code lives

All of it is in one folder: `src/server/`. Every file there is locked to the
server, so it can never be sent to a visitor's browser. The admin dashboard
lives in `src/app/(admin)/ake-console/` and opens only at a secret address
(see guide 17). The public pages are in `src/app/(site)/`.
