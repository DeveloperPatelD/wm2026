// One component per step type. To add a new step type:
//   1. Make a component here
//   2. Register it in LessonPlayer.jsx (STEP_COMPONENTS + grading)
//   3. Add validation to scripts/check-content.mjs and document it in CONTRIBUTING.md
import { useEffect, useMemo, useState } from 'react';
import RichText from './RichText.jsx';

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ── INFO ────────────────────────────────────────────────────
export function InfoStep({ step }) {
  return (
    <>
      <h2>{step.title}</h2>
      <RichText text={step.body} />
    </>
  );
}

// Shared by multiple choice and true/false
function Choices({ name, legend, options, selection, setSelection, locked, answer }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      {options.map((o) => (
        <p key={String(o.value)}>
          <label>
            <input
              type="radio"
              name={name}
              checked={selection === o.value}
              disabled={locked}
              onChange={() => setSelection(o.value)}
            />{' '}
            {o.label}
            {locked && o.value === answer && ' ← correct answer'}
            {locked && selection === o.value && o.value !== answer && ' ← your answer'}
          </label>
        </p>
      ))}
    </fieldset>
  );
}

// ── MULTIPLE CHOICE ─────────────────────────────────────────
export function McqStep({ step, selection, setSelection, locked }) {
  const options = step.options.map((label, i) => ({ value: i, label }));
  return (
    <Choices
      name="mcq"
      legend={step.prompt}
      options={options}
      selection={selection}
      setSelection={setSelection}
      locked={locked}
      answer={step.answer}
    />
  );
}

// ── TRUE / FALSE ────────────────────────────────────────────
export function TfStep({ step, selection, setSelection, locked }) {
  const options = [
    { value: true, label: 'True' },
    { value: false, label: 'False' },
  ];
  return (
    <Choices
      name="tf"
      legend={`True or false: ${step.statement}`}
      options={options}
      selection={selection}
      setSelection={setSelection}
      locked={locked}
      answer={step.answer}
    />
  );
}

// ── MATCH PAIRS: pick a term, then its match ────────────────
export function MatchStep({ step, onAutoResult }) {
  const left = useMemo(() => shuffle(step.pairs.map((p, i) => ({ id: i, text: p[0] }))), [step]);
  const right = useMemo(() => shuffle(step.pairs.map((p, i) => ({ id: i, text: p[1] }))), [step]);
  const [pick, setPick] = useState(null); // { side, id }
  const [matched, setMatched] = useState([]);
  const [mistakes, setMistakes] = useState(0);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (matched.length === step.pairs.length) {
      onAutoResult(mistakes === 0, mistakes ? `${mistakes} wrong match${mistakes > 1 ? 'es' : ''}` : null);
    }
  }, [matched, step.pairs.length, mistakes, onAutoResult]);

  const choose = (side, id) => {
    if (!pick || pick.side === side) return setPick({ side, id });
    const l = side === 'L' ? id : pick.id;
    const r = side === 'R' ? id : pick.id;
    if (l === r) {
      setMatched((m) => [...m, l]);
      setNote('Match!');
    } else {
      setMistakes((n) => n + 1);
      setNote('Not a match. Try again.');
    }
    setPick(null);
  };

  const column = (items, side) => (
    <ul>
      {items.map((t) => {
        const done = matched.includes(t.id);
        const selected = pick && pick.side === side && pick.id === t.id;
        return (
          <li key={t.id}>
            <button type="button" disabled={done} aria-pressed={selected} onClick={() => choose(side, t.id)}>
              {selected ? '> ' : ''}
              {t.text}
              {done ? ' (matched)' : ''}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <h2>{step.prompt}</h2>
      <p>Pick an item from the first list, then its match from the second list.</p>
      <h3>Terms</h3>
      {column(left, 'L')}
      <h3>Matches</h3>
      {column(right, 'R')}
      <p aria-live="polite">{note}</p>
    </>
  );
}

// ── SORT / IDENTIFICATION GAME: one card at a time ──────────
export function SortStep({ step, onAutoResult }) {
  const items = useMemo(() => shuffle(step.items), [step]);
  const [i, setI] = useState(0);
  const [results, setResults] = useState([]);
  const [last, setLast] = useState(null); // { ok, text, correctBucket }

  const choose = (b) => {
    if (i >= items.length) return;
    const ok = items[i].bucket === b;
    const next = [...results, ok];
    setResults(next);
    setLast({ ok, text: items[i].text, correctBucket: items[i].bucket });
    if (i + 1 >= items.length) {
      const right = next.filter(Boolean).length;
      onAutoResult(right === items.length, `${right}/${items.length} sorted correctly`);
    }
    setI((n) => n + 1);
  };

  const done = i >= items.length;
  return (
    <>
      <h2>{step.prompt}</h2>
      {last && (
        <p aria-live="polite">
          Previous: "{last.text}": {last.ok ? 'Correct.' : `Incorrect. It belongs in "${step.buckets[last.correctBucket]}".`}
        </p>
      )}
      {!done && (
        <>
          <p>
            Card {i + 1} of {items.length}:
          </p>
          <blockquote>{items[i].text}</blockquote>
          <p>
            {step.buckets.map((b, k) => (
              <button key={b} type="button" onClick={() => choose(k)}>
                {b}
              </button>
            ))}
          </p>
        </>
      )}
    </>
  );
}
