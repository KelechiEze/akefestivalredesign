/*
  Sets stock numbers in Firestore `inventory` (staging), for testing the shop.
  Until go-live, a product with no stock entry counts as available, so this
  is only needed to test "sold out" and "only N left".

    node --env-file=.env.local scripts/seed-inventory.mjs classic-tee/Black/M=5 ake-review-2024=0

  Each argument is  productId[/colour[/size]]=stock  (use the colour and size
  names shown in the shop, e.g. "classic-tee/Aké red/XL=2"; quote anything
  with a space). Product ids are in src/lib/shop/catalog.ts.
*/
import { cert, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

const args = process.argv.slice(2);
if (!args.length) {
  console.log('Usage: node --env-file=.env.local scripts/seed-inventory.mjs productId[/colour[/size]]=stock ...');
  process.exit(1);
}

const { FIREBASE_PROJECT_ID: projectId, FIREBASE_CLIENT_EMAIL: clientEmail, FIREBASE_PRIVATE_KEY: key } = process.env;
if (!projectId || !clientEmail || !key) {
  console.error("Missing FIREBASE_* values. Run with --env-file=.env.local");
  process.exit(1);
}
const app = initializeApp({ credential: cert({ projectId, clientEmail, privateKey: key.replace(/\\n/g, "\n") }), projectId });
const db = getFirestore(app);

for (const arg of args) {
  const m = arg.match(/^([^=/]+)(?:\/([^=/]*))?(?:\/([^=/]*))?=(\d+)$/);
  if (!m) {
    console.error(`Skipped "${arg}": expected productId[/colour[/size]]=stock`);
    continue;
  }
  const [, productId, colour = "", size = "", stock] = m;
  const id = `${productId}__${colour || "-"}__${size || "-"}`;
  await db.collection("inventory").doc(id).set({ productId, colour: colour || "-", size: size || "-", stock: Number(stock), updatedAt: FieldValue.serverTimestamp() });
  console.log(`${id} → ${stock}`);
}
console.log(`Done (project ${projectId}).`);
