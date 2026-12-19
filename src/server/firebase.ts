/*
  The one Firebase Admin app for the whole backend. Only server code reaches
  the database; firestore.rules refuses every request from a browser.
*/
import "server-only";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { firebaseEnv } from "./env";

const APP_NAME = "ake-server";

function adminApp(): App {
  const existing = getApps().find((app) => app.name === APP_NAME);
  if (existing) return existing;
  const { projectId, clientEmail, privateKey } = firebaseEnv();
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId }, APP_NAME);
}

/** Firestore, created on first use (so builds don't need the keys). */
export function db(): Firestore {
  return getFirestore(adminApp());
}
