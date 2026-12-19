# 7. Building the Lagos and London newsletter designs in Brevo

**Who:** Kelechi builds them in Brevo; Claude guides. **Aké** approves the look.
**Result:** two saved templates the team reuses every quarter. They only swap
in the stories and press Send.

Build **Lagos first**, then copy it to make London.

---

## Before you start: the brand settings

| Thing | Lagos | London |
|---|---|---|
| Logo file (in the project) | `public/images/brand/ake-logo.png` | `public/images/brand/ake-london-logo.png` |
| Main colour (headings, buttons, colour band) | Aké red `#AD1F1F` | Logo blue `#0A229D` |
| Dark colour | Brown `#60100F` | Navy `#061566` |
| Website link | `https://akefestival.org/lagos` | `https://akefestival.org/london` |
| News link | `https://akefestival.org/lagos/news` | `https://akefestival.org/london/news` |

Shared by both:
- Text colour `#1D1515`, light grey lines `#E7E1DF`, white background.
- Fonts: **Georgia** for headlines (the website's editorial serif) and **Arial**
  for body text (closest to the website's Inter). Email apps don't load
  website fonts, so these standard fonts look the same in every inbox.
- Sender: "Aké Arts & Book Festival" <office@akefestival.org>.
- Socials: Instagram `https://www.instagram.com/akefestival/`, X `https://x.com/akefestival`,
  Facebook `https://www.facebook.com/akefestival`, YouTube `https://www.youtube.com/@AkefestivalOrg/`.

The site isn't live on akefestival.org yet. The links will work after
launch, which is also when the first newsletter goes out.

---

## Step 1: Fill in the company details (once)

Every marketing email must show who sent it and a postal address (it's the law,
and Brevo requires it). The footer reads them from here.

1. Brevo → click **your account name / the "L" icon** (bottom left) → **Profile** (or
   **Settings → General / Company**, depending on the menu).
2. Company name: **Aké Arts & Book Festival**. Address: Aké's office address
   (ask the team if you don't have it). Website: `https://akefestival.org`.
3. Save.

## Step 2: Create the Lagos template

1. Left menu → **Marketing → Templates** → **Create a template**.
2. Click the **pencil** next to "New template" and rename it `Aké Lagos Newsletter – design`.
3. Fill in the right-hand side:
   - **Sender email:** `office@akefestival.org` (pick it from the list; not director@ or any other).
   - **Sender name:** `Aké Arts & Book Festival`
   - **Subject line:** `News from Aké Lagos` (the team changes it each time; keep it under 35 characters).
   - **Preview text:** `The latest stories from Aké Arts & Book Festival.`
   - **Show advanced settings → Reply-to:** `office@akefestival.org`.
4. Click **Add content** → choose the **Drag & drop editor** → **start from blank**.

## Step 3: Set the global style

In the editor, open the **Settings / Design / Global styles** panel (paintbrush icon):

- Background colour: `#FFFFFF`. Content width: **600px**.
- Text: Arial, 16px, line height 1.6, colour `#1D1515`. Headings: Georgia, colour `#1D1515` (red is kept for buttons, links and the colour band, so it stays special).
- Links: `#AD1F1F`.
- Buttons: background `#AD1F1F`, text white, fully rounded corners (pill shape, like the website).

## Step 4: Add the blocks, top to bottom

Drag each block from the **Content** panel on the left.

| # | Block | What to put in it |
|---|---|---|
| 1 | **Image** | Upload `ake-logo.png`. Width about **220px**, centred. Link: the website link. Alt text: `Aké Arts & Book Festival`. Space above: 30px. |
| 2 | **Divider** | Thin line, `#E7E1DF`. |
| 3 | **Title** | `News from Aké Lagos` |
| 4 | **Text** | `[Season] 2027 · The latest stories from the festival.` (The team changes the season each time.) |
| 5 | **Image** | The **main story's** picture, full width. Link: the story's page. Alt text: the story title. |
| 6 | **Title** (smaller, H2) | The main story's headline. |
| 7 | **Text** | 2–3 sentences summarising the story. |
| 8 | **Button** | `Read the story` → the story's page. |
| 9 | **Divider** | |
| 10 | **Image + text (side by side)** | Second story: picture left; headline, one-sentence summary and a `Read more →` link right. |
| 11 | **Image + text (side by side)** | Third story, same as above. |
| 12 | **Button** (outline or text link) | `All Lagos news` → the News link. |
| 13 | **Section with a colour background** | Background `#AD1F1F`, white text: a title such as `Aké Festival 2027`, one line, and a **white** button `Visit Aké Lagos` (red text) → the website link. This is the newsletter's one colour section, like the website. |
| 14 | **Social** | Instagram, X, Facebook, YouTube with the links above. Icons in brown `#60100F` or black. |
| 15 | **Footer** (Brevo's own footer block) | Keep the **unsubscribe link** and the address. Add: `You're receiving this because you signed up at akefestival.org. Questions? office@akefestival.org` |

For now, fill the story blocks with **any current News stories from the website**
as examples. The team replaces them each quarter.

Click **Save & quit**.

## Step 5: Make the London copy

1. Templates list → the Lagos design → **⋯ → Duplicate**.
2. Rename it `Aké London Newsletter – design`, then open it.
3. Change:
   - Logo → `ake-london-logo.png`, linked to the London website link.
   - Global style: headings, links and buttons → `#0A229D`.
   - Title → `News from Aké London`; button 12 → `All London news` → London news link.
   - Colour section → background `#0A229D`; button `Visit Aké London`.
   - Social icons → navy `#061566` or black.
4. **Save & quit**.

## Step 6: Test both

1. Open each template → **Send a test** → to office@akefestival.org and your own email.
2. Check on a **phone** and a **computer**, in Gmail if possible:
   - the logo is sharp, colours are right, buttons are easy to tap
   - every link opens the right page (after launch)
   - the unsubscribe link is there
3. Send screenshots to the Aké team for approval.

---

## How the team will use them each quarter (for the handover)

1. **Campaigns → Create campaign → Email**.
2. Name: e.g. `Lagos – Spring 2027`. Recipients: **Aké Lagos Newsletter** (or London).
3. Sender: office@akefestival.org. Subject: e.g. `New from Aké: [main story]`.
4. Design: **Saved templates → Aké Lagos Newsletter – design**.
5. Swap in this quarter's stories (picture, headline, summary, link).
6. **Send a test** to office@ → check → **Schedule** or **Send now**.

Later (Phase 7), step 5 fills itself from the website's News feed.
