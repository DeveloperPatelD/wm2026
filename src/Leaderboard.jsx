import { useEffect, useState } from 'react';
import { useProgress } from './progress.jsx';
import { getLeaderboard } from './firebase.js';
import { rank } from './game.js';

export default function Leaderboard() {
  const { user, progress } = useProgress();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    getLeaderboard().then(setRows).catch(() => setRows([]));
  }, [progress]);

  return (
    <main className="narrow">
      <h1>Leaderboard</h1>
      <p className="muted">Top 25 by XP. Only nicknames are shown.</p>
      <table>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id} className={row.id === user.uid ? 'me' : ''}>
              <td>{i + 1}</td>
              <td>{row.nickname}</td>
              <td>{rank(row.xp).title}</td>
              <td>{row.xp} XP</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
