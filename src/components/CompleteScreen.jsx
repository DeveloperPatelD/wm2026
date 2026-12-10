import { go } from '../lib/router.js';

export default function CompleteScreen({ lesson, result }) {
  const accuracy = result.total ? Math.round((result.correct / result.total) * 100) : 100;

  return (
    <main>
      <h1>{lesson.isCheckpoint ? 'Checkpoint complete' : 'Lesson complete'}</h1>
      <p>{lesson.title}</p>
      <ul>
        <li>
          XP earned: {result.xpEarned}
          {result.replay && result.xpEarned === 0 && ' (already earned; beat your old score for more)'}
        </li>
        <li>
          Accuracy: {accuracy}% ({result.correct}/{result.total} on first try){accuracy === 100 && ', perfect bonus'}
        </li>
        <li>Streak: {result.streak} day(s)</li>
      </ul>

      {result.newBadges.length > 0 && (
        <>
          <h2>New badge{result.newBadges.length > 1 ? 's' : ''}</h2>
          <ul>
            {result.newBadges.map((b) => (
              <li key={b.id}>
                <strong>{b.name}</strong>: {b.desc}
              </li>
            ))}
          </ul>
        </>
      )}

      <p>
        <button type="button" onClick={() => go('/learn')} autoFocus>
          Continue
        </button>{' '}
        <button type="button" onClick={() => window.location.reload()}>
          Practice again
        </button>
      </p>
    </main>
  );
}
