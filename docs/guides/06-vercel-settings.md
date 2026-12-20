# 6. Vercel settings: the keys still to add

Website on Vercel: https://akefestivalredesign.vercel.app/ (our test site
for now; Vercel calls it "Production").

## How to add or edit one

1. vercel.com → open the project → **Settings → Environment Variables**.
2. Key: the name from the table. Value: paste the value.
3. Tick the environments the table says.
4. Switch **Sensitive** on for anything secret.
5. **Save**, then **redeploy** (Deployments → ⋯ → Redeploy) so the site
   picks it up.

Never paste a key into a chat, Claude included.

## Already set (nothing to do)

Firebase (staging) ×3, Brevo key, sender and list numbers, staff email,
rate-limit salt, Cloudflare Turnstile ×2, Paystack test key, `CRON_SECRET`.

## Still to add

| Name | Value | Environments | When |
|---|---|---|---|
| `PAYSTACK_SECRET_KEY` | edit it: also tick **Production** (same test key) | Production | **now**, guide 10 Step C |
| `PAYSTACK_ALLOW_TEST_IN_PRODUCTION` | `1` | Production | **now**, guide 10 Step C. Delete at go-live |
| `SITE_URL` | `https://akefestivalredesign.vercel.app` (at launch: `https://akefestival.org`) | Production | soon (optional: the site works it out without it) |
| `BREVO_DOI_TEMPLATE_ID` | the number of the owner's newsletter confirmation template in Brevo | all | when the newsletter is connected |
| Production Firebase ×3 | from the `ake-production` project | Production | **on hold**, until you tell Claude you're ready |
| Live `PAYSTACK_SECRET_KEY` | `sk_live_…` from Book Buzz Foundation | Production | go-live only |

## On your own computer

The same names go in `.env.local` in the project folder (Git ignores it,
so it's never uploaded). It already has everything needed for testing.
