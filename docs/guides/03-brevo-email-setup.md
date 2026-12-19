# 3. Brevo email setup: done

**Status: finished on 17–18 December 2026.**

## What was done, and why

Before Brevo can send emails "from" akefestival.org, it has to prove Aké owns
the domain. It does that with a few lines of settings ("DNS records") added
where the domain is managed: **Bluehost**.

| Step | Who did it |
|---|---|
| Logged into Brevo → Settings → Senders, domains, IPs → Domains → added akefestival.org | Kelechi |
| Chose to authenticate manually; copied the 4 records | Kelechi |
| Added the records on Bluehost | The person who manages the domain on Bluehost |
| Clicked Verify / Authenticate in Brevo: all green | Kelechi |
| Added the sender office@akefestival.org (verified) | Kelechi |
| Created the lists Aké Lagos Newsletter (ID 3) and Aké London Newsletter (ID 4) | Kelechi |

## The 4 records on Bluehost (for reference)

| Type | Name | Value |
|---|---|---|
| TXT | @ | brevo-code:7e12de62754a555609f9e94f63c86944 |
| CNAME | brevo1._domainkey | b1.akefestival-org.dkim.brevo.com |
| CNAME | brevo2._domainkey | b2.akefestival-org.dkim.brevo.com |
| TXT | _dmarc | v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com |

**Never delete these.** If the domain or email moves to another provider, copy
them across, or website and newsletter emails will land in spam or stop.
When the website launches and the domain points to Vercel, these stay as they are.

## Still to do in Brevo (Phase 1)

1. **API key** (lets the website talk to Brevo). Create it only when we're ready
   to put it straight into Vercel. See [Vercel settings](06-vercel-settings.md).
   - Brevo → Settings → SMTP & API → API keys → Generate a new API key → name it `ake-website`.
   - Brevo shows it **once**. Paste it straight into Vercel. Never into chat.
   - If Brevo has **"Authorised IPs"** switched on (Settings → Security), the
     website's requests will be blocked, because Vercel's addresses change.
     Claude will tell you what to do if that happens.
2. **Confirmation email template** (the "please confirm" email). Claude gives
   the steps when Phase 1 starts.
