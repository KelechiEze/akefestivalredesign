# 8. The Firebase key file: what it is and where it goes

You downloaded a file called `ake-staging-4dd37060c1dd.json` in
[Firebase setup, step 3](04-firebase-setup.md). This guide explains what
that file is for, which three values the website needs from it, where each
one goes, and how to get rid of the file safely afterwards.

> **This file is a password.** Anyone who has it can read and change the
> staging database. Never send it to anyone (email, WhatsApp, chat with
> Claude), never upload it, and don't keep it in the project folder.
> Git is set to ignore it (see `.gitignore`), so it can't be pushed by
> accident, but it still shouldn't live there.

## What the file is for

The website's server needs to open the database (Firestore) to save form
submissions: newsletter sign-ups, applications and so on. To do that it
needs its own login, a **service account** called `ake-website`. The JSON
file *is* that login.

The website never reads the file itself. Instead, three values are copied out
of it into **environment variables**: settings the server reads when it
starts (see `src/server/env.ts`, which passes them to `src/server/firebase.ts`).

| From the file | Environment variable | What it is |
|---|---|---|
| `"project_id"` | `FIREBASE_PROJECT_ID` | Which Firebase project (here: the staging one) |
| `"client_email"` | `FIREBASE_CLIENT_EMAIL` | The login's username |
| `"private_key"` | `FIREBASE_PRIVATE_KEY` | The login's password (**secret**) |

The rest of the file (`client_id`, `private_key_id`, `token_uri` and so on)
isn't needed.

This is the **staging** file, so its values are only for **test
versions** of the site: Vercel previews, and your own computer. The live site
uses a separate **production** file from the `ake-production` project. Never
mix them.

## Where the values go

### A. Vercel: the Preview environment (for test versions)

1. Open the file: in Finder, right-click it → **Open With → TextEdit**.
2. Go to vercel.com → the **akefestivalredesign** project → **Settings →
   Environment Variables**.
3. Add each of the three variables:

   | Key | Value to paste | Environments | Sensitive |
   |---|---|---|---|
   | `FIREBASE_PROJECT_ID` | the text inside the quotes after `"project_id":` | **Preview only** | off |
   | `FIREBASE_CLIENT_EMAIL` | the text inside the quotes after `"client_email":` | **Preview only** | on |
   | `FIREBASE_PRIVATE_KEY` | the text inside the quotes after `"private_key":` | **Preview only** | on |

   For the private key, copy everything from `-----BEGIN PRIVATE KEY-----`
   through `-----END PRIVATE KEY-----\n`, exactly as it is, including every
   `\n`. Leave out the quote marks at either end. The code turns each
   `\n` back into a line break.
4. Click **Save** after each one.
5. **Deployments** → **⋯** on the latest one → **Redeploy**, so previews
   pick up the new values.

### B. Your own computer: `.env.local` (for testing locally)

When you run the site with `npm run dev`, it reads its settings from a file
called `.env.local` in the project folder. Git ignores this file too.

The quickest way to fill it in from the key file, without the key ever
showing on screen: open Terminal in the project folder and run this
(one command):

```sh
node -e '
const k = require("./ake-staging-4dd37060c1dd.json");
const fs = require("fs");
const lines = [
  `FIREBASE_PROJECT_ID=${k.project_id}`,
  `FIREBASE_CLIENT_EMAIL=${k.client_email}`,
  `FIREBASE_PRIVATE_KEY="${k.private_key.replace(/\n/g, "\\n")}"`,
];
fs.appendFileSync(".env.local", "\n" + lines.join("\n") + "\n");
console.log("Added the 3 Firebase settings to .env.local");
'
```

Run it **once** (running it again would add the lines twice). Then restart
`npm run dev`.

Or, by hand: create `.env.local` in the project folder and type the same
three lines yourself, with the values from the file:

```sh
FIREBASE_PROJECT_ID=ake-staging-...
FIREBASE_CLIENT_EMAIL=ake-website@...iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

## Afterwards: get rid of the file

Once the values are in Vercel (A) and `.env.local` (B), the file has done
its job:

1. Drag `ake-staging-4dd37060c1dd.json` from the project folder (and from
   Downloads, if there's a copy) to the **Trash**.
2. Right-click the Trash in the Dock → **Empty Trash**.

If you ever need the values again, don't look for the file: make a new key in
Google Cloud (the same steps as [Firebase setup, step 3](04-firebase-setup.md))
and delete the old key there (the `ake-website` account → **Keys** tab →
bin icon).

## If the file was shared by mistake

If the file was ever sent, uploaded or committed anywhere, treat the key as
leaked:

1. Google Cloud → IAM & Admin → Service accounts → `ake-website` → **Keys** →
   delete that key (its ID starts with the number in the file name:
   `4dd37060c1dd`).
2. Create a new key, put its values into Vercel and `.env.local` as above,
   and delete the new file.

## For the production file

When Aké creates the `ake-production` project, do the same with its key
file, with one difference: in Vercel, tick **Production only**. Don't put
production values in `.env.local`: your computer always uses staging.

## Checking it works

Tell Claude the staging values are in. Claude adds a temporary test page that
writes one record to the database and reads it back on a preview link. If
the page says OK, the connection works and the test is removed.
