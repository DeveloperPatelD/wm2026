import { useRoute } from './lib/router.js';
import { useProgress } from './lib/progress.jsx';
import { liveStreak, totalXp } from './lib/game.js';
import AuthScreen from './pages/AuthScreen.jsx';
import Learn from './pages/Learn.jsx';
import LessonPlayer from './pages/LessonPlayer.jsx';
import Profile from './pages/Profile.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import { LESSON_BY_ID } from './content/index.js';

export default function App() {
  const { page, param } = useRoute();
  const { user, authReady, progress, signOut } = useProgress();

  if (!authReady) return <p>Loading…</p>;

  // Nothing is visible until the student signs in or creates an account.
  if (!user) return <AuthScreen />;

  if (page === 'lesson' && LESSON_BY_ID[param]) {
    return <LessonPlayer key={param} lessonId={param} />;
  }

  let content;
  if (page === 'profile') content = <Profile />;
  else if (page === 'leaderboard') content = <Leaderboard />;
  else content = <Learn />;

  return (
    <>
      <header>
        <strong>AI Launchpad</strong>
        <nav aria-label="Main">
          <a href="#/learn">Learn</a> | <a href="#/leaderboard">Leaderboard</a> | <a href="#/profile">Profile</a>
        </nav>
        <span>
          Streak: {liveStreak(progress.streak)} · XP: {totalXp(progress)} ·{' '}
          <button type="button" onClick={signOut}>
            Sign out
          </button>
        </span>
      </header>
      <hr />
      <main>{content}</main>
    </>
  );
}
