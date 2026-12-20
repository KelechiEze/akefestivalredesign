# 17. The admin dashboard

**Kelechi** = you, **Claude** = the AI assistant, **Aké** = the festival
team. Only two people can ever sign in: **office@akefestival.org** and
Kelechi's Gmail.

## What it is

One private page where you see **everything** the website records:

| Sidebar | What you see there |
|---|---|
| **Overview** | Orders to pack, paid sales (with a little chart), new form entries, latest activity |
| **Orders** | Every order: paid, waiting, failed, abandoned, packed, shipped, collected, refunded. Open one to move it on (the customer gets an email for Shipped, Ready to collect and Refunded) |
| **Payments** | Every payment attempt: successful, pending, failed, abandoned, refunded, plus what Paystack told us. Only Aké orders show: the Paystack account is shared with Book Buzz Foundation |
| **Form entries** | Contact, stands, waitlist (more as forms are added). Marked New / Read / Done |
| **Newsletter & lists** | Your Brevo lists by city, how many people, who joined lately |
| **Emails sent** | Every email the site sent and what happened to it (delivered, opened, bounced, spam) |
| **Customers** | Everyone who ordered, how much they spent |
| **Stock** | How many of each item is left; change it right there |
| **Activity** | One timeline of everything, including spam that was blocked |
| **Security** | Who is signed in, which browsers are trusted, the sign-in log, "Sign out everywhere" |
| **System** | Is everything switched on: Paystack test or live, the hourly check, Brevo credits, missing settings |

Every list has **Download as Excel** where it makes sense. Pages refresh by
themselves every 30 seconds.

## The secret address

The dashboard has no link anywhere on the site. It lives at:

`https://<your site>/<ADMIN_PATH>`

`ADMIN_PATH` is a long random code that only exists in Vercel. Anyone who
tries `/admin` or guesses gets the normal "page not found". **Bookmark the
address. Never paste it in chat, email or WhatsApp.** Even if it leaked,
nobody could get in without the code from your inbox.

## One-time setup (Kelechi, about 5 minutes)

1. On your Mac, open Terminal and run these two lines one at a time. Each
   prints a long random code:
   ```
   openssl rand -hex 24
   openssl rand -hex 32
   ```
2. Vercel → the project → **Settings → Environment Variables**. Add, for
   **Production** and **Preview**:
   | Name | Value |
   |---|---|
   | `ADMIN_PATH` | the first code (48 characters) |
   | `ADMIN_SECRET` | the second code (64 characters) |
   | `ADMIN_EMAILS` | `office@akefestival.org,` then your Gmail |
3. Redeploy (Deployments → … → Redeploy).
4. To try it on your computer too, add the same three lines to `.env.local`
   (use *different* codes from the live ones) and restart `npm run dev`.
5. Write the address down somewhere safe (a password manager is best) and
   share it with the office **in person or by phone**.

## Signing in

1. Open the secret address. Type your email and press **Send me a code**.
2. Check your inbox for "Your Aké sign-in code" and type the 6 digits (or
   paste them). Done.
3. That browser is remembered for **30 days**: next time, just type your
   email and you're in. A new browser or phone always needs a code.

Good to know:
- Any email that isn't one of the two admins gets **"Wrong email. Please
  enter an admin email."** and never gets a code. To add or remove an admin,
  change `ADMIN_EMAILS` in Vercel (and `.env.local`) and redeploy.
- A code works for **10 minutes**, **once**, and only in the browser that
  asked for it.
- **5 wrong codes** lock that email for 30 minutes, and both of you get an
  alert email.
- You're signed out after **30 minutes** of doing nothing, and after 8
  hours at most.
- Every new browser that signs in sends **both of you** an alert. If it
  wasn't one of you: **Security → Sign out everywhere**, then tell Claude.

## If something goes wrong

| Problem | What to do |
|---|---|
| No code arrives | Check spam; wait a minute; ask again. On the System page, check Brevo shows credits |
| "Locked for 30 minutes" | Wait 30 minutes, then ask for a new code |
| Lost laptop or phone | Sign in elsewhere → **Security → Sign out everywhere** |
| Think someone is trying to get in | In Vercel set `ADMIN_LOCKDOWN` = `1` and redeploy: nobody can sign in until you remove it |
| Want a new secret address | Change `ADMIN_PATH` in Vercel and redeploy; the old address stops working |
| Sign everyone out at once | Change `ADMIN_SECRET` in Vercel and redeploy |
