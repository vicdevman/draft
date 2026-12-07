import { applicationDefault, cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

/**
 * Credentials, in order of preference:
 *  1. Emulators (FIRESTORE_EMULATOR_HOST) — no credentials needed.
 *  2. FIREBASE_SERVICE_ACCOUNT_BASE64 — the service-account JSON, base64 encoded.
 *  3. FIREBASE_ADMIN_PROJECT_ID / _CLIENT_EMAIL / _PRIVATE_KEY.
 *  4. Application Default Credentials.
 */
function createApp(): App {
  const existing = getApps()[0];
  if (existing) return existing;

  const projectId =
    process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  if (process.env.FIRESTORE_EMULATOR_HOST) return initializeApp({ projectId });

  const encoded = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
  if (encoded) {
    const account = JSON.parse(Buffer.from(encoded, "base64").toString("utf8"));
    return initializeApp({ credential: cert(account), projectId: account.project_id });
  }

  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (projectId && clientEmail && privateKey) {
    return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId });
  }

  return initializeApp({ credential: applicationDefault(), projectId });
}

let firestore: Firestore | undefined;

export function db(): Firestore {
  if (!firestore) {
    firestore = getFirestore(createApp());
    try {
      firestore.settings({ ignoreUndefinedProperties: true });
    } catch {
      // Already configured (dev hot reload).
    }
  }
  return firestore;
}

export function adminAuth() {
  return getAuth(createApp());
}
