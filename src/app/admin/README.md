# Staff admin (Phase 4)

Not built yet. This folder holds no `page.tsx`, so `/admin` doesn't exist on
the site until Phase 4 starts. The full spec is Phase 4 of
[docs/backend/README.md](../../../docs/backend/README.md); this file is the map.

## What it's for

Aké staff, signed in, can:
- read form submissions (contact, vendors, volunteering, waitlist, partners) and mark them new / read / done
- run shop orders: packed, shipped, ready for collection, completed, refunded
- edit stock
- **Download as Excel**: a CSV of submissions or orders, filtered by form or status and date

All data comes from Firestore through `src/server/`. The browser never talks
to Firestore directly; the deny-all rules stay.

## Planned files

```
src/app/admin/
  layout.tsx                 noindex; checks the staff session on the server
  page.tsx                   overview: new submissions, orders to pack
  sign-in/page.tsx           staff sign-in (Firebase Auth client SDK, sign-in only)
  submissions/page.tsx       inbox per form
  submissions/[id]/page.tsx  one submission
  orders/page.tsx            list, filter by status and date
  orders/[id]/page.tsx       order detail and status buttons
  stock/page.tsx             inventory
  export/route.ts            CSV download ("Download as Excel")
  _components/               admin-only UI (the _ keeps it out of routing)

src/server/auth.ts           verifies the session cookie and the staff claim
src/server/actions/admin.ts  status changes, mark as read, stock edits
```

## Security rules for this folder

1. **Every** page, Server Action and the export route checks the staff session
   on the server itself. The layout's check alone isn't enough: Server Actions
   and routes can be called directly.
2. Access needs a Firebase custom claim `staff: true`, given only to emails Aké
   approves.
3. Kept out of the sitemap, navigation and search engines (`noindex`).
4. CSV cells starting with `=`, `+`, `-` or `@` are escaped, so a form
   submission can't run a formula when opened in Excel.
