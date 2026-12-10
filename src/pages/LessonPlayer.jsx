import { useCallback, useState } from 'react';
import { LESSON_BY_ID } from '../content/index.js';
import { useProgress } from '../lib/progress.jsx';
import { InfoStep, McqStep, TfStep, MatchStep, SortStep } from '../components/Steps.jsx';
import CompleteScreen from '../components/CompleteScreen.jsx';

const STEP_COMPONENTS = { info: InfoStep, mcq: McqStep, tf: TfStep, match: MatchStep, sort: SortStep };
const isQuestion = (s) => s.type !== 'info';
const selfGraded = (s) => s.type === 'match' || s.type === 'sort'; // these report their own result

export default function LessonPlayer({ lessonId }) {
  const lesson = LESSON_BY_ID[lessonId];
  const { completeLesson } = useProgress();

  // Missed multiple-choice / true-false questions are asked once more at the end.
  const [queue, setQueue] = useState(() => lesson.steps.map((s, i) => ({ ...s, key: `s${i}` })));
  const [pos, setPos] = useState(0);
  const [selection, setSelection] = useState(null);
  const [feedback, setFeedback] = useState(null); // { correct, detail }
  const [firstTry, setFirstTry] = useState({}); // step key -> correct on first attempt?
  const [result, setResult] = useState(null);

  const step = queue[pos];
  const totalQuestions = lesson.steps.filter(isQuestion).length;

  const record = useCallback(
    (correct, detail) => {
      setFeedback({ correct, detail });
      const baseKey = step.key.replace(/-retry$/, '');
      setFirstTry((ft) => (baseKey in ft ? ft : { ...ft, [baseKey]: correct }));
      if (!correct && !selfGraded(step) && !step.key.endsWith('-retry')) {
        setQueue((q) => [...q, { ...step, key: `${step.key}-retry` }]);
      }
    },
    [step],
  );

  const advance = () => {
    if (pos + 1 >= queue.length) {
      const correct = Object.values(firstTry).filter(Boolean).length;
      setResult({ correct, total: totalQuestions, ...completeLesson(lesson.id, correct, totalQuestions) });
      return;
    }
    setPos((p) => p + 1);
    setSelection(null);
    setFeedback(null);
  };

  if (result) return <CompleteScreen lesson={lesson} result={result} />;

  const Component = STEP_COMPONENTS[step.type];
  const correctText =
    step.type === 'mcq' ? step.options[step.answer] : step.type === 'tf' ? (step.answer ? 'True' : 'False') : null;

  return (
    <main>
      <p>
        <a href="#/learn">Exit lesson</a>
      </p>
      <h1>{lesson.title}</h1>
      <p>
        Step {pos + 1} of {queue.length} <progress value={pos + (feedback ? 1 : 0)} max={queue.length} />
      </p>
      <hr />

      {step.key.endsWith('-retry') && <p>Try this one again:</p>}
      <Component
        key={step.key}
        step={step}
        lesson={lesson}
        selection={selection}
        setSelection={setSelection}
        locked={Boolean(feedback)}
        onAutoResult={record}
      />

      <hr />
      <div aria-live="assertive">
        {feedback && (
          <>
            <p>
              <strong>{feedback.correct ? 'Correct.' : 'Incorrect.'}</strong>
              {!feedback.correct && correctText && ` Correct answer: ${correctText}`}
              {feedback.detail && ` ${feedback.detail}.`}
            </p>
            {step.explain && <p>{step.explain}</p>}
          </>
        )}
      </div>

      {step.type === 'info' || feedback ? (
        <button type="button" onClick={advance} autoFocus>
          Continue
        </button>
      ) : !selfGraded(step) ? (
        <button type="button" disabled={selection === null} onClick={() => record(selection === step.answer)}>
          Check
        </button>
      ) : null}
    </main>
  );
}
