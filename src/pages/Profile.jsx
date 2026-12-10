import { useState } from 'react';
import { useProgress } from '../lib/progress.jsx';
import { SECTIONS } from '../content/index.js';
import { BADGES, earnedBadges, levelInfo, liveStreak, overallProgress, sectionProgress, totalXp } from '../lib/game.js';

export default function Profile() {
  const { progress, user, cloudEnabled, syncState, updateProfile, resetProgress } = useProgress();
  const [nick, setNick] = useState(progress.nickname);
  const [confirmReset, setConfirmReset] = useState(false);
  const xp = totalXp(progress);
  const lvl = levelInfo(xp);
  const earned = new Set(earnedBadges(progress).map((b) => b.id));
  const overall = overallProgress(progress);

  const saveNick = (e) => {
    e.preventDefault();
    const clean = nick.trim().slice(0, 24);
    if (clean) updateProfile({ nickname: clean });
  };

  return (
    <>
      <h1>Profile</h1>
      <p>
        Signed in as {user.email || 'Google user'}
        {!cloudEnabled && ' (demo account)'}.{' '}
        {syncState === 'saving' ? 'Saving…' : syncState === 'error' ? 'Error: last save failed.' : 'All progress saved.'}
      </p>

      <h2>Stats</h2>
      <ul>
        <li>Nickname: {progress.nickname}</li>
        <li>
          Level {lvl.level} ({lvl.title}){lvl.next ? `, ${lvl.toNext} XP to ${lvl.next.title}` : ''}
        </li>
        <li>Total XP: {xp}</li>
        <li>Current streak: {liveStreak(progress.streak)} day(s)</li>
        <li>Best streak: {progress.streak?.best || 0} day(s)</li>
        <li>
          Lessons: {overall.done}/{overall.total}
        </li>
      </ul>

      <h2>Progress by section</h2>
      <ul>
        {SECTIONS.map((s) => {
          const sp = sectionProgress(progress, s.id);
          return (
            <li key={s.id}>
              {s.title}: {sp.done}/{sp.total} <progress value={sp.done} max={sp.total} />
            </li>
          );
        })}
      </ul>

      <h2>
        Badges ({earned.size}/{BADGES.length})
      </h2>
      <ul>
        {BADGES.map((b) => (
          <li key={b.id}>
            {earned.has(b.id) ? '[earned]' : '[locked]'} <strong>{b.name}</strong>: {b.desc}
          </li>
        ))}
      </ul>

      <h2>Settings</h2>
      <form onSubmit={saveNick}>
        <label>
          Leaderboard nickname (don't use your real name):{' '}
          <input value={nick} maxLength={24} onChange={(e) => setNick(e.target.value)} />
        </label>{' '}
        <button type="submit">Save</button>
      </form>
      <p>
        <label>
          <input
            type="checkbox"
            checked={progress.showOnLeaderboard}
            onChange={(e) => updateProfile({ showOnLeaderboard: e.target.checked })}
          />{' '}
          Show me on the leaderboard
        </label>
      </p>
      <p>
        {!confirmReset ? (
          <button type="button" onClick={() => setConfirmReset(true)}>
            Reset my progress
          </button>
        ) : (
          <>
            Erase all lessons, XP and badges?{' '}
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
            >
              Yes, reset
            </button>{' '}
            <button type="button" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          </>
        )}
      </p>
    </>
  );
}
