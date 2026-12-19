# 2. The newsletter, in plain terms

Think of it like a **magazine**.

## The pieces

- **The website's News page is the magazine's articles.** That's where the stories live.
- **Brevo is the post office.** It holds the list of people who want the
  magazine, and it delivers it to their inboxes.
- **The newsletter is the envelope.** It holds a few of the latest stories,
  each with a short summary and a "Read more" button that takes the reader to
  the full story on the website.

## How someone joins

1. A visitor types their email into the sign-up box on the website and picks
   Lagos, London or both.
2. They get an email that says "please confirm".
3. They click it, and Brevo puts them on the right list **automatically**.
   Nobody at Aké has to type anything.

## How the newsletter gets sent (four times a year)

1. Someone at Aké opens Brevo.
2. They open the ready-made newsletter design we'll set up, one for Lagos and
   one for London.
3. They drop in a few recent News stories from the website: picture,
   headline, a short summary and a link.
4. They click **Send**, and everyone on that list gets it.

Later, in the last phase of the build (the content system), step 3 happens by
itself, so they only check it and click Send.

## Does the owner have to add people?

- **New people: no.** The website adds them automatically.
- **Her old mailing list: yes, but only once.** She uploads it into Brevo at
  handover, and we give her simple steps. (Only people who agreed to receive
  emails; Lagos people to the Lagos list, London people to the London list.)

## Does she have to pay?

- **Now: no.** Brevo is free while we build and test.
- **After launch: probably a small amount,** around $9 a month. The free plan
  only sends 300 emails a day. If her list has, say, 2,000 people, the free
  plan can't send the newsletter to all of them on the same day.
  Check current prices on brevo.com/pricing before quoting.

## Who does what

| Step | Who |
|---|---|
| Sign-up box on the website connected to Brevo | **Claude** writes it, **Kelechi** tests it |
| Confirmation ("please confirm") email in Brevo | **Kelechi** creates it in Brevo with Claude's steps; **Aké** approves the wording |
| Ready-made Lagos and London newsletter designs | **Kelechi** builds them in Brevo with Claude's help ([guide 7](07-newsletter-designs.md)) |
| Importing the old mailing list | **Aké** (the owner), with a handover guide |
| Writing and sending each newsletter | **Aké**, quarterly |

## Settings already decided

- Sender: "Aké Arts & Book Festival" <office@akefestival.org>
- Lists in Brevo: **Aké Lagos Newsletter (ID 3)** and **Aké London Newsletter (ID 4)**
- Sent quarterly, written by the Aké team
