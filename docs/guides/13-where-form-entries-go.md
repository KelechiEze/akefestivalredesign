# 13. Where form entries go, and how the emails work

**For:** Kelechi and the Aké team. No technical knowledge needed.
**Last updated:** 19 December 2026.

This guide explains what happens when someone fills in a form on the
website: where their details are kept, which emails go out, and how the
team can find people and email them later.

---

## The short version

When someone sends a form, three things happen:

- **It's saved** in the website's database (**Firebase**). This is the full record: everything they typed.
- **Emails go out** through **Brevo**: a confirmation to the person, and (for forms that need an answer) an alert to office@akefestival.org.
- **They're filed** in a **Brevo list** for that form, in a **Lagos** or **London** folder, so the team can find them, and (for the waitlist) email everyone at once.

Think of it like a festival office:
- **Firebase** is the filing cabinet: every form, in full, kept safe.
- **Brevo** is the post room: it sends the letters, and keeps the address book.
- **office@akefestival.org** is the front desk: it gets told when someone needs an answer.

---

## Form by form

| Form | Where on the site | Saved in Firebase as | Person gets | office@ gets | Brevo list |
|---|---|---|---|---|---|
| **Contact** | About page, "Contact us" | `contact` | "We've got your message" + a copy of it | "New contact message" | **Aké Lagos – Contact** or **Aké London – Contact** (see below) |
| **Stands** | Aké London › Partners | `vendors` | "Your Aké London stand application" | "New stand application" | **Aké London – Stands** |
| **Waitlist** ("Line-up announced soon") | Aké London pages | `waitlist` | "You're on the Aké waitlist" | Nothing (no reply needed) | **Aké London – Waitlist** |
| **Newsletter** ("Stay close to the story") | Footer, News page | Not built yet | (later) | (later) | Aké Lagos Newsletter / Aké London Newsletter |

**How a contact message picks Lagos or London:** the contact form is one
form for both festivals. The person chooses what it's about:
- **"Aké London"** → filed in **Aké London – Contact**
- **Anything else** (Aké Lagos, Partnership, Press, Stands and vendors) → filed in **Aké Lagos – Contact**, since Aké is based in Lagos

On every form, the person also sees a pop-up on the website saying "Now
check your email", so they know it worked.

---

## 1. Firebase: the full record

- Every form entry is kept in Firebase, in a section called **`submissions`**.
- Each entry has: which form it came from, everything the person typed, their email, the date and time, and a status (`new`, `read`, `done`).
- **This is the only place the full message is kept.** For example, the text of a contact message is here, not in Brevo.

**How to look at it today:**
1. Go to **console.firebase.google.com** and open the Aké project.
2. Left menu → **Firestore Database** → **submissions**.
3. Click an entry to see everything in it.

**Coming later:** a simple staff page on the website where the team can
read entries, mark them done and download them as an Excel file, without
opening Firebase.

---

## 2. Brevo: the emails

Brevo sends every email the website sends. Two kinds:

**Automatic emails (sent by the website, one at a time):**
- The confirmation to the person who filled in the form.
- The alert to office@akefestival.org (contact and stands only).
- These are called **transactional** emails. Nobody has to press send.
- They're sent **from** office@akefestival.org, so if the person replies, the reply lands in office@.
- On an office alert, pressing **Reply** writes straight back to the person.

**Campaign emails (written and sent by the team, to many people at once):**
- For example: "The Aké London line-up is here!" to everyone on the waitlist, or the quarterly newsletter.
- The team writes these in Brevo and chooses which list to send to.
- Brevo adds an **unsubscribe** link to every campaign. Anyone who clicks it is never sent campaigns again.

**To check an automatic email was delivered:** Brevo → **Transactional** →
**Logs**. It shows each email: delivered, opened, bounced or blocked.

---

## 3. Brevo: the lists (the address book)

In Brevo → **Contacts** → **Lists**, everything is sorted into two folders:

**📁 Aké Lagos**
- **Aké Lagos – Contact**: people who sent a contact message not about London
- **Aké Lagos Newsletter**: Lagos newsletter subscribers (when the newsletter is switched on)

**📁 Aké London**
- **Aké London – Contact**: people who sent a contact message about Aké London
- **Aké London – Stands**: businesses that applied for a stand
- **Aké London – Waitlist**: people waiting for the London line-up
- **Aké London Newsletter**: London newsletter subscribers (when switched on)

**What Brevo keeps about each person:**
- Their **email** and **first name**.
- What they chose, in these fields:
  - `CONTACT_TOPIC`: what their contact message was about
  - `STAND_BUSINESS` and `STAND_CATEGORY`: business name, and what they sell
  - `WAITLIST_INTEREST`: London, Lagos or Both
- **Not** the full message. That stays in Firebase.

**One person can be on several lists.** If Ada joins the waitlist and
later sends a contact message, she's one contact in Brevo, on both lists.

---

## 4. Which lists can the team send emails to?

This matters for the law (UK GDPR in London, the Nigeria Data Protection
Act in Lagos): you may only send marketing emails to people who asked for
them.

| List | Send campaigns to it? | Why |
|---|---|---|
| Aké London – Waitlist | ✅ **Yes**, about the line-up and early bird tickets | They signed up to hear exactly that |
| Aké Lagos / London Newsletter | ✅ **Yes** | They subscribed (and confirmed by email) |
| Aké Lagos – Contact / Aké London – Contact | ❌ **No** | They asked a question, not to be on a mailing list. Reply to them one to one |
| Aké London – Stands | ❌ **No campaigns.** Emails about *their stand* are fine | They applied for a stand, not for news |

So the contact and stands lists are for **finding and keeping track of
people**, not for newsletters.

---

## 5. How to email the waitlist (when the line-up is announced)

1. Brevo → **Campaigns** → **Create an email campaign**.
2. **Recipients:** choose the list **Aké London – Waitlist**.
   - To email only some people (for example only those interested in Lagos): first go to **Contacts → Segments**, make a segment where `WAITLIST_INTEREST` is "Lagos", and send to that instead.
3. Write the email, or start from the newsletter design.
4. Send a test to yourself first, then send.

---

## Questions people ask

**Someone says they never got the confirmation email.**
- Ask them to check spam or promotions.
- Look in Brevo → Transactional → Logs for their address.
- Their entry is still safely saved in Firebase either way.

**Someone wants their details deleted.**
- Delete their entry in Firebase (Firestore → submissions).
- Delete them in Brevo (Contacts → search their email → delete).
- Both are needed, because they're kept in both places.

**Someone fills in the same form twice.**
- It's saved twice in Firebase, as two entries.
- In Brevo they're still one contact (their details are just updated).

**What stops spam or robots?**
- An invisible "are you human" check (Cloudflare Turnstile).
- A hidden trap field that only robots fill in.
- A limit of 5 sends per form, per hour, from one person.

**What if Brevo is down when someone sends a form?**
- The entry is saved in Firebase first, so nothing is lost.
- Only the emails or the list filing would be missed, and the developer
  can see that in the website's logs.

---

## Who looks after what

| Thing | Who |
|---|---|
| The forms, emails and list filing (the code) | Kelechi (developer) |
| Brevo account, lists and campaigns | Aké team |
| Reading and answering contact messages and stand applications | Aké team (office@akefestival.org) |
| Firebase account | Aké (owner), Kelechi (member) |

Related guides: [11 – the email designs](11-email-templates.md),
[12 – keeping emails out of spam](12-email-deliverability.md).
