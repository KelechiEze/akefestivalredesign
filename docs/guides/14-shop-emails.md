# 14. Shop emails: who gets what, and when

**Status: built** (19 Dec 2026), Lagos shop. Test them with guide 10, Step 7.

When someone buys from the shop, two systems can send emails: **our
website** (through Brevo, from office@akefestival.org) and **Paystack**
itself. This page lists every one.

## Every email

| Email | Who gets it | When | Sent by |
|---|---|---|---|
| **Order confirmed** (the receipt) | the customer | the moment Paystack confirms the payment | our site |
| **New paid order** | everyone in `STAFF_NOTIFY_EMAIL` (office@, you) | the same moment | our site |
| **Payment didn't go through** | the customer | their card was declined | our site |
| **Finish your order** (one reminder) | the customer | they pressed Pay but didn't finish, 2 hours ago | our site |
| **Order cancelled** | the customer | still not paid after 24 hours | our site |
| Paystack payment receipt | the customer | after paying, if Book Buzz Foundation's account has it on | Paystack |
| Paystack transaction alert | Book Buzz Foundation's account owner | after each payment, if their account has it on | Paystack |
| On its way / ready to collect / refunded | the customer | staff change the order's status | **coming in Phase 4** (staff admin) |

Every email from our site:
- Is sent **once** per order, even if the page is refreshed or Paystack
  messages us twice.
- Comes from **office@akefestival.org**. When a customer presses Reply,
  it goes to office@. When the office presses Reply on an order alert, it
  goes to the customer.
- Has the order number, the items, the delivery and the total.

The not-paid emails have a **"Return to your cart" / "Try again"** button.
It puts the same items back in the cart, even on a different phone or
computer.

## Test orders say TEST

While the site uses Paystack's **test** key, every order email has
**[TEST]** at the start of the subject and a yellow box saying *"Test
order: no money was taken. Don't pack or send anything."* This is so the
office never packs a test order. It disappears by itself when the live key
goes in at go-live.

## Why a customer may get two emails after paying

Paystack can send its own payment receipt, and we send our order
confirmation. That's normal for online shops: Paystack's email confirms
**the money**, and ours confirms **the order** (what's coming and how).
Our email says this, so nobody is confused.

We **leave Paystack's settings as they are**, because they're switches for
Book Buzz Foundation's whole account. Changing them would affect their
other payments too.

To **look** (don't change): Paystack dashboard → **Settings →
Preferences**:
- "Email receipts to customers": whether customers get Paystack's receipt.
- "Transaction receipts" / notifications: whether the account owner gets
  an email for every payment.

When you test, note whether Paystack sends anything in **test mode**.
Paystack's help pages don't say, and we'll write the answer here.

## The daily check (needs `CRON_SECRET`)

Once a day (about 8am Lagos time), Vercel runs a check on unpaid orders.
Vercel's free Hobby plan allows only one run a day; on the Pro plan it can
go back to every hour (change `vercel.json` to `0 * * * *`). For each one, it first
asks Paystack "was this paid?", then:

- **Paid after all** (Paystack's message never arrived): marks it paid and
  sends the receipt and the office alert.
- **Declined:** marks it failed and sends "didn't go through".
- **2 hours old or more:** sends the one reminder (at the next daily run, so
  between 2 and 26 hours after they started).
- **24 hours old or more:** cancels it and sends "order cancelled" (between
  24 and 48 hours).

It runs on the Vercel site (`CRON_SECRET` is set).

## How to test each email

**See them without buying:** with `npm run dev` running, open these:

- http://localhost:3000/api/dev/email-preview?t=order-receipt
- …`?t=order-staff`
- …`?t=order-failed`
- …`?t=order-reminder`
- …`?t=order-cancelled`

**For real, with fake cards** (use your own email at checkout):

1. **Paid:** pay with the success card. You get the receipt, and the
   office list gets the alert, both marked [TEST].
2. **Declined:** use a declined test card from Paystack's test-cards page.
   You get "didn't go through" once, even if you refresh the page.
3. **Reminder and cancelled, without waiting hours:**
   - Add these lines to `.env.local` and restart `npm run dev`:
     ```
     CRON_SECRET=any-long-random-text
     ORDER_REMINDER_AFTER_MIN=1
     ORDER_CANCEL_AFTER_MIN=3
     ```
   - Start a payment, then close Paystack's page without paying.
   - After 1 minute, run this in Terminal (with your own text after
     `Bearer`):
     ```
     curl -H "Authorization: Bearer any-long-random-text" http://localhost:3000/api/cron/orders
     ```
     You should get the reminder.
   - After 3 minutes, run it again. You should get "order cancelled".
     Running it a third time sends nothing.
   - Open the email's button in another browser. The cart fills up again.
   - Remove the two `ORDER_…` lines when you're done. They're ignored on
     the live site anyway.

## Who does what

| Step | Who |
|---|---|
| Build the emails, the daily check and the "Return to your cart" link | **Claude** (done) |
| Test every email and note what Paystack sends in test mode | **Kelechi** |
| Status emails (on its way, ready to collect, refunded) | **Claude**, Phase 4 |
