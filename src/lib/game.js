// All gamification rules live here so the team can tune them in one place.
import { ALL_LESSONS, SECTIONS, lessonsInSection } from '../content/index.js';

// ── XP ──────────────────────────────────────────────────────
export const XP = {
  lesson: 10,
  lessonPerfectBonus: 5,
  checkpoint: 25,
  checkpointPerfectBonus: 10,
};

export function xpForResult(lesson, correct, total) {
  const perfect = total === 0 || correct === total;
  if (lesson.isCheckpoint) return XP.checkpoint + (perfect ? XP.checkpointPerfectBonus : 0);
  return XP.lesson + (perfect ? XP.lessonPerfectBonus : 0);
}

// ── Levels / ranks ──────────────────────────────────────────
export const RANKS = [
  { min: 0, title: 'Cadet' },
  { min: 50, title: 'Pilot' },
  { min: 120, title: 'Navigator' },
  { min: 200, title: 'Engineer' },
  { min: 300, title: 'Commander' },
  { min: 420, title: 'Captain' },
  { min: 540, title: 'Star Admiral' },
];

export function levelInfo(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i++;
  const current = RANKS[i];
  const next = RANKS[i + 1];
  const pct = next ? (xp - current.min) / (next.min - current.min) : 1;
  return { level: i + 1, title: current.title, next, pct, toNext: next ? next.min - xp : 0 };
}

// ── Derived stats ───────────────────────────────────────────
export function totalXp(progress) {
  return Object.values(progress.completed || {}).reduce((sum, c) => sum + (c.xp || 0), 0);
}

export function isDone(progress, lessonId) {
  return Boolean(progress.completed?.[lessonId]);
}

export function sectionProgress(progress, sectionId) {
  const lessons = lessonsInSection(sectionId);
  const done = lessons.filter((l) => isDone(progress, l.id)).length;
  return { done, total: lessons.length, pct: done / lessons.length };
}

export function overallProgress(progress) {
  const done = ALL_LESSONS.filter((l) => isDone(progress, l.id)).length;
  return { done, total: ALL_LESSONS.length, pct: done / ALL_LESSONS.length };
}

// Each section starts unlocked (so students and judges can explore any
// section), but lessons inside a section unlock in order.
export function lessonState(progress, lessonId) {
  if (isDone(progress, lessonId)) return 'done';
  const lesson = ALL_LESSONS.find((l) => l.id === lessonId);
  const inSection = lessonsInSection(lesson.sectionId);
  const idx = inSection.findIndex((l) => l.id === lessonId);
  if (idx === 0 || isDone(progress, inSection[idx - 1].id)) return 'available';
  return 'locked';
}

// ── Streaks ─────────────────────────────────────────────────
export const todayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function nextStreak(streak = { count: 0, best: 0, lastDay: null }) {
  const today = todayKey();
  if (streak.lastDay === today) return streak;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const count = streak.lastDay === todayKey(y) ? streak.count + 1 : 1;
  return { count, best: Math.max(streak.best || 0, count), lastDay: today };
}

// Show 0 if the student missed a day (streak is "broken" until they play again).
export function liveStreak(streak) {
  if (!streak?.lastDay) return 0;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return streak.lastDay === todayKey() || streak.lastDay === todayKey(y) ? streak.count : 0;
}

// ── Badges ──────────────────────────────────────────────────
// Each badge has a check(progress) function. Add new ones freely!
const perfectCount = (p) => Object.values(p.completed || {}).filter((c) => c.perfect).length;
const sectionDone = (p, id) => sectionProgress(p, id).pct === 1;

export const BADGES = [
  { id: 'liftoff', icon: '🚀', name: 'Liftoff', desc: 'Complete your first lesson', check: (p) => overallProgress(p).done >= 1 },
  { id: 'perfect', icon: '💎', name: 'Flawless', desc: 'Get a perfect score on a lesson', check: (p) => perfectCount(p) >= 1 },
  { id: 'perfect5', icon: '🌟', name: 'Precision Pilot', desc: 'Get 5 perfect lessons', check: (p) => perfectCount(p) >= 5 },
  { id: 'streak3', icon: '🔥', name: 'On Fire', desc: 'Reach a 3-day streak', check: (p) => (p.streak?.best || 0) >= 3 },
  { id: 'streak7', icon: '☄️', name: 'Unstoppable', desc: 'Reach a 7-day streak', check: (p) => (p.streak?.best || 0) >= 7 },
  { id: 'fundamentals', icon: '🧠', name: 'Planet Byte', desc: 'Finish Fundamental AI Concepts', check: (p) => sectionDone(p, 'fundamentals') },
  { id: 'tools', icon: '🛠️', name: 'Planet Prompt', desc: 'Finish Tools & Techniques', check: (p) => sectionDone(p, 'tools') },
  { id: 'ethics', icon: '🛡️', name: 'Planet Integrity', desc: 'Finish Ethical AI Usage', check: (p) => sectionDone(p, 'ethics') },
  { id: 'detective', icon: '🕵️', name: 'AI Detective', desc: 'Ace the ethics checkpoint', check: (p) => Boolean(p.completed?.['ethics-checkpoint']?.perfect) },
  { id: 'xp300', icon: '⚡', name: 'Power Surge', desc: 'Earn 300 XP', check: (p) => totalXp(p) >= 300 },
  { id: 'astronaut', icon: '👩‍🚀', name: 'AI Astronaut', desc: 'Complete every lesson', check: (p) => overallProgress(p).pct === 1 },
];

export const earnedBadges = (p) => BADGES.filter((b) => b.check(p));

export { SECTIONS };
