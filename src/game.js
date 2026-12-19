import { MODULES, STOPS, moduleStops } from './content.js';

export const RANKS = ['Cadet', 'Pilot', 'Navigator', 'Engineer', 'Commander', 'Captain', 'Star Admiral'];

export function xpFor(stop, correct, total) {
  const perfect = total > 0 && correct === total;
  if (stop.isTest) return perfect ? 35 : 25;
  return perfect ? 15 : 10;
}

export function totalXp(progress) {
  let xp = 0;
  for (const id in progress.completed) {
    xp += progress.completed[id].xp;
  }
  return xp;
}

export function rank(xp) {
  const index = Math.min(Math.floor(xp / 75), RANKS.length - 1);
  return { level: index + 1, title: RANKS[index] };
}

export function nextStop(progress) {
  const stop = STOPS.find((s) => !progress.completed[s.id]) || STOPS[STOPS.length - 1];
  return stop.id;
}

export function isUnlocked(progress, id) {
  const index = STOPS.findIndex((s) => s.id === id);
  return STOPS.slice(0, index).every((s) => progress.completed[s.id]);
}

export function doneCount(progress, stops) {
  return stops.filter((s) => progress.completed[s.id]).length;
}

function today(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() - offset);
  return date.toLocaleDateString('en-CA');
}

export function updateStreak(streak, savers) {
  if (streak.lastDay === today()) return { streak, saverUsed: false };
  const saverUsed = streak.lastDay === today(2) && savers > 0;
  const count = streak.lastDay === today(1) || saverUsed ? streak.count + 1 : 1;
  return { streak: { count, best: Math.max(streak.best, count), lastDay: today() }, saverUsed };
}

export function currentStreak(streak, savers) {
  if (streak.lastDay === today() || streak.lastDay === today(1)) return streak.count;
  if (streak.lastDay === today(2) && savers > 0) return streak.count;
  return 0;
}

function moduleById(id) {
  return MODULES.find((module) => module.id === id);
}

function moduleDone(progress, id) {
  const module = moduleById(id);
  return moduleStops(module).every((stop) => progress.completed[stop.id]);
}

function moduleScore(progress, id) {
  const module = moduleById(id);
  const graded = module.lessons.filter((lesson) => lesson.slides.some((slide) => slide.type === 'QS'));
  let sum = 0;
  for (const lesson of graded) {
    sum += progress.completed[lesson.id]?.score || 0;
  }
  return sum / graded.length;
}

export const BADGES = [
  {
    id: 'first-lesson',
    name: 'First Meteor',
    desc: 'Complete your first lesson',
    icon: 'meteor',
    color: '#3a2a20',
    check: (p) => Object.keys(p.completed).length > 0,
  },
  {
    id: 'module-1',
    name: 'Module 1 Complete',
    desc: 'Finish every lesson in Module 1',
    icon: 'rocket',
    color: '#5b3fd1',
    check: (p) => moduleDone(p, 'module-1'),
  },
  {
    id: 'star',
    name: 'Star Student',
    desc: 'Average 80% or higher across Module 1',
    icon: 'star',
    color: '#7a5a00',
    check: (p) => moduleDone(p, 'module-1') && moduleScore(p, 'module-1') >= 0.8,
  },
  {
    id: 'module-2',
    name: 'Module 2 Complete',
    desc: 'Finish both parts of Module 2',
    icon: 'rocket',
    color: '#0e7490',
    check: (p) => moduleDone(p, 'module-2') && moduleDone(p, 'module-2b'),
  },
  {
    id: 'module-3',
    name: 'Module 3 Complete',
    desc: 'Finish every lesson in Module 3',
    icon: 'rocket',
    color: '#b4233f',
    check: (p) => moduleDone(p, 'module-3'),
  },
];

export function earnedBadges(progress) {
  return BADGES.filter((badge) => badge.check(progress));
}
