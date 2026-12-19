# 11. The form emails: our coded designs, and swapping in Brevo templates

**Who:** Claude built the coded emails; **Kelechi** previews and tests them;
the **Aké team** can later replace any of them with a template made in Brevo.

## The short answer

Yes, the team can make the email templates in Brevo, and we can still send
emails today. Brevo accepts **either** of these when the website sends an email:

1. **Our own coded email** (the design lives in the website's code). This is
   what's used now.
2. **A Brevo template number**, plus the details to fill in (name, message,
   and so on). The design then lives in Brevo, and the team can change it
   without a developer.

The site uses the coded email **unless** a Brevo template number has been put
into Vercel. So the team can take their time, and switching later needs no
code change: just one setting.

## The emails, form by form

Every form sends the visitor a confirmation. Forms that need an answer
(contact, stands) also alert office@ (pressing Reply answers the visitor).

| Form | Visitor email | Office email | Vercel settings for Brevo templates |
|---|---|---|---|
| Contact (About) | "We've got your message" | "New contact message" | `BREVO_TEMPLATE_CONTACT_REPLY`, `BREVO_TEMPLATE_CONTACT_STAFF` |
| Stands (Aké London › Partners) | "Your Aké London stand application" | "New stand application" | `BREVO_TEMPLATE_STAND_REPLY`, `BREVO_TEMPLATE_STAND_STAFF` |
| Waitlist (Aké London pages) | "You're on the Aké waitlist" | None (the person is added to Brevo list #5 "Aké London – Waitlist" instead) | `BREVO_TEMPLATE_WAITLIST_REPLY` |

Stands and waitlist emails always use the Aké London design (blue).

## The two contact-form emails

| Email | Goes to | What it says | Vercel setting to swap in a Brevo template |
|---|---|---|---|
| **Message received** | The visitor | "Thanks, Ada. We've got your message", a copy of what they sent, a button to the festival | `BREVO_TEMPLATE_CONTACT_REPLY` |
| **New contact message** | office@akefestival.org | Name, email, topic, message, time, reference. Pressing **Reply** answers the visitor | `BREVO_TEMPLATE_CONTACT_STAFF` |

Both follow the website's look: white page, the Aké logo on top, **one**
colour band (red for Lagos; blue with the Aké London logo when the topic is
"Aké London"), Georgia headings and Arial text, thin grey lines, and the
address and socials at the bottom.

The logo is loaded from the public website
(`https://akefestivalredesign.vercel.app/images/brand/...` for now; the
`SITE_URL` address once it's set to an https address), because an email app
can't load pictures from your computer.

## On the website after sending

When the form sends, the fields clear and a modal opens, in the same style
as the newsletter welcome: "Thank you, Ada. Now check your email.", the
address the copy went to, and three short steps (look in your inbox or spam,
when we reply, office@ for anything urgent). The wording is in
`src/components/ui/form-sent-modal.tsx`.

## See the designs (Kelechi)

With `npm run dev` running, open:

- Visitor email, Lagos: `http://localhost:3000/api/dev/email-preview?t=contact-reply`
- Visitor email, London: `http://localhost:3000/api/dev/email-preview?t=contact-reply&city=london`
- Office email: `http://localhost:3000/api/dev/email-preview?t=contact-staff`
- Stands: `?t=stand-reply` and `?t=stand-staff`
- Waitlist: `?t=waitlist-reply`

These pages only exist on your computer; on the live site they say "Not found".

## How the team swaps in a Brevo template (Aké, later)

1. Brevo → **Transactional** → **Templates** → **New template**. (Transactional,
   not the Marketing/Campaign templates used for the newsletter.)
2. Design it. Wherever a visitor's detail should appear, type one of these
   exactly, with the curly brackets:

   | Type this | Shows |
   |---|---|
   | `{{ params.first_name }}` | First name, e.g. Ada |
   | `{{ params.name }}` | Full name |
   | `{{ params.email }}` | Their email |
   | `{{ params.topic }}` | What it's about (Aké Lagos, Press, …) |
   | `{{ params.message }}` | Their message |
   | `{{ params.received_at }}` | When it came in (Lagos time) |
   | `{{ params.submission_id }}` | Reference number in the database |
   | `{{ params.business }}`, `{{ params.category }}` | Stands only: business name, what they sell |
   | `{{ params.interest }}` | Waitlist only: London, Lagos or Both |

   (For stands, `name` and `first_name` hold the business name.)

3. Set the subject line in the template too (the coded subject isn't used
   when a Brevo template is). Sender: "Aké Arts & Book Festival"
   <office@akefestival.org>.
4. Save and **activate** the template. Note its number (shown as `#12` or in
   the address bar).
5. Kelechi: Vercel → Settings → Environment Variables → add
   `BREVO_TEMPLATE_CONTACT_REPLY` = that number (or `BREVO_TEMPLATE_CONTACT_STAFF`
   for the office email) → redeploy. To go back to the coded email, delete the
   setting and redeploy.

The reply-to address (office@ for the visitor email, the visitor for the
office email) is set by the website either way.

## Who does what

| Step | Kelechi | Claude | Aké |
|---|---|---|---|
| Coded emails | Preview, test | Built them | Approve the look |
| Brevo templates | Add the template number in Vercel | Help if a detail is missing | Design them in Brevo (whenever ready) |

## Emailing the waitlist (Aké team, when the line-up is announced)

Everyone who joins the London waitlist is added to the Brevo list
**"Aké London – Waitlist"** (#5), with their first name and what they're
interested in (field `WAITLIST_INTEREST`: London, Lagos or Both).

1. Brevo → **Campaigns** → **Create an email campaign**.
2. Recipients: the list **Aké London – Waitlist**. To reach only some people,
   make a segment first (Contacts → Segments → `WAITLIST_INTEREST` is
   "Lagos", for example).
3. Write the email (or start from the newsletter design), and send.

Brevo adds an unsubscribe link to every campaign; people who click it are
never emailed again, even if they join the waitlist a second time.
