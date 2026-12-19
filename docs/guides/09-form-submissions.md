# 9. Form submissions: making the contact and other forms really send

This is the plan for **Phase 1a** of the [build plan](../backend/README.md#phase-1-forms-and-newsletter):
making the site's forms (contact, stands, waitlist) save what people send
and email the festival inbox. It says what we need, what Claude builds, what
you do, and how to test, first on your computer and then on a Vercel preview.

## Can we start without Brevo templates? Yes

The site owner is building the newsletter templates in Brevo herself. That
doesn't hold up the forms, because the forms don't use a Brevo template:

| Part | Needs a Brevo template? | Status |
|---|---|---|
| **Saving** a submission to the database (Firestore) | No | Firebase is set up: ready |
| **Emailing** the festival inbox when someone submits | No: the email is built in our code and sent through Brevo's API as a plain message | Ready (can even be tested with no Brevo key, see below) |
| Newsletter sign-up confirmation (double opt-in) | **Yes**: the owner's template | Later, Phase 1b |
| The newsletter itself | **Yes**: the owner's templates and campaigns | The Aké team's job |

So forms now (Phase 1a), newsletter later (Phase 1b), when her opt-in template
exists.

## What happens when someone sends a form

```
 Visitor fills in the contact form and clicks "Send message"
        │
        ▼
 Website server (a Server Action in src/server/actions/forms.ts)
   1. bot check      Cloudflare Turnstile token is real? (else: "please try again")
   2. honeypot       hidden field filled in? bot: pretend success, save nothing
   3. rate limit     more than 5 sends this hour from this visitor? slow down
   4. validate       every field checked (zod): required, email format, length limits
   5. save           one document in Firestore → submissions
   6. email          "New contact message" to office@akefestival.org (Brevo)
        │
        ▼
 Visitor sees "Thanks, Ada. We've got your message." (or which field to fix)
```

Nothing from the form is ever shown as raw HTML in the email, and the visitor
never sees an internal error, only a polite message (see the plan's
[Security measures](../backend/README.md#security-measures), items 7 to 12).

## The forms this covers

| Form | Page | Fields (name in the code) | Saved as `form:` |
|---|---|---|---|
| **Contact** | About Us (`/about`, contact section) | name `c-name`, email `c-email`, topic `c-topic`, message `c-msg` | `contact` |
| **Stands** | Aké London › Partners (`/london/partners`) | business `s-biz`, email `s-email`, what they sell `s-type` | `vendors` |
| **London sign-up** | Aké London (`/london`) | first name `l-first`, email `l-email`, interest `l-city` (London / Lagos / Both) | `waitlist` (see question 1 below) |

We start with **Contact** and get it working end to end, then the other two
reuse the same pieces.

> **Known gap, fixed in step 1:** today the text inputs and the message box
> have an `id` but no `name`, and a browser only sends fields that have a
> `name`. So a submission would currently arrive empty.

## What we need, and from whom

Everything for testing on your computer is already available: nothing is
waiting on Aké.

| Setting | For | Where it comes from | Who | Status |
|---|---|---|---|---|
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Saving submissions | The key file ([guide 8](08-firebase-key-file.md)) | You | **Done** (`.env.local`) |
| `RATE_LIMIT_SALT` | Hashing visitor IPs for the rate limit | Run `openssl rand -base64 32` in Terminal | You | To add |
| `STAFF_NOTIFY_EMAIL` | Where alerts go | `office@akefestival.org` (while testing you can use your own address) | You | To add |
| `BREVO_SENDER_EMAIL` | The "from" address | `office@akefestival.org` (verified in Brevo) | You | To add |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | The bot check | **For now: Cloudflare's public test keys** (below). Real keys later, from Aké's Cloudflare account ([guide 5](05-cloudflare-turnstile-setup.md)) | You | To add (test keys) |
| `BREVO_API_KEY` | Actually sending the alert email | Brevo → your name (top right) → **SMTP & API** → **API keys** → Generate. Name it `ake-website-staging` | Whoever has Brevo access | Optional on your computer (see below) |

### No Brevo key yet? The email prints in the terminal

On your computer, if `BREVO_API_KEY` isn't set, the server doesn't send the
alert: it prints it in the terminal where `npm run dev` runs, so you can see
exactly what office@ would receive. Add the key when you want to test real
delivery. On a Vercel preview the key is required, so previews always send
for real.

### Cloudflare's test keys

Cloudflare publishes keys that always pass, made for testing. They aren't
secrets (they're in Cloudflare's own documentation) and only work for
testing, so it's fine to use them in `.env.local` and Vercel **Preview** until
Aké's Cloudflare account exists:

| Setting | Test value |
|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `1x00000000000000000000AA` |
| `TURNSTILE_SECRET_KEY` | `1x0000000000000000000000000000000AA` |

Never put test keys in Vercel **Production**.

### Your `.env.local` after this step

Open `.env.local` in the project folder (it already has the three Firebase
lines) and add the rest yourself. Don't paste real keys into the chat with
Claude.

```sh
# Firebase (already there, from guide 8)
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY="..."

# Forms (Phase 1a)
SITE_URL=http://localhost:3000
RATE_LIMIT_SALT=paste-the-result-of-openssl-rand-base64-32
STAFF_NOTIFY_EMAIL=office@akefestival.org
BREVO_SENDER_EMAIL=office@akefestival.org
NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA
TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA
# BREVO_API_KEY=   (leave out to print alerts in the terminal instead of sending)
```

Restart `npm run dev` after changing it.

## The build, step by step

Work happens on a branch called **`phase-1a-forms`**, not on `main`. Pushing a
branch gives it its own Vercel **Preview** link (using the Preview settings,
the staging database). The live site's forms stay as they are until every
check at the end passes and you sign it off. Then it's merged to `main`.

### Step 0: Finish Phase 0's check (Claude, 10 minutes)

Before building, prove the website can reach the database:
- [ ] Claude adds a temporary check that writes one test document to Firestore
  and reads it back. You open it on `localhost:3000`, then on the branch's
  Vercel preview. Both say OK, and the document appears in the Firebase
  console (staging project → Firestore). Then Claude removes the check.
- [ ] A request to Firestore straight from a browser is refused (the rules work).

### Step 1: The forms send their fields (Claude)
- [x] Give every input and the message box a `name` (`c-name`, `c-email`,
  `c-msg`, and so on), without changing how anything looks.
- [x] Add a hidden honeypot field to `SiteForm`.

### Step 2: The server pieces (Claude)
- [x] Add `zod` (the only new package; it's on the plan's allowed list).
- [x] `src/server/forms/schemas.ts`: one schema per form, with required
  fields, email format, the allowed chip values and length limits (for
  example, message at most 5,000 characters).
- [x] `src/server/turnstile.ts`: checks the bot-check token with Cloudflare.
- [x] `src/server/rate-limit.ts`: 5 sends per form per hour per visitor,
  counted in Firestore `rateLimits` under a salted hash of the IP (raw IPs are
  never stored).
- [x] `src/server/brevo.ts`: `sendEmail()` through Brevo's API with our own
  HTML (every value escaped). It prints instead of sending when there's no
  key in development.
- [x] `src/server/actions/forms.ts`: `sendContact`, then `sendStand` and
  `sendWaitlist`. Each runs the six steps in the diagram above.

### Step 3: Connect the forms (Claude)
- [x] `SiteForm` takes an `action`. While sending, the button shows it's busy;
  after, it shows the real thank-you, or the server's message next to the
  field to fix. The "isn't connected yet" note goes.
- [x] The Turnstile widget goes in each form. It's usually invisible; now and
  then it shows a small "I'm human" box.
- [x] Remove the line on the About page that says "In this prototype nothing
  is sent".
- [x] Contact first. Once it passes step 4, do Stands and London sign-up (built 19 Dec 2026; London sign-up as a waitlist).

> **Built 19 Dec 2026 (contact):** the visitor also gets a branded
> "we've got your message" email. Designs and how to swap in Brevo templates:
> [guide 11](11-email-templates.md).

### Step 4: Test on your computer (you, with Claude)

Run `npm run dev`, open `http://localhost:3000/about`, and go down to the
contact form.

- [ ] **A real message:** fill it in and send. You see the thank-you, and in
  the Firebase console (staging → Firestore → `submissions`) there's a new
  document with `form: "contact"`, your fields and `status: "new"`. The alert
  email is printed in the terminal, or arrives at the inbox if the Brevo key
  is set.
- [ ] **Bad input:** a wrong email, or the message left empty, shows the
  error at that field, and nothing is saved.
- [ ] **Spam, honeypot:** Claude gives you a one-line test that fills the
  hidden field. It "succeeds", but nothing is saved or sent.
- [ ] **Spam, flooding:** send 6 times within the hour. The 6th is politely
  refused.
- [ ] **A tricky message:** send `<b>hello</b> <a href="x">link</a>`. The
  email shows it as plain text, not bold and not a link.

### Step 5: Test on a Vercel preview (you)

1. In Vercel → Settings → Environment Variables, add these for **Preview
   only**: `SITE_URL` (the preview's address, or
   `https://akefestivalredesign.vercel.app` for now), `RATE_LIMIT_SALT` (a
   *new* random value, not your local one), `STAFF_NOTIFY_EMAIL`,
   `BREVO_SENDER_EMAIL`, `BREVO_API_KEY`, and the two Turnstile test keys. The
   Firebase values are already there from guide 8.
2. Claude pushes the `phase-1a-forms` branch. Vercel builds it and shows a
   **Preview** link (Vercel → Deployments, or the link on the branch's latest
   commit on GitHub).
3. Repeat step 4 on the preview link. This time the alert must really arrive
   at office@akefestival.org (check spam the first time).

### Step 6: Sign off and go live (you)

When every box in steps 4 and 5 is ticked:
- [x] `npm run build` and `npm run lint` pass, and `npm audit` shows nothing serious.
- [ ] Production settings in Vercel (**Production only**): the same names with
  **production** values: production Firebase (already done), a new
  `RATE_LIMIT_SALT`, `SITE_URL=https://akefestivalredesign.vercel.app` (later
  `https://akefestival.org`), a separate Brevo key
  (`ake-website-production`), and the **real** Turnstile keys. Until Aké's
  Cloudflare account exists, the forms can't go live: test keys never go in
  Production.
- [x] Merge to `main` (contact form, 19 Dec 2026).
- [ ] Send one real message on the live site and check that it arrives.

> **If the live form fails:** "We couldn't confirm you're not a robot" means
> the site's address is missing in Cloudflare Turnstile → Hostname
> management. "Sorry, something went wrong" means a Production setting is
> missing or wrong: Vercel → Deployments → the latest → Logs shows
> `Missing environment variable …` or `[forms] contact failed` (or `vendors` / `waitlist`). Fix it,
> then Redeploy.

## Where submissions are seen

- **Now:** the Firebase console → the project → **Firestore Database** →
  `submissions`. Each one has the form, the fields, the email, when it came
  in, and a status (`new`, `read` or `done`). Plus the alert email in
  office@akefestival.org, with reply-to set to the visitor, so office@ can
  just press Reply.
- **Later (Phase 4):** a staff admin page that lists them and marks them
  done, without opening Firebase.

## Questions for Aké (they don't block us starting)

1. **The London sign-up form** (`/london`, "I'm interested in London / Lagos /
   Both"): is it a **waitlist** for London news (saved with the forms), or
   should it be a **newsletter** sign-up (Brevo lists, Phase 1b)? Until we
   hear back, it's built as a waitlist, which can be moved to the newsletter
   later.
2. **Contact topics:** should some topics go to a different inbox (for
   example Press, or Partnership)? Today everything goes to
   office@akefestival.org, as decided.
3. **The Cloudflare account** ([guide 5](05-cloudflare-turnstile-setup.md)):
   the only thing the forms need from Aké before they go live.
4. **A line under each form** about how the data is used (final wording in Phase 6).

## Who does what

| Step | You | Claude | Aké |
|---|---|---|---|
| 0. Database check | Open the check locally and on the preview | Write it, then remove it | |
| 1–3. Build | Review | Write the code on `phase-1a-forms` | |
| 4. Local tests | Run them | Help, give the spam tests | |
| 5. Preview tests | Add Preview settings in Vercel, run the tests | Push the branch | |
| 6. Go live | Production settings, sign-off, merge | Final checks | Cloudflare account, answers above |
