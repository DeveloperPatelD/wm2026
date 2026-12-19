import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInAnonymously, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const watchUser = (callback) => onAuthStateChanged(auth, callback);
export const signInGuest = () => signInAnonymously(auth);
export const logOut = () => signOut(auth);

export async function loadProgress(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveProgress(uid, progress, xp) {
  await setDoc(doc(db, 'users', uid), progress);
  if (progress.showOnLeaderboard) {
    await setDoc(doc(db, 'leaderboard', uid), { nickname: progress.nickname, xp });
  } else {
    await deleteDoc(doc(db, 'leaderboard', uid));
  }
}

export async function getLeaderboard() {
  const snap = await getDocs(query(collection(db, 'leaderboard'), orderBy('xp', 'desc'), limit(25)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
