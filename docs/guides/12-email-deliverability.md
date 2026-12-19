# 12. Keeping the website's emails out of spam

**Who:** Kelechi (DNS change and tests), Claude (the emails themselves).
**Checked:** 19 Dec 2026.

## The honest answer first

Nobody can *guarantee* an email never lands in spam: Gmail, Outlook and
Yahoo each decide for themselves, and they also learn from what each person
does. What we *can* do is tick every box they look at, so our emails are
trusted, and test before anyone else sees them. Done properly, that means
inbox almost every time.

Think of it like a letter: the inbox checks the **envelope** (is this
really from akefestival.org?), the **letter** (does it look like a real
person's email, not an advert?) and the **reputation** (have people opened
it, or marked it as spam?).

## 1. The envelope: is it really from akefestival.org?

| Check | What it means, simply | Status |
|---|---|---|
| **Brevo code** | Tells Brevo we own the domain | ✅ Done |
| **DKIM** (two `brevo._domainkey` records) | A tamper-proof signature on every email saying "akefestival.org sent this" | ✅ Done. This is the most important one |
| **DMARC** | The domain's rule for forged emails. `p=none` = "just report, don't block" | ✅ Done (right for now) |
| **SPF** | The list of services allowed to send as akefestival.org | ⚠️ **Brevo isn't on the list.** Not required (DKIM covers us), but adding it is a small extra tick |

### Kelechi: add Brevo to SPF (5 minutes, optional but recommended)

1. Log in to **Bluehost** → Domains → akefestival.org → **DNS**.
2. Find the **TXT** record whose value starts with `v=spf1`. There must
   only ever be **one** of these. Edit it, don't add a second.
3. Change its value from

   ```
   v=spf1 include:zohomail.com +a +mx +ip4:162.241.252.242 +include:_spf.google.com ~all
   ```

   to (one addition, just before `~all`):

   ```
   v=spf1 include:zohomail.com +a +mx +ip4:162.241.252.242 +include:_spf.google.com include:spf.brevo.com ~all
   ```

4. Save. It can take up to a few hours to apply.

(This keeps everything that sends today working: Google Workspace, Zoho,
the server. Checked: it stays well inside SPF's limit of 10 lookups. If
Aké no longer uses Zoho Mail, `include:zohomail.com` could be removed one
day, but that's their call, not needed now.)

## 2. The letter: do our emails look trustworthy?

Already built into every email the site sends:
- Sent **from** office@akefestival.org, a real, verified address, with a
  real **reply-to**.
- A **plain-text version** alongside the designed one (spam filters like that).
- Clear subject lines, no ALL CAPS, no "FREE!!!", no link shorteners.
- The visitor's own details only, every value made safe (no hidden links).
- One logo picture and real text (not one big image).

One thing improves on its own at launch: today the logo and links point to
`akefestivalredesign.vercel.app`, a different address from the sender's
akefestival.org. Once the site moves to akefestival.org, everything matches.

## 3. Test before anyone else sees them (Kelechi)

### Test A: score the email (mail-tester.com)

1. Open **https://www.mail-tester.com**. It shows a one-off email address.
   Copy it.
2. On the site (localhost or the Preview), fill in the contact form and use
   **that address** as the email. Send.
3. Back on mail-tester, click **Then check your score**.
4. Aim for **9/10 or more**. It lists anything to fix. Send Claude a
   screenshot if it's lower.

Do this once for each form (contact, stands, waitlist).

### Test B: real inboxes

Send each form to a **Gmail** address, an **Outlook/Hotmail** address and,
if you have one, a **Yahoo** address.
- In the inbox: great.
- In spam: click **Not spam** (and add office@akefestival.org to the
  contacts). Tell Claude which form and which inbox, and run Test A on it.

### Test C: did Brevo deliver it?

Brevo → **Transactional** → **Logs** (or **Email** → **Logs**) shows every email:
*Delivered*, *Opened*, *Soft bounce*, *Blocked*. If an email never arrived,
this says why.

### office@'s own alerts

The office alerts go *from* office@ *to* office@. If Google ever puts one
in spam, in that Gmail make a filter: **From** `office@akefestival.org`,
**Subject** `New` → **Never send it to Spam**.

## 4. Later (at go-live)

- Once the site is on akefestival.org, run Test A again.
- After a few weeks of clean sending, DMARC can move from `p=none` to
  `p=quarantine` (forged emails go to spam). Not before.

## Who does what

| Step | Kelechi | Claude | Aké |
|---|---|---|---|
| DKIM, DMARC, Brevo code | Done | | |
| Add Brevo to SPF | Edit the record in Bluehost | Checked the new value | Okay the DNS change if they manage the domain |
| Email content | | Built the emails to these rules | |
| Tests A–C | Run them | Fix anything they flag | |
