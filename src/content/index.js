// Combines the three sections and builds lookup helpers.
// To add a new section: create a file like the others and add it to SECTIONS.
import fundamentals from './fundamentals.js';
import tools from './tools.js';
import ethics from './ethics.js';

export const SECTIONS = [fundamentals, tools, ethics];

// Flat, ordered list of every lesson (checkpoints included).
// Order matters: a lesson unlocks when the one before it is complete.
export const ALL_LESSONS = SECTIONS.flatMap((section) => [
  ...section.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({ ...lesson, sectionId: section.id, unitId: unit.id, isCheckpoint: false })),
  ),
  { ...section.checkpoint, sectionId: section.id, unitId: 'checkpoint', isCheckpoint: true },
]);

export const LESSON_BY_ID = Object.fromEntries(ALL_LESSONS.map((l) => [l.id, l]));
export const SECTION_BY_ID = Object.fromEntries(SECTIONS.map((s) => [s.id, s]));

export function lessonsInSection(sectionId) {
  return ALL_LESSONS.filter((l) => l.sectionId === sectionId);
}
