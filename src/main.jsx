import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ProgressProvider } from './progress.jsx';
import { play } from './sounds.js';
import './styles.css';

document.addEventListener('click', (e) => {
  if (e.target.closest('button:not(.option), a')) play('click');
});

createRoot(document.getElementById('root')).render(
  <ProgressProvider>
    <App />
  </ProgressProvider>,
);
