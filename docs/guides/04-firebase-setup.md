# 4. Firebase setup (the database)

**Status: waiting on Aké** to create the projects and add Kelechi.

Firebase is the filing cabinet where form submissions are stored (later
also orders). Only the website's back office can open it: the public can't.

We use **two** projects:
- `ake-staging`: for testing. Test submissions go here.
- `ake-production`: the real one, used by the live site.

## Step 1: Aké creates the projects (Aké)

Already requested in the group. Aké:
1. Goes to console.firebase.google.com, signs in with Aké's Google account.
2. Creates `ake-production` and `ake-staging` (Google Analytics can be off).
3. In each: gear icon → Project settings → Users and permissions → adds
   kelechieze2000@gmail.com as **Owner**.
4. Turns on 2-step verification on that Google account.

## Step 2: Create the database (Kelechi, in each project, staging first)

1. Open the project at console.firebase.google.com.
2. Left menu → **Build → Firestore Database → Create database**.
3. Location: choose **europe-west2 (London)**. (It can't be changed later.)
4. Choose **Start in production mode** → Create.
5. Open the **Rules** tab, delete what's there, paste everything from the
   file `firestore.rules` in the project, click **Publish**.
   This blocks every browser from the database; only the website's server gets in.

## Step 3: Create the website's key (Kelechi)

The website needs its own "staff badge" (a service account) to open the
filing cabinet. We give it **only** database access, nothing else.

1. In the Firebase project: gear icon → Project settings → Service accounts →
   click **"Manage service account permissions"** (opens Google Cloud).
2. Click **+ Create service account**. Name: `ake-website`. Click Create and continue.
3. Role: search for **Cloud Datastore User**, select it. Continue → Done.
4. Click the new `ake-website` account → **Keys** tab → Add key → Create new key → **JSON** → Create.
5. A file downloads. It contains three things the website needs:
   `project_id`, `client_email` and `private_key`.
6. Put those into Vercel as shown in [Vercel settings](06-vercel-settings.md)
   (staging values → Preview; production values → Production).
7. **Delete the downloaded file** afterwards (and empty the Trash).
   Never send it to anyone or put it in the project folder.

## Step 4: Test (Kelechi and Claude)

Claude adds a temporary test that writes one record and reads it back on a
staging preview. Kelechi opens the preview link; if it says OK, Claude
removes the test. Phase 0 is then done.

## Who does what

| Step | Who |
|---|---|
| Create the two projects, add Kelechi | **Aké** |
| Create the database, paste the rules, create the key | **Kelechi**, following this guide |
| Put the key into Vercel | **Kelechi** |
| All the code that uses the database | **Claude** (already written: `src/server/firebase.ts`) |
| Run the test, check it passed | **Kelechi** and **Claude** |
