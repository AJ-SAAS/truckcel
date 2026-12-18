// lib/server/firebaseAdmin.ts
// Server-only Firebase Admin. Needs FIREBASE_SERVICE_ACCOUNT in Vercel env
// (the whole service account JSON, pasted as one line).
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

let app: App | null = null;

export function adminApp(): App | null {
  if (app) return app;
  if (getApps().length) return (app = getApps()[0]);

  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) return null;

  const sa = JSON.parse(raw);
  // Vercel sometimes stores \n literally in the private key
  if (sa.private_key) sa.private_key = sa.private_key.replace(/\\n/g, "\n");

  app = initializeApp({ credential: cert(sa) });
  return app;
}

export const adminAuth = () => getAuth(adminApp()!);
export const adminDb = () => getFirestore(adminApp()!);
