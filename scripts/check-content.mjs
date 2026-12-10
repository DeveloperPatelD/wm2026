// Checks every lesson for mistakes before they reach the live site.
// Run it with:  npm run check:content
import { SECTIONS, ALL_LESSONS } from '../src/content/index.js';

const errors = [];
const err = (where, msg) => errors.push(`✗ ${where}: ${msg}`);
const seen = new Set();

for (const lesson of ALL_LESSONS) {
  const where = `${lesson.sectionId} → ${lesson.id || '(missing id)'}`;
  if (!lesson.id) err(where, 'lesson is missing an "id"');
  if (!/^[a-z0-9-]+$/.test(lesson.id || '')) err(where, 'id must be lowercase-with-dashes');
  if (seen.has(lesson.id)) err(where, 'duplicate lesson id (ids must be unique across ALL sections)');
  seen.add(lesson.id);
  if (!lesson.title) err(where, 'missing "title"');
  if (!lesson.icon) err(where, 'missing "icon" (an emoji)');
  if (!Array.isArray(lesson.steps) || lesson.steps.length === 0) {
    err(where, 'needs at least one step');
    continue;
  }
  if (!lesson.steps.some((s) => s.type !== 'info')) err(where, 'needs at least one question step');

  lesson.steps.forEach((s, i) => {
    const at = `${where} → step ${i + 1} (${s.type})`;
    switch (s.type) {
      case 'info':
        if (!s.title || !s.body) err(at, 'info steps need "title" and "body"');
        break;
      case 'mcq':
        if (!s.prompt) err(at, 'missing "prompt"');
        if (!Array.isArray(s.options) || s.options.length < 2 || s.options.length > 4) err(at, '"options" needs 2–4 choices');
        else if (!Number.isInteger(s.answer) || s.answer < 0 || s.answer >= s.options.length)
          err(at, `"answer" must be the index of the right option (0–${s.options.length - 1})`);
        if (!s.explain) err(at, 'add an "explain" so students learn from mistakes');
        break;
      case 'tf':
        if (!s.statement) err(at, 'missing "statement"');
        if (typeof s.answer !== 'boolean') err(at, '"answer" must be true or false (no quotes)');
        if (!s.explain) err(at, 'add an "explain"');
        break;
      case 'match':
        if (!s.prompt) err(at, 'missing "prompt"');
        if (!Array.isArray(s.pairs) || s.pairs.length < 2 || s.pairs.length > 6) err(at, '"pairs" needs 2–6 pairs');
        else s.pairs.forEach((p, j) => Array.isArray(p) && p.length === 2 && p[0] && p[1] ? null : err(at, `pair ${j + 1} must be ["term", "match"]`));
        break;
      case 'sort':
        if (!s.prompt) err(at, 'missing "prompt"');
        if (!Array.isArray(s.buckets) || s.buckets.length < 2 || s.buckets.length > 3) err(at, '"buckets" needs 2–3 names');
        if (!Array.isArray(s.items) || s.items.length < 2) err(at, '"items" needs at least 2 cards');
        else
          s.items.forEach((it, j) => {
            if (!it.text) err(at, `item ${j + 1} is missing "text"`);
            if (!Number.isInteger(it.bucket) || it.bucket < 0 || it.bucket >= (s.buckets?.length || 0))
              err(at, `item ${j + 1} "bucket" must be 0–${(s.buckets?.length || 1) - 1}`);
          });
        break;
      default:
        err(at, `unknown step type "${s.type}" (use info, mcq, tf, match, or sort)`);
    }
  });
}

for (const s of SECTIONS) {
  if (!/^#[0-9a-fA-F]{6}$/.test(s.color || '') || !/^#[0-9a-fA-F]{6}$/.test(s.colorDark || ''))
    err(s.id, '"color" and "colorDark" must be hex colors like "#8B5CF6"');
}

const qCount = ALL_LESSONS.reduce((n, l) => n + l.steps.filter((s) => s.type !== 'info').length, 0);
if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log(`✓ Content OK: ${SECTIONS.length} sections, ${ALL_LESSONS.length} lessons, ${qCount} questions.`);
