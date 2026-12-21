# 19. Follow-ups from the 21 December meeting

What changed on the site after the meeting, and what is still waiting for
someone. **Kelechi** = you, **LS** = the festival director,
**Comms** = the comms team.

---

## 1. Adding people to the admin dashboard

The dashboard now has two kinds of user:

- **Owners** can do everything, including the **Security** and **Users**
  pages. The owners are the emails in the `ADMIN_EMAILS` setting in Vercel.
  This can't be changed from inside the dashboard, so nobody can make
  themselves an owner.
- **Team users** are added by an owner on the new **Users** page. For each
  area of the dashboard, a team user gets one of three levels: **No access**,
  **View**, or **View and edit**.

**To add someone** (once LS has sent the email addresses):

1. Sign in to the dashboard as an owner and click **Users** in the sidebar
   (under "Watch").
2. Under **Add a user**, type their name and email, then pick a starting set:
   - **Manager:** everything except Security and Users
   - **Shop:** orders, payments, customers and stock
   - **Comms:** form entries, newsletter and emails
   - **Viewer:** can look at everything but change nothing
3. Click **Add user**. They can now sign in at the dashboard address with
   that email. They get a 6-digit code by email the first time.
4. To fine-tune someone, change the level for any area on their card, then
   click **Save**.

**Pausing and removing:**

- Setting someone to **Paused**, or lowering their access, signs them out
  straight away.
- **Remove** stops them signing in at all.

If someone opens a page they don't have access to, they see a "No access"
page listing the pages they can open.

## 2. Book covers that need sharper files (LS / Comms)

These covers look soft on modern screens, because the files we have are
small. akefestival.org, Ouida Books and Open Library don't offer bigger
versions, so they need to come from Aké or the publishers.

**What to send:** the front cover as JPG or PNG, **at least 800 pixels
wide**, with the same file name as below. Kelechi puts them in
`public/images/books/` (or `public/images/books/review/` for the Review
covers), and the site picks them up as they are.

- **Aké Review covers (about 300 pixels wide now):**
  - `ake-review-2014.jpg` to `ake-review-2025.jpg`: every year in that range
    except 2026, which is already fine.
- **Festival book covers on the home page (400 pixels wide now):**
  - A_Womans_Body_is_a_Country, Africa_is_not_a_Country, And_After_Many_Days,
    City_of_Memories, Dibi_Anitafika_Dubbin_Poetry, Heir_of_the_Shadow
  - It_Comes_In_Waves, Kill_The_Poet_Save_The_World, Leave_Your_Mes_At_Home,
    Ours (Philip B Williams), The_Bone_River, The_Fist_Of_Memory
  - The_Havoc_of_Choice, The_World_Beyond_Digital_Rights_Management,
    There_is_Goodness_Waiting_at_Home, Touched, Wander_like_a_queen,
    Where_You_Go_I_Will_Go
  - Whyteface, a_poets_attempt_freeze_time, africa, asantewa_book,
    building_beyond_you, death_of_the_author, firstborn_of_the_sun, grace
  - iyanu, nudi_branch, on_close_examination, sanya_oyin,
    the_comfort_of_distant_stars, thelieswetell

## 3. Photos on the London pages

There are no photos from an Aké London festival yet, and the Aké Lagos photos
have been taken off the London pages. In their place are photos of
**Gateway House and Woolwich**, from Wikimedia Commons. Their Creative Commons
licences let us use them only if each photo shows its photographer's name,
so every one carries a small "Photo: …" credit.

When Comms has the festival's own London photos, swap them in. The files are
in `public/images/london/`, and the list with the credits is `londonPhotos`
in `src/lib/site/pages.ts`.

The London gallery is empty and ready, with three categories: **Book Japan,
Discussion and Eat the Book**.

## 4. Page text for LS to review

The spreadsheet is **`docs/content/ake-page-text-for-review.xlsx`**. It holds
every piece of text on the site, page by page (about 1,300 rows), including
the text that only shows after a click.

LS fills in three columns for each row: **Keep / Change / Remove**, the new
wording, and comments. The Summary sheet shows how far she has got. Send the
file back to Claude and the changes will be made exactly as written.

## 5. Waiting on LS

- [ ] Corrected festival icon (favicon)
- [ ] Festival-history infographic (it replaces "Fourteen years of Aké" on About Us)
- [ ] UK ticket tiers ✅ received and live on /london/tickets. Still needed:
  the ticketing service, and refund and accessibility details
- [ ] Stripe account for the London shop and tickets
- [ ] Email addresses of the people who need the dashboard (then section 1 above)
- [ ] Review the page-text spreadsheet (section 4)
- [ ] Privacy policy:
  - it is written as a draft on About Us
  - the two keeping periods marked "proposed" (2 years for messages,
    6 years for orders) need her decision
- [ ] Confirm three things:
  - the spelling of "Book Japan" and "Temin Showudio"
  - which tier (Partner, Sponsor or Supporter) each collaborator belongs to

## 6. Waiting on Comms

- [ ] Guest-interview links in the tracking sheet. The interviews now sit on
  **Watch on demand → Interviews**.
- [ ] Partner, sponsor and supporter details: name, tier, festival, and logo
  (SVG or PNG on a transparent background)
- [ ] The festival's own photos for the London pages (section 3) and any
  other unsuitable photos they spot
