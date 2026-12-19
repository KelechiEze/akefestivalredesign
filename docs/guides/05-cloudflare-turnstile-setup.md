# 5. Cloudflare Turnstile setup (the robot blocker)

**Status: waiting on Aké** to create the Cloudflare account and invite Kelechi.

Turnstile is the security guard on every form and the newsletter box. Most
real visitors never see it; robots get stopped. It's free.

## Step 1: Aké creates the account (Aké)

Already requested in the group: sign up at dash.cloudflare.com with an Aké
email, then Manage account → Members → invite kelechieze2000@gmail.com as
Administrator. Turn on 2-step verification.

## Step 2: Create the widget (Kelechi)

1. Accept the invite email, log in at dash.cloudflare.com, open Aké's account.
2. Left menu → **Turnstile** → **Add widget**.
3. Widget name: `Aké website`.
4. Hostnames: add `akefestival.org`, `akefestivalredesign.vercel.app` and `localhost`.
5. Widget mode: **Managed**. Pre-clearance: **No**. Click **Create**.
6. Cloudflare shows two keys:
   - **Site key**: public (it's fine for this to be in the page).
   - **Secret key**: private. Never share it.
7. Put both into Vercel as shown in [Vercel settings](06-vercel-settings.md).

## Who does what

| Step | Who |
|---|---|
| Create the account, invite Kelechi | **Aké** |
| Create the widget, put the keys into Vercel | **Kelechi** |
| Add the check to every form and verify it on the server | **Claude** (Phase 1) |
| Test that forms still work, and that a robot-style submit is refused | **Kelechi** and **Claude** |
