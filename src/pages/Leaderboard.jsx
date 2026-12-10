import { useEffect, useState } from 'react';
import { useProgress } from '../lib/progress.jsx';
import { fetchLeaderboard } from '../lib/firebase.js';
import { levelInfo } from '../lib/game.js';

export default function Leaderboard() {
  const { user, cloudEnabled, progress } = useProgress();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeaderboard(25)
      .then(setRows)
      .catch((e) => {
        console.error(e);
        setError('Could not load the leaderboard.');
      });
  }, [progress]);

  return (
    <>
      <h1>Leaderboard</h1>
      <p>Top 25 by total XP. Only nicknames are shown.</p>
      {!cloudEnabled && <p><em>Demo mode: only shows accounts created in this browser.</em></p>}
      {error && <p role="alert">{error}</p>}
      {rows && rows.length === 0 && <p>No one yet.</p>}
      {rows && rows.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Nickname</th>
              <th>Level</th>
              <th>XP</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id}>
                <td>{i + 1}</td>
                <td>
                  {r.nickname}
                  {r.id === user.uid && ' (you)'}
                </td>
                <td>{levelInfo(r.xp).title}</td>
                <td>{r.xp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
