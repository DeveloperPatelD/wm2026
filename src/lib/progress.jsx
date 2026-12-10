// Global state: the signed-in student and their progress.
// There is no guest mode: progress only exists for a signed-in account.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  cloudEnabled,
  watchUser,
  loadProgress,
  saveProgress,
  saveLeaderboardEntry,
  removeLeaderboardEntry,
  signOut as backendSignOut,
} from './firebase.js';
import { LESSON_BY_ID } from '../content/index.js';
import { earnedBadges, nextStreak, totalXp, xpForResult } from './game.js';

const ADJ = ['Quantum', 'Turbo', 'Cosmic', 'Pixel', 'Neon', 'Stellar', 'Binary', 'Hyper', 'Lunar', 'Atomic'];
const NOUN = ['Otter', 'Falcon', 'Panda', 'Comet', 'Fox', 'Koala', 'Rover', 'Orca', 'Lynx', 'Nova'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

const emptyProgress = () => ({
  completed: {},
  streak: { count: 0, best: 0, lastDay: null },
  nickname: `${pick(ADJ)} ${pick(NOUN)}`,
  showOnLeaderboard: true,
});

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [progress, setProgress] = useState(emptyProgress);
  const [syncState, setSyncState] = useState('idle'); // idle | saving | error
  const userRef = useRef(null);

  const persist = useCallback(async (p) => {
    const u = userRef.current;
    if (!u) return;
    try {
      setSyncState('saving');
      await saveProgress(u.uid, p);
      if (p.showOnLeaderboard) await saveLeaderboardEntry(u.uid, p.nickname, totalXp(p));
      else await removeLeaderboardEntry(u.uid);
      setSyncState('idle');
    } catch (err) {
      console.error('Save failed', err);
      setSyncState('error');
    }
  }, []);

  useEffect(() => {
    return watchUser(async (u) => {
      userRef.current = u;
      if (!u) {
        setUser(null);
        setProgress(emptyProgress());
        setAuthReady(true);
        return;
      }
      try {
        const saved = await loadProgress(u.uid);
        const p = saved ? { ...emptyProgress(), ...saved } : emptyProgress();
        setProgress(p);
        if (!saved) await persist(p); // first sign-in: create the record
      } catch (err) {
        console.error('Load failed', err);
        setSyncState('error');
      }
      setUser(u);
      setAuthReady(true);
    });
  }, [persist]);

  const completeLesson = useCallback(
    (lessonId, correct, total) => {
      const lesson = LESSON_BY_ID[lessonId];
      const xp = xpForResult(lesson, correct, total);
      const before = progress;
      const prev = before.completed[lessonId];
      const entry = {
        xp: Math.max(xp, prev?.xp || 0),
        perfect: Boolean(prev?.perfect) || correct === total,
        score: total ? correct / total : 1,
        at: Date.now(),
      };
      const after = {
        ...before,
        completed: { ...before.completed, [lessonId]: entry },
        streak: nextStreak(before.streak),
      };
      const had = new Set(earnedBadges(before).map((b) => b.id));
      const newBadges = earnedBadges(after).filter((b) => !had.has(b.id));
      setProgress(after);
      persist(after);
      return { xpEarned: entry.xp - (prev?.xp || 0), replay: Boolean(prev), newBadges, streak: after.streak.count };
    },
    [progress, persist],
  );

  const updateProfile = useCallback(
    (changes) => {
      const after = { ...progress, ...changes };
      setProgress(after);
      persist(after);
    },
    [progress, persist],
  );

  const resetProgress = useCallback(() => {
    const fresh = { ...emptyProgress(), nickname: progress.nickname, showOnLeaderboard: progress.showOnLeaderboard };
    setProgress(fresh);
    persist(fresh);
  }, [progress, persist]);

  const value = useMemo(
    () => ({
      user,
      authReady,
      progress,
      cloudEnabled,
      syncState,
      completeLesson,
      updateProfile,
      resetProgress,
      signOut: backendSignOut,
    }),
    [user, authReady, progress, syncState, completeLesson, updateProfile, resetProgress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export const useProgress = () => useContext(ProgressContext);
