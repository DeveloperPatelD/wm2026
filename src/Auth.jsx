import { useState } from 'react';
import { useProgress, randomNickname } from './progress.jsx';

export default function Auth() {
  const { start } = useProgress();
  const [nickname, setNickname] = useState(randomNickname());
  const [error, setError] = useState(false);

  function begin() {
    setError(false);
    start(nickname).catch(() => setError(true));
  }

  return (
    <main className="narrow center">
      <h1>AI Launchpad</h1>
      <div className="box tutorial">
        You are lost in space and are trying to get back to Earth. Bounce from meteor to meteor to see further into the
        distance and get closer to Earth, obviously through learning in your rocketship. On the way, play fun games, and
        learn about Artificial Intelligence, and complete unit exams to evaluate your learning. Unlock badges for
        achievements and gain experience points along the way. Good luck on your journey, and we are excited to see you
        back home.
      </div>
      <p className="muted">Pick a nickname to start your mission.</p>
      <div className="box nickname">{nickname}</div>
      <button onClick={() => setNickname(randomNickname())}>Shuffle</button>
      <button onClick={begin}>Start</button>
      {error && <p className="bad">Could not start. Try again.</p>}
      <p>
        <a href="#/references">References</a>
      </p>
    </main>
  );
}
