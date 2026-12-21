# 18. How far along the project is

**Kelechi** = you, **Claude** = the AI assistant, **Aké** = the festival
team and site owner. The detailed technical plan is
[docs/backend/README.md](../backend/README.md); this page is the plain
summary.

*As of 20 December 2026.*

## Overall

- **Whole project** (website design + backend): about **65 out of 100**
- **Backend plan only:** about **55 out of 100**

## Part by part

| Part | Where it stands | Done |
|---|---|---|
| **Front end** (the revamped site, Lagos and London pages, shop pages) | Built and live on the test site; small tweaks will keep coming | ~90% |
| **Phase 0: foundations** | Vercel, Brevo, Cloudflare and staging Firebase done. Production Firebase on hold; 2-step verification and a couple of checks still open | ~80% |
| **Phase 1a: forms** | Contact, stands and waitlist all save, email the office and confirm to the person | ~100% |
| **Phase 1b: newsletter sign-up** | Waiting on the owner's opt-in email template in Brevo | ~10% |
| **Phases 2–3: Lagos checkout and Paystack** | All built and deployed; still needs the test-card run-through (success, declined, abandoned) to tick it off | ~85% |
| **Phase 4: admin dashboard** | Built, deployed, signed in; all settings show as set | ~95% |
| **Phase 5: Aké London payments and tickets** | Blocked: Aké to choose a ticket provider and naira or pounds for the London shop | ~5% |
| **Phase 6: go-live** | Not started: real prices and stock, live Paystack key, privacy policy, daily backups, security policy switched fully on, akefestival.org pointed at the site | 0% |
| **Phase 7: staff content editing (CMS)** | Not started; the biggest piece of work left | 0% |

## The fastest next steps

| # | What | Who | Unlocks |
|---|---|---|---|
| 1 | Run the Paystack test-card checks on the test site | Kelechi ([guide 10, Step B](10-paystack-setup.md)) | Finishes Phases 2–3 |
| 2 | Get Aké's two decisions: London ticket provider, and naira or pounds for the London shop | Kelechi → Aké ([guide 16](16-payments-questions-for-ake.md)) | Phase 5 |
| 3 | Get the owner's newsletter opt-in template made in Brevo | Kelechi / owner ([guide 7](07-newsletter-designs.md)) | Phase 1b |
| 4 | Turn on 2-step verification on Google, Vercel, GitHub, Brevo, Paystack, Cloudflare | Kelechi | Finishes Phase 0 |

After that, what's left is go-live (mostly setup and checks, plus waiting
on Aké for prices, stock and the privacy policy) and the CMS.

## Good to know

- **Vercel plan:** the project is on the free Hobby plan, so the unpaid-orders
  check runs once a day. On Vercel Pro (in the budget) it can run every hour.
- **Test mode:** payments on akefestivalredesign.vercel.app use Paystack's
  test key until go-live; no real money moves.
