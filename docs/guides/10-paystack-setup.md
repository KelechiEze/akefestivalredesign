# 10. Paystack setup (test mode)

**Status: invite received** (18 Dec 2026). Kehinde Olukoju invited Kelechi
to the **Book Buzz Foundation** team on Paystack (the foundation behind
Aké). Next step: accept the invite, then copy the **test** secret key into
Vercel and `.env.local`.

Paystack is the payment page for the Lagos shop. The customer clicks "Pay",
goes to Paystack's own page, pays by card, bank transfer or USSD, and comes
back to our site. Card details never touch our website.

**Test mode** is a practice version of Paystack. It uses fake cards and no
real money moves. We build and test everything in test mode. Live mode
only gets switched on at go-live (Phase 6).

## Can we start now?

- **Getting the keys: yes, now.** Test mode works even if Aké's business
  account is still being approved.
- **Writing the payment code: not yet.** In the plan, payments are Phase 3.
  They need the orders that Phase 2 creates, and Phase 2 comes after the
  forms (Phase 1). So: get the keys ready now, and the code comes in order.

## Step 1: Accept the invite (Kelechi)

1. Open the email "You have been invited to join an integration on
   Paystack" (from noreply@paystack.com) and click the green
   **Set up my account** button.
2. Create your Paystack login (your name, a strong password), or sign in
   if you already have one. The invite link may expire, so do this soon.
   If it has expired, ask Kehinde to send it again.
3. Turn on **2-step verification**: click your name (top right) →
   **Settings** / **Security** → 2FA.
4. Check you're in the right business: the name at the top left should
   say **Book Buzz Foundation**. If you belong to more than one business,
   switch to Book Buzz Foundation there.

You can ignore the email's "Developer Quick Links". The "Paystack Test
Keys" link just goes to the page in Step 3.

## Step 2: Switch to Test mode (Kelechi)

At the top of the dashboard, there's a **Test mode / Live mode** switch.
Make sure it says **Test mode**. Stay in Test mode for everything below.

## Step 3: Copy the test secret key (Kelechi)

1. Left menu → **Settings** → **API Keys & Webhooks**.
2. You'll see two test keys:
   - **Test Public Key** (`pk_test_…`): **we don't need it.** Our site
     sends people to Paystack's own page, so the public key isn't used.
   - **Test Secret Key** (`sk_test_…`): **this is the one.** Click to
     reveal and copy it. Never paste it in chat, email or WhatsApp.
3. If you can't see the keys, your role in Aké's team doesn't allow it.
   Ask Kehinde to change your role to **Developer** or **Admin**
   (Settings → Teams).

## Step 4: Put the key in Vercel and `.env.local` (Kelechi)

| Name | Value | Where |
|---|---|---|
| `PAYSTACK_SECRET_KEY` | your `sk_test_…` key | Vercel (Preview + Development) and `.env.local` |

In `.env.local`, add one line:

```
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxx
```

In Vercel: Project → **Settings** → **Environment Variables** → add it and
tick **Preview** and **Development** only. **Don't tick Production yet.**
Production gets the live key (`sk_live_…`) at go-live.

## Step 5: Set the test webhook URL (Kelechi)

A webhook is Paystack messaging our site to say "this order was paid".
It's how an order officially gets marked **paid**.

Same page (**API Keys & Webhooks**), still in Test mode:

| Field | What to put |
|---|---|
| **Test Webhook URL** | `https://akefestivalredesign.vercel.app/api/paystack/webhook` |
| **Test Callback URL** | Leave empty. Our code tells Paystack where to send people back to. |

Click **Save**. This page doesn't exist on our site yet (it gets built in
Phase 3), so Paystack's messages will fail until then. That's fine for now.

## Step 6: Note the test cards (for later testing)

When we test in Phase 3, use Paystack's fake cards. The current list is
in Paystack's docs ("Test Payments"). The usual success card is:

| Field | Value |
|---|---|
| Card number | `4084 0840 8408 4081` |
| Expiry | any future date |
| CVV | `408` |
| PIN / OTP (if asked) | `0000` / `123456` |

Check Paystack's docs page for a declined card too, so we can test failure.

## What Aké still needs to do (before go-live, not now)

- Finish the **business verification** (CAC documents, business bank
  account, director ID/BVN) so Live mode can be switched on.
- Decide who handles refunds in the dashboard.

## Who does what

| Step | Who |
|---|---|
| Open the Paystack business account (Book Buzz Foundation), invite Kelechi | **Aké**, Kehinde Olukoju (done, 18 Dec 2026) |
| Accept the invite, turn on 2FA, copy the test secret key into Vercel and `.env.local`, set the test webhook URL | **Kelechi** |
| Write the payment code: send people to Paystack, check the webhook is real, mark orders paid | **Claude** (Phase 3) |
| Test with fake cards: success, decline, leaving the payment page | **Kelechi** and **Claude** (Phase 3) |
| Business verification, live keys, live webhook URL | **Aké** and **Kelechi** (Phase 6) |
