import { useState } from 'react';
import { cloudEnabled, signInWithEmail, signUpWithEmail, signInWithGoogle, resetPassword } from '../lib/firebase.js';

const friendly = (code = '') =>
  ({
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/email-already-in-use': 'That email already has an account. Sign in instead.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/invalid-email': 'That email is not valid.',
    'auth/popup-closed-by-user': 'Sign-in window was closed.',
    'auth/unauthorized-domain': 'This website address is not in Firebase "Authorized domains".',
    'auth/admin-restricted-operation': 'Your school account may block outside apps. Use email and password.',
  })[code] || 'Something went wrong. Try again.';

export default function AuthScreen() {
  const [mode, setMode] = useState('signin'); // signin | signup
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const run = async (fn) => {
    setBusy(true);
    setMessage('');
    try {
      await fn();
    } catch (e) {
      setMessage(friendly(e.code));
    } finally {
      setBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    run(() => (mode === 'signin' ? signInWithEmail(email, password) : signUpWithEmail(email, password)));
  };

  const forgot = () => {
    if (!email) return setMessage('Enter your email above first.');
    run(async () => {
      await resetPassword(email);
      setMessage('Password reset email sent.');
    });
  };

  return (
    <main>
      <h1>AI Launchpad</h1>
      <p>Sign in or create an account to start learning.</p>

      {!cloudEnabled && (
        <p>
          <em>
            Demo mode: Firebase is not connected yet, so accounts are stored only in this browser. Don't use a real
            password.
          </em>
        </p>
      )}

      <h2>{mode === 'signin' ? 'Sign in' : 'Create account'}</h2>
      <form onSubmit={submit}>
        <p>
          <label>
            Email
            <br />
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </label>
        </p>
        <p>
          <label>
            Password (6+ characters)
            <br />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            />
          </label>
        </p>
        {message && <p role="alert">{message}</p>}
        <button type="submit" disabled={busy}>
          {mode === 'signin' ? 'Sign in' : 'Create account'}
        </button>
      </form>

      <p>
        {mode === 'signin' ? (
          <button type="button" onClick={() => setMode('signup')}>
            No account? Create one
          </button>
        ) : (
          <button type="button" onClick={() => setMode('signin')}>
            Have an account? Sign in
          </button>
        )}{' '}
        {cloudEnabled && mode === 'signin' && (
          <button type="button" onClick={forgot}>
            Forgot password
          </button>
        )}
      </p>

      {cloudEnabled && (
        <p>
          <button type="button" disabled={busy} onClick={() => run(signInWithGoogle)}>
            Continue with Google
          </button>
        </p>
      )}
    </main>
  );
}
