# Setup guides (plain English)

These guides explain, in simple terms, how each part of the website's
backend is set up: the exact steps, and **who does what**:

- **Kelechi**: you (the developer)
- **Claude**: the AI assistant writing the code with you
- **Aké**: the festival team and site owner

The full technical plan is [docs/backend/README.md](../backend/README.md).
These guides are the easy-to-read companion to it.

| # | Guide | What it covers | Status |
|---|---|---|---|
| 1 | [How it all fits together](01-how-it-all-fits.md) | The big picture, and the order we build things in | Read first |
| 2 | [The newsletter](02-newsletter.md) | How sign-ups and the newsletter work, and costs | Explained |
| 3 | [Brevo email setup](03-brevo-email-setup.md) | Domain, sender and lists | **Done** (17–18 Dec 2026) |
| 4 | [Firebase setup](04-firebase-setup.md) | The database that stores form submissions | Waiting on Aké |
| 5 | [Cloudflare Turnstile setup](05-cloudflare-turnstile-setup.md) | The spam and bot blocker on the forms | Waiting on Aké |
| 6 | [Vercel settings (keys)](06-vercel-settings.md) | Where the secret keys go, safely | Partly ready |
| 7 | [Newsletter designs in Brevo](07-newsletter-designs.md) | Building the Lagos and London newsletter templates | In progress |
| 8 | [The Firebase key file](08-firebase-key-file.md) | What the downloaded `.json` key is for, where its 3 values go (Vercel, `.env.local`), and deleting it | **Done** (18 Dec 2026) |
| 9 | [Form submissions](09-form-submissions.md) | Making the contact, stands and waitlist forms save and email office@ (Phase 1a); no Brevo template needed | All three forms built (19 Dec 2026); contact live |
| 10 | [Paystack setup (test mode)](10-paystack-setup.md) | Accepting the invite, getting the test secret key, setting the test webhook URL | Keys: do now; code in Phase 3 |
| 11 | [The form emails](11-email-templates.md) | Our coded email designs, previewing them, and how the team swaps in Brevo templates later | **Contact, stands and waitlist emails done** (19 Dec 2026) |
| 12 | [Keeping emails out of spam](12-email-deliverability.md) | What's set up on the domain, the one optional DNS change, and how to test each form's emails before launch | DNS checked (19 Dec 2026); tests to run |
| 13 | [Where form entries go, and how the emails work](13-where-form-entries-go.md) | Firebase (the full record), Brevo emails (automatic and campaigns), the Lagos and London lists, and which lists the team may email. **Share with the team** | Up to date (19 Dec 2026) |

## Golden rules

1. **Never paste a secret key** (Firebase private key, Brevo API key,
   Cloudflare secret key, Paystack secret key) into a chat, email, WhatsApp, the group or the code.
   Keys go only into Vercel's settings, or your own `.env.local` file.
2. Accounts belong to **Aké**; Kelechi is added as a member.
3. Turn on **2-step verification** on every account.
