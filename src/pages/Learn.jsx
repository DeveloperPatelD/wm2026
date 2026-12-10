import { SECTIONS } from '../content/index.js';
import { useProgress } from '../lib/progress.jsx';
import { lessonState, sectionProgress, overallProgress, levelInfo, totalXp } from '../lib/game.js';

const STATUS = { done: '[done]', available: '[open]', locked: '[locked]' };

export default function Learn() {
  const { progress } = useProgress();
  const overall = overallProgress(progress);
  const lvl = levelInfo(totalXp(progress));

  const lessonItem = (lesson) => {
    const state = lessonState(progress, lesson.id);
    const c = progress.completed[lesson.id];
    return (
      <li key={lesson.id}>
        {STATUS[state]}{' '}
        {state === 'locked' ? lesson.title : <a href={`#/lesson/${lesson.id}`}>{lesson.title}</a>}
        {c && ` (${Math.round(c.score * 100)}%${c.perfect ? ', perfect' : ''})`}
      </li>
    );
  };

  return (
    <>
      <h1>Learn</h1>
      <p>
        Overall: {overall.done}/{overall.total} lessons{' '}
        <progress value={overall.done} max={overall.total} /> {Math.round(overall.pct * 100)}%
      </p>
      <p>
        Level {lvl.level} ({lvl.title}){lvl.next ? `, ${lvl.toNext} XP to ${lvl.next.title}` : ''}
      </p>

      {SECTIONS.map((section, i) => {
        const sp = sectionProgress(progress, section.id);
        return (
          <section key={section.id}>
            <h2>
              Section {i + 1}: {section.title} ({sp.done}/{sp.total})
            </h2>
            {section.units.map((unit) => (
              <div key={unit.id}>
                <h3>{unit.title}</h3>
                <ol>{unit.lessons.map(lessonItem)}</ol>
              </div>
            ))}
            <h3>Checkpoint</h3>
            <ul>{lessonItem(section.checkpoint)}</ul>
          </section>
        );
      })}
    </>
  );
}
