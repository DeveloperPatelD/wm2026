import { useEffect, useState } from 'react';
import { findStop } from './content.js';
import { useProgress } from './progress.jsx';
import Badge from './Badge.jsx';
import { play } from './sounds.js';

function InfoSlide({ text, seenBefore, onSeen, onNext }) {
  const [firstTime] = useState(!seenBefore);
  const [shown, setShown] = useState(seenBefore ? text.length : 0);
  const finished = shown >= text.length;

  useEffect(() => {
    if (finished) {
      onSeen();
      return;
    }
    const timer = setTimeout(() => setShown(shown + 1), Math.min(30, 6000 / text.length));
    return () => clearTimeout(timer);
  }, [shown]);

  return (
    <>
      <div className="box" onClick={() => setShown(text.length)}>
        {text.slice(0, shown)}
      </div>
      {finished && (
        <button className={firstTime ? 'pulse' : ''} onClick={onNext}>
          Tell me more
        </button>
      )}
    </>
  );
}

function isCorrect(slide, option) {
  return [].concat(slide.answer).includes(option);
}

function QuestionSlide({ slide, chosen, onChoose, onNext }) {
  const answered = chosen !== undefined;
  return (
    <>
      <div className="box">{slide.question}</div>
      {slide.options.map((option, i) => {
        let style = 'option';
        if (answered && isCorrect(slide, i)) style += ' right';
        else if (answered && i === chosen) style += ' wrong';
        return (
          <button key={i} className={style} disabled={answered} onClick={() => onChoose(i)}>
            {option}
          </button>
        );
      })}
      {answered && (
        <p className={isCorrect(slide, chosen) ? 'good' : 'bad'}>
          {slide.explain
            ? slide.explain[chosen]
            : isCorrect(slide, chosen)
              ? 'Correct!'
              : 'Wrong. The answer is ' + [].concat(slide.answer).map((i) => slide.options[i]).join(' or ') + '.'}
        </p>
      )}
      {onNext && <button onClick={onNext}>Next</button>}
    </>
  );
}

export default function Lesson({ id }) {
  const stop = findStop(id);
  const slides = stop.slides;
  const { completeLesson } = useProgress();
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState({});
  const [answers, setAnswers] = useState({});
  const [waiting, setWaiting] = useState(false);
  const [result, setResult] = useState(null);
  const slide = slides[index];

  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(next, 1500);
    return () => clearTimeout(timer);
  }, [waiting]);

  function next() {
    setWaiting(false);
    if (index + 1 < slides.length) {
      setIndex(index + 1);
      return;
    }
    let total = 0;
    let correct = 0;
    slides.forEach((s, i) => {
      if (s.type === 'QS') {
        total++;
        if (isCorrect(s, answers[i])) correct++;
      }
    });
    play('complete');
    setResult({ total, correct, ...completeLesson(id, correct, total) });
  }

  function back() {
    setWaiting(false);
    if (index === 0) window.location.hash = '#/';
    else setIndex(index - 1);
  }

  function choose(option) {
    play(isCorrect(slide, option) ? 'correct' : 'wrong');
    setAnswers({ ...answers, [index]: option });
    if (!slide.explain) setWaiting(true);
  }

  const percent = result ? 100 : (index / slides.length) * 100;

  return (
    <main className="lesson">
      <p className="muted center">{stop.title}</p>
      <div className="top">
        {!result && <button onClick={back}>← Back</button>}
        <div className="bar">
          <div style={{ width: percent + '%' }} />
        </div>
      </div>

      {result && (
        <>
          <div className="box">
            <h2>{stop.title} complete!</h2>
            {result.total > 0 && (
              <p>
                You got {result.correct} of {result.total} right.
              </p>
            )}
            <p>XP earned: {result.xpEarned}</p>
            <p>Coins earned: {result.coinsEarned}</p>
            {result.multiplierUsed && <p>XP Multiplier used: double XP!</p>}
            {result.saverUsed && <p>Streak Saver used: your streak is safe!</p>}
            {result.newBadges.length > 0 && <p>New badge!</p>}
            <div className="badges">
              {result.newBadges.map((badge) => (
                <Badge key={badge.id} badge={badge} earned />
              ))}
            </div>
          </div>
          <a className="button" href="#/">
            Back to the map
          </a>
        </>
      )}

      {!result && slide.type === 'ES' && (
        <InfoSlide
          key={index}
          text={slide.text}
          seenBefore={seen[index]}
          onSeen={() => setSeen({ ...seen, [index]: true })}
          onNext={next}
        />
      )}

      {!result && slide.type === 'QS' && (
        <QuestionSlide
          key={index}
          slide={slide}
          chosen={answers[index]}
          onChoose={choose}
          onNext={answers[index] !== undefined && !waiting ? next : null}
        />
      )}
    </main>
  );
}
