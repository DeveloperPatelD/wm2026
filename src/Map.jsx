import { useEffect, useState } from 'react';
import { MODULES, moduleStops } from './content.js';
import { useProgress } from './progress.jsx';
import { nextStop, doneCount, isUnlocked } from './game.js';
import Rocket from './Rocket.jsx';

const ZIGZAG = [170, 250, 100, 240, 90];
const GAP = 170;
let lastRocketSpot = null;

function ModuleMap({ module }) {
  const { progress } = useProgress();
  const stops = moduleStops(module);
  const known = stops.filter((stop) => isUnlocked(progress, stop.id));
  const spots = known.map((stop, i) => ({ stop, x: ZIGZAG[i % ZIGZAG.length], y: 90 + i * GAP }));
  const target = nextStop(progress);
  const hasRocket = stops.some((s) => s.id === target);
  const startSpot = stops.some((s) => s.id === lastRocketSpot) ? lastRocketSpot : target;
  const [rocketAt, setRocketAt] = useState(startSpot);

  useEffect(() => {
    if (!hasRocket) return;
    lastRocketSpot = target;
    const timer = setTimeout(() => setRocketAt(target), 400);
    return () => clearTimeout(timer);
  }, [target]);

  if (spots.length === 0) return null;

  const rocketSpot = spots.find((s) => s.stop.id === rocketAt) || spots[0];
  const height = spots[spots.length - 1].y + 120;

  return (
    <section>
      <h1>{module.title}</h1>
      <p className="muted center">
        {doneCount(progress, stops)} of {stops.length} complete
      </p>
      <div className="map" style={{ height }}>
        <svg className="route" width="340" height={height}>
          <polyline points={spots.map((s) => s.x + ',' + s.y).join(' ')} />
        </svg>
        {spots.map(({ stop, x, y }, i) => (
          <a
            key={stop.id}
            href={'#/lesson/' + stop.id}
            className={(stop.isTest ? 'planet ' + stop.look : 'meteor') + (stop.id === target ? ' current' : '')}
            style={{ left: x, top: y, '--turn': i * 70 + 'deg' }}
          >
            <span className="rock" />
            {progress.completed[stop.id] && <span className="check">✓</span>}
            <span className="label">{stop.title}</span>
          </a>
        ))}
        {hasRocket && (
          <div className="rocket" style={{ left: rocketSpot.x, top: rocketSpot.y }}>
            <Rocket />
          </div>
        )}
      </div>
      {known.length < stops.length && <div className="unknown" />}
    </section>
  );
}

export default function Map() {
  return (
    <main>
      <p className="muted center">Known universe</p>
      {MODULES.map((module) => (
        <ModuleMap key={module.id} module={module} />
      ))}
    </main>
  );
}
