# 6. Vercel settings: where the keys go

The website project is already on Vercel: https://akefestivalredesign.vercel.app/

Secret keys are stored in Vercel's **Environment Variables**, which are
encrypted and only readable by the website's server. That's the only place
they live online.

## How to add one (Kelechi)

1. vercel.com → open the project → **Settings → Environment Variables**.
2. Key: the name from the table below. Value: paste the value.
3. Tick the right environment:
   - **Preview**: test versions (use the *staging* Firebase values)
   - **Production**: the live site (use the *production* Firebase values)
4. Switch **Sensitive** on for anything marked secret.
5. Save. Then **redeploy** (Deployments → ⋯ → Redeploy) so the site picks it up.

## The list

| Name | Value | Secret? | Status |
|---|---|---|---|
| `SITE_URL` | `https://akefestivalredesign.vercel.app` for now; `https://akefestival.org` at launch | no | can add now |
| `FIREBASE_PROJECT_ID` | `project_id` from the key file | no | after Firebase |
| `FIREBASE_CLIENT_EMAIL` | `client_email` from the key file | yes | after Firebase |
| `FIREBASE_PRIVATE_KEY` | `private_key` from the key file: the whole value between the quotes, from `-----BEGIN PRIVATE KEY-----` to `-----END PRIVATE KEY-----\n`, exactly as it is | **yes** | after Firebase |
| `BREVO_API_KEY` | from Brevo (see guide 3) | **yes** | Phase 1 |
| `BREVO_SENDER_EMAIL` | `office@akefestival.org` | no | can add now |
| `BREVO_LIST_LAGOS` | `3` | no | can add now |
| `BREVO_LIST_LONDON` | `4` | no | can add now |
| `BREVO_DOI_TEMPLATE_ID` | the confirmation template's number | no | Phase 1 |
| `STAFF_NOTIFY_EMAIL` | `office@akefestival.org` | no | can add now |
| `RATE_LIMIT_SALT` | a random string: run `openssl rand -base64 32` in Terminal and paste the result | **yes** | Phase 1 |
| `TURNSTILE_SECRET_KEY` | Cloudflare secret key | **yes** | after Cloudflare |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare site key | no | after Cloudflare |

## On your own computer (for testing locally)

The same names go in a file called `.env.local` in the project folder (use
the **staging** values). Git ignores this file, so it's never uploaded.
Type or paste the values yourself: don't paste keys into the chat with Claude.
