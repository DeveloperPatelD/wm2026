// ─────────────────────────────────────────────────────────────
//  Firebase web config — paste yours here (SETUP.md, Step 4).
//
//  Is it safe to commit this? YES. Firebase web config values are
//  public identifiers, not passwords. Your data is protected by
//  firestore.rules (who can read/write what) and by the "Authorized
//  domains" list in Firebase Authentication.
//
//  While these still say "PASTE_...", the site runs in DEMO MODE:
//  practice accounts and progress are stored only in this browser.
//  Fine for testing. Never launch the real site in demo mode.
// ─────────────────────────────────────────────────────────────
export const firebaseConfig = {
  apiKey: 'PASTE_API_KEY',
  authDomain: 'PASTE_PROJECT_ID.firebaseapp.com',
  projectId: 'PASTE_PROJECT_ID',
  storageBucket: 'PASTE_PROJECT_ID.firebasestorage.app',
  messagingSenderId: 'PASTE_SENDER_ID',
  appId: 'PASTE_APP_ID',
};
