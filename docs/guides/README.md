# Where we are: done, and what's left

Plain-English guides for the website's backend. **Kelechi** = you,
**Claude** = the AI assistant guiding you and writing the code, **Aké** =
the festival team and site owner. Finished setup guides are deleted, so
everything listed under "To do" is still to do.

*Last updated: 20 December 2026.*

---

## ✅ Done and working (test setup)

- **Email (Brevo):** domain verified, sender office@akefestival.org, Lagos
  and London lists.
- **Database (Firebase, staging):** forms and orders are saved there.
- **Robot blocker (Cloudflare Turnstile):** real keys, on every form.
- **Forms:** contact, stands and London waitlist save, email the office and
  confirm to the person.
- **Lagos shop checkout:** full addresses, delivery price from the state,
  Paystack payments in test mode, every order email, hourly reminders and
  cancellations.
- **Vercel keys:** all the test-setup keys, including `CRON_SECRET`.

## 📝 To do, in order

| # | What | Who | Guide |
|---|---|---|---|
| 1 | Check the **Test Webhook URL** in Paystack, and screenshot the Live one | Kelechi | [10, Step A](10-paystack-setup.md) |
| 2 | **Test a payment on your computer** (success, declined, cancel) | Kelechi, then tell Claude | [10, Step B](10-paystack-setup.md) |
| 3 | Two Vercel settings for test payments on the test site | Kelechi | [10, Step C](10-paystack-setup.md) |
| 4 | Commit and push the payment code, then test the webhook on the test site | Claude (asks you first), then Kelechi | [10, Step D](10-paystack-setup.md) |
| 5 | Test the reminder and cancelled emails | Kelechi | [14](14-shop-emails.md) |
| 6 | Send the owner the payment questions and bring back her answers | Kelechi | [16](16-payments-questions-for-ake.md) |
| 7 | Optional: add Brevo to the domain's SPF record (5 minutes) | Kelechi | [12](12-email-deliverability.md) |
| 8 | Newsletter designs in Brevo (the owner's confirmation template unlocks the sign-up box) | Kelechi / owner | [7](07-newsletter-designs.md) |
| 9 | Turn on 2-step verification on Google, Vercel, GitHub, Brevo, Paystack, Cloudflare | Kelechi | — |
| 10 | **Admin dashboard:** add `ADMIN_PATH`, `ADMIN_SECRET`, `ADMIN_EMAILS` in Vercel and `.env.local`, then sign in once and tell Claude how it went | Kelechi | [17](17-admin-dashboard.md) |

**On hold until you say so:** the production Firebase project (`ake-production`).
Claude will walk you through it when you're ready.

**Later:** the London payment gateway, London tickets, and
go-live (real prices, live Paystack key, privacy policy, backups). The full
list is in the [technical plan](../backend/README.md).

---

## Guides to read or share

| Guide | For |
|---|---|
| [1. How it all fits together](01-how-it-all-fits.md) | The big picture |
| [2. The newsletter](02-newsletter.md) | How sign-ups and the newsletter will work |
| [6. Vercel keys still to add](06-vercel-settings.md) | You |
| [11. The form emails](11-email-templates.md) | Swapping in Brevo templates later |
| [13. Where form entries go](13-where-form-entries-go.md) | **Share with the team** |
| [14. Shop emails](14-shop-emails.md) | Every order email, and how to test them |
| [15. How payments work](15-how-payments-work.md) | **Share with the team** |
| [16. Payments: questions for Aké](16-payments-questions-for-ake.md) | **Send to the owner** |
| [17. The admin dashboard](17-admin-dashboard.md) | You and the office (share the address in person, never in writing) |

## Golden rules

1. **Never paste a secret key** (Firebase, Brevo, Cloudflare, Paystack,
   `CRON_SECRET`) into a chat, email, WhatsApp or the code. Keys go only
   into Vercel or your own `.env.local`.
2. Accounts belong to **Aké**; Kelechi is added as a member.
3. Turn on **2-step verification** on every account.
