// Every backend call lives here. Two modes:
//  • CLOUD MODE (src/firebase-config.js filled in): real Firebase accounts,
//    Firestore database, shared leaderboard.
//  • DEMO MODE (config still says PASTE_...): practice accounts stored only in
//    this browser so the team can test without Firebase. NOT secure, so never
//    use demo mode for the real site.
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as fbSignOut,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import { firebaseConfig } from '../firebase-config.js';

export const cloudEnabled = !String(firebaseConfig.apiKey).startsWith('PASTE');

let auth = null;
let db = null;
if (cloudEnabled) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

// ── Demo-mode storage helpers ───────────────────────────────
const KEY = 'ai-launchpad-demo';
const demoRead = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || { accounts: {}, session: null, progress: {}, leaderboard: {} };
  } catch {
    return { accounts: {}, session: null, progress: {}, leaderboard: {} };
  }
};
const demoWrite = (d) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* storage blocked */
  }
};
const demoListeners = new Set();
const demoUser = () => {
  const d = demoRead();
  return d.session ? { uid: d.session, email: d.accounts[d.session]?.email } : null;
};
const demoNotify = () => demoListeners.forEach((cb) => cb(demoUser()));
const demoError = (code) => Object.assign(new Error(code), { code });
async function hash(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

// ── Auth ────────────────────────────────────────────────────
export function watchUser(callback) {
  if (cloudEnabled) return onAuthStateChanged(auth, callback);
  demoListeners.add(callback);
  callback(demoUser());
  return () => demoListeners.delete(callback);
}

export async function signUpWithEmail(email, password) {
  if (cloudEnabled) return createUserWithEmailAndPassword(auth, email, password);
  if (password.length < 6) throw demoError('auth/weak-password');
  const d = demoRead();
  const e = email.trim().toLowerCase();
  if (Object.values(d.accounts).some((a) => a.email === e)) throw demoError('auth/email-already-in-use');
  const uid = `demo-${Date.now().toString(36)}`;
  d.accounts[uid] = { email: e, pw: await hash(password) };
  d.session = uid;
  demoWrite(d);
  demoNotify();
}

export async function signInWithEmail(email, password) {
  if (cloudEnabled) return signInWithEmailAndPassword(auth, email, password);
  const d = demoRead();
  const e = email.trim().toLowerCase();
  const pw = await hash(password);
  const uid = Object.keys(d.accounts).find((id) => d.accounts[id].email === e && d.accounts[id].pw === pw);
  if (!uid) throw demoError('auth/invalid-credential');
  d.session = uid;
  demoWrite(d);
  demoNotify();
}

export const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);

export async function signOut() {
  if (cloudEnabled) return fbSignOut(auth);
  const d = demoRead();
  d.session = null;
  demoWrite(d);
  demoNotify();
}

// ── Progress (one record per student) ───────────────────────
export async function loadProgress(uid) {
  if (!cloudEnabled) return demoRead().progress[uid] || null;
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveProgress(uid, progress) {
  if (!cloudEnabled) {
    const d = demoRead();
    d.progress[uid] = progress;
    demoWrite(d);
    return;
  }
  await setDoc(doc(db, 'users', uid), { ...progress, updatedAt: serverTimestamp() }, { merge: true });
}

// ── Leaderboard (nickname + XP only) ────────────────────────
export async function saveLeaderboardEntry(uid, nickname, xp) {
  if (!cloudEnabled) {
    const d = demoRead();
    d.leaderboard[uid] = { nickname, xp };
    demoWrite(d);
    return;
  }
  await setDoc(doc(db, 'leaderboard', uid), { nickname, xp, updatedAt: serverTimestamp() });
}

export async function removeLeaderboardEntry(uid) {
  if (!cloudEnabled) {
    const d = demoRead();
    delete d.leaderboard[uid];
    demoWrite(d);
    return;
  }
  await deleteDoc(doc(db, 'leaderboard', uid));
}

export async function fetchLeaderboard(max = 25) {
  if (!cloudEnabled) {
    return Object.entries(demoRead().leaderboard)
      .map(([id, r]) => ({ id, ...r }))
      .sort((a, b) => b.xp - a.xp)
      .slice(0, max);
  }
  const q = query(collection(db, 'leaderboard'), orderBy('xp', 'desc'), limit(max));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
