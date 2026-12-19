import { createContext, useContext, useEffect, useState } from 'react';
import { watchUser, loadProgress, saveProgress, signInGuest, logOut } from './firebase.js';
import { findStop } from './content.js';
import { earnedBadges, updateStreak, totalXp, xpFor } from './game.js';

const WORDS = ['Quantum', 'Turbo', 'Cosmic', 'Pixel', 'Neon', 'Stellar', 'Lunar', 'Atomic', 'Galactic', 'Solar', 'Rocket', 'Astro'];
const ANIMALS = ['Otter', 'Falcon', 'Panda', 'Comet', 'Fox', 'Koala', 'Orca', 'Lynx', 'Penguin', 'Tiger', 'Dolphin', 'Owl'];
let chosenNickname = null;

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function randomNickname() {
  return pick(WORDS) + ' ' + pick(ANIMALS);
}

function newProgress() {
  return {
    completed: {},
    streak: { count: 0, best: 0, lastDay: null },
    nickname: chosenNickname || randomNickname(),
    showOnLeaderboard: true,
    coins: 0,
    savers: 0,
    multipliers: 0,
  };
}

function onlyCurrentLessons(completed) {
  const kept = {};
  for (const id in completed) {
    if (findStop(id)) kept[id] = completed[id];
  }
  return kept;
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(newProgress());
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    return watchUser(async (u) => {
      if (u) {
        const saved = await loadProgress(u.uid).catch(() => null);
        const p = { ...newProgress(), ...saved };
        p.completed = onlyCurrentLessons(p.completed);
        setProgress(p);
        if (!saved) save(u, p);
      } else {
        setProgress(newProgress());
      }
      setUser(u);
      setLoading(false);
    });
  }, []);

  function save(u, p) {
    setSaveError(false);
    saveProgress(u.uid, p, totalXp(p)).catch(() => setSaveError(true));
  }

  function update(p) {
    setProgress(p);
    save(user, p);
  }

  function completeLesson(id, correct, total) {
    const stop = findStop(id);
    const old = progress.completed[id];
    const oldXp = old ? old.xp : 0;
    const multiplierUsed = !old && progress.multipliers > 0;
    const xp = Math.max(xpFor(stop, correct, total) * (multiplierUsed ? 2 : 1), oldXp);
    const coinsEarned = old ? 0 : stop.isTest || stop.isGame ? 2 : 1;
    const { streak, saverUsed } = updateStreak(progress.streak, progress.savers);
    const perfect = (total > 0 && correct === total) || (old && old.perfect);
    const score = Math.max(total > 0 ? correct / total : 1, old?.score || 0);
    const next = {
      ...progress,
      completed: { ...progress.completed, [id]: { xp, perfect, score } },
      streak,
      coins: progress.coins + coinsEarned,
      savers: progress.savers - (saverUsed ? 1 : 0),
      multipliers: progress.multipliers - (multiplierUsed ? 1 : 0),
    };
    const before = earnedBadges(progress).map((b) => b.id);
    const newBadges = earnedBadges(next).filter((b) => !before.includes(b.id));
    update(next);
    return { xpEarned: xp - oldXp, newBadges, coinsEarned, multiplierUsed, saverUsed };
  }

  function start(nickname) {
    chosenNickname = nickname;
    return signInGuest();
  }

  function buy(item, price) {
    if (progress.coins >= price) update({ ...progress, coins: progress.coins - price, [item]: progress[item] + 1 });
  }

  function resetProgress() {
    update({ ...newProgress(), nickname: progress.nickname, showOnLeaderboard: progress.showOnLeaderboard });
  }

  return (
    <ProgressContext.Provider value={{ user, loading, progress, saveError, update, completeLesson, resetProgress, buy, start, signOut: logOut }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}
