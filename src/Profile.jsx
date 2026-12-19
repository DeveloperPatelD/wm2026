import { useProgress, randomNickname } from './progress.jsx';
import { STOPS } from './content.js';
import Badge from './Badge.jsx';
import { BADGES, earnedBadges, rank, currentStreak, totalXp, doneCount } from './game.js';

export default function Profile() {
  const { progress, saveError, update, resetProgress } = useProgress();
  const xp = totalXp(progress);
  const earned = earnedBadges(progress).map((b) => b.id);

  function reset() {
    if (window.confirm('Erase all your progress?')) resetProgress();
  }

  return (
    <main className="narrow">
      <h1>{progress.nickname}</h1>
      <p className="muted">
        {saveError ? 'Last save failed' : 'Progress saved'}
      </p>

      <ul>
        <li>
          Level {rank(xp).level}: {rank(xp).title}
        </li>
        <li>{xp} XP</li>
        <li>Streak: {currentStreak(progress.streak, progress.savers)} (best {progress.streak.best})</li>
        <li>Coins: {progress.coins}</li>
        <li>Streak Savers: {progress.savers}</li>
        <li>XP Multipliers: {progress.multipliers}</li>
        <li>
          Completed: {doneCount(progress, STOPS)} of {STOPS.length}
        </li>
      </ul>

      <h2>
        Badges ({earned.length}/{BADGES.length})
      </h2>
      <div className="badges">
        {BADGES.map((badge) => (
          <Badge key={badge.id} badge={badge} earned={earned.includes(badge.id)} />
        ))}
      </div>

      <h2>Settings</h2>
      <p>
        <button onClick={() => update({ ...progress, nickname: randomNickname() })}>New random nickname</button>
      </p>
      <label>
        <input
          type="checkbox"
          checked={progress.showOnLeaderboard}
          onChange={(e) => update({ ...progress, showOnLeaderboard: e.target.checked })}
        />{' '}
        Show me on the leaderboard
      </label>
      <p>
        <button onClick={reset}>Reset my progress</button>
      </p>
    </main>
  );
}
