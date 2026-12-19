import { useEffect, useState } from 'react';
import { useProgress } from './progress.jsx';
import { currentStreak, totalXp, isUnlocked } from './game.js';
import { findStop } from './content.js';
import Auth from './Auth.jsx';
import Map from './Map.jsx';
import Lesson from './Lesson.jsx';
import Game from './Game.jsx';
import Profile from './Profile.jsx';
import Leaderboard from './Leaderboard.jsx';
import Shop from './Shop.jsx';
import References from './References.jsx';

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const { user, loading, progress, signOut } = useProgress();

  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const [page, id] = hash.replace('#/', '').split('/');

  if (page === 'references' && (!user || loading)) {
    return (
      <>
        <nav>
          <a href="#/">Back</a>
        </nav>
        <References />
      </>
    );
  }
  if (loading) return <p className="center">Loading...</p>;
  if (!user) return <Auth />;
  if (page === 'lesson' && findStop(id) && isUnlocked(progress, id)) {
    if (findStop(id).isGame) return <Game key={id} id={id} />;
    return <Lesson key={id} id={id} />;
  }

  return (
    <>
      <nav>
        <a href="#/">Map</a>
        <a href="#/leaderboard">Leaderboard</a>
        <a href="#/shop">Shop</a>
        <a href="#/profile">Profile</a>
        <a href="#/references">References</a>
        <span className="muted">
          {currentStreak(progress.streak, progress.savers)} day streak · {totalXp(progress)} XP · Coins: {progress.coins}
        </span>
        <button onClick={() => window.confirm('Leave? Your progress cannot be recovered after you leave.') && signOut()}>
          Leave
        </button>
      </nav>
      {page === 'profile' && <Profile />}
      {page === 'leaderboard' && <Leaderboard />}
      {page === 'shop' && <Shop />}
      {page === 'references' && <References />}
      {!['profile', 'leaderboard', 'shop', 'references'].includes(page) && <Map />}
    </>
  );
}
