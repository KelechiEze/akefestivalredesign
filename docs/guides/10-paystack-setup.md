# 10. Paystack: what's left to do (test mode)

**Done already** (no need to repeat): you're in Book Buzz Foundation's
Paystack team, the test secret key is in Vercel and `.env.local`,
`CRON_SECRET` is in Vercel, and the payment code is built.

**Test mode** = fake cards, no real money. Everything below is in test mode.

---

## Step A: Check the Test Webhook URL in Paystack (2 minutes)

The webhook is Paystack messaging our website: "this order is paid".

1. Log in at **dashboard.paystack.com**. Check the name at the top left
   says **Book Buzz Foundation**.
2. Make sure the switch at the top says **Test mode** (not Live).
3. Left menu → **Settings** → **API Keys & Webhooks**.
4. Look at the **Test Webhook URL** box. It must say exactly:
   ```
   https://akefestivalredesign.vercel.app/api/paystack/webhook
   ```
   No spaces, `https`, and nothing after `webhook`. If it's different or
   empty, type it in and click **Save changes**.
5. Leave **Test Callback URL** empty.
6. **Don't touch the Live Webhook URL.** Book Buzz Foundation may use it
   for something else. Just take a screenshot of what it says and send it
   to Claude (it isn't secret).

That's it for Paystack's side. The address won't answer until our payment
code is on that site (Step D). Right now it gives "404 not found", which
is expected.

## Step B: Test on your computer

1. Run `npm run dev` and open http://localhost:3000/shop.
2. Make sure the shop shows **Shop Aké Lagos** (prices in ₦).
3. Add a few items → **Cart** → fill in your details (use **your own
   email**) → choose a state → **Pay**.
4. On Paystack's page (it says Test mode), pay with the test card:

   | Field | Value |
   |---|---|
   | Card number | `4084 0840 8408 4081` |
   | Expiry | any future date, e.g. `12/30` |
   | CVV | `408` |
   | PIN / OTP (if asked) | `0000` / `123456` |

5. You should see **"Your order is paid"**, and the cart empties.
6. Check that you got the **[TEST]** receipt, and that the **[TEST]** office
   alert reached the `STAFF_NOTIFY_EMAIL` addresses.
7. Try a **declined** card (from Paystack's "Test Payments" docs page).
   You should see "Your payment didn't go through", get one email about
   it, and still have your cart.
8. Start a payment and press **Cancel** on Paystack's page. You're back in
   the cart.

On your computer, Paystack's webhook can't reach you. That's fine: the
"paid" page checks with Paystack itself.

Tell Claude how each step went (and whether **Paystack itself** emailed you
anything). Claude fixes anything that's off.

## Step C: One Vercel setting for the test period

Right now, **akefestivalredesign.vercel.app is our test site**, even
though Vercel calls it "Production". The real akefestival.org isn't on it
yet. For payments to work there in test mode, Production needs the test
key and a "yes, test mode on Production is OK for now" switch:

1. vercel.com → the project → **Settings → Environment Variables**.
2. Find `PAYSTACK_SECRET_KEY` → **Edit** → tick **Production** too → Save.
3. **Add** a new one:
   - Key: `PAYSTACK_ALLOW_TEST_IN_PRODUCTION`
   - Value: `1`
   - Tick **Production** only.
   - Save.

At go-live, Claude will remind you to delete this switch and replace the
test key with the live one. The website refuses a test key on Production
without the switch, to stop anyone accidentally launching in test mode.

## Step D: Put the payment code on the test site, then test the webhook

Claude will commit the code and, with your OK, push it so it goes live on
akefestivalredesign.vercel.app. Then:

1. Open https://akefestivalredesign.vercel.app/api/paystack/webhook in your
   browser. It should now say **"405"** or **"Method not allowed"**. That
   means the address exists and is waiting for Paystack (a 404 would mean
   the code isn't there yet).
2. Do Step B again on the test site (instead of localhost).
3. In Paystack → **Transactions** → open your test payment → the
   **webhook** should show as delivered (**200**).

When all of that passes, test payments are done. 🎉

## Paystack fees: who pays, and where to see them

- Paystack keeps a small fee from every real payment (for local cards, about 1.5% + ₦100, capped at ₦2,000; check paystack.com/pricing for current rates).
- The customer pays the normal price. Paystack takes its fee and sends the rest to **Book Buzz Foundation's** bank account. Book Buzz carries the fee.
- Example: a ₦10,000 order → ₦250 fee → **₦9,750 received**.
- The admin dashboard shows all three figures (**Customer paid**, **Paystack fee**, **Received**) on each order, on the Payments page, and in the Excel download.
- An order paid before fees were recorded says "Not recorded yet": open it and press **Check with Paystack** to fill it in.
- In test mode no real money moves, so these fees are only examples.

## Later, at go-live (not now)

- Book Buzz Foundation gives you the **live** key, by phone or in person
  (never in a chat). It replaces the test key on Production, and
  `PAYSTACK_ALLOW_TEST_IN_PRODUCTION` is deleted.
- Agree with Kehinde about the **Live Webhook URL** (see your screenshot
  from Step A).
- The owner's answers to [guide 16](16-payments-questions-for-ake.md).

More detail on the emails: [guide 14](14-shop-emails.md).
