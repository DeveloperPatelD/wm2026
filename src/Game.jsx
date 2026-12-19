import { useEffect, useRef, useState } from 'react';
import { findStop } from './content.js';
import { useProgress } from './progress.jsx';
import Badge from './Badge.jsx';
import { play } from './sounds.js';

const WIDTH = 600;
const HEIGHT = 300;
const GROUND = 250;
const STEP = 1000 / 60;
const STARS = Array.from({ length: 50 }, () => ({ x: Math.random() * WIDTH, y: Math.random() * HEIGHT }));

const HINTS = {
  jump: 'Space or tap to jump over the meteors.',
  flappy: 'Space or tap to fly through the gaps.',
  click: 'Click or tap as many asteroids as you can in one minute.',
};

function newAsteroid() {
  return {
    x: 40 + Math.random() * (WIDTH - 80),
    y: 40 + Math.random() * (HEIGHT - 80),
    size: 18 + Math.random() * 14,
    speedX: (Math.random() - 0.5) * 3,
    speedY: (Math.random() - 0.5) * 3,
  };
}

export default function Game({ id }) {
  const stop = findStop(id);
  const type = stop.type;
  const goal = type === 'click' ? 50 : 10;
  const { completeLesson } = useProgress();
  const canvasRef = useRef(null);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [over, setOver] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let y = type === 'jump' ? GROUND : HEIGHT / 2;
    let speedY = 0;
    let obstacles = [];
    let asteroids = [newAsteroid(), newAsteroid(), newAsteroid()];
    let frame = 0;
    let framesLeft = 60 * 60;
    let nextObstacle = 60;
    let points = 0;
    let started = false;
    let running = true;
    let last = performance.now();
    let animation;

    function addPoint() {
      points++;
      setScore(points);
      play('point');
    }

    function finish(won) {
      running = false;
      if (won) {
        play('complete');
        setResult(completeLesson(id, 1, 1));
      } else {
        play('crash');
        setOver(true);
      }
    }

    function press() {
      if (!running || type === 'click') return;
      started = true;
      if (type === 'flappy') {
        speedY = -7;
        play('jump');
      } else if (y >= GROUND) {
        speedY = -12;
        play('jump');
      }
    }

    function onKey(e) {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        press();
      }
    }

    function onPointer(e) {
      if (type !== 'click') {
        press();
        return;
      }
      if (!running) return;
      started = true;
      const box = canvas.getBoundingClientRect();
      const x = ((e.clientX - box.left) * WIDTH) / box.width;
      const clickY = ((e.clientY - box.top) * HEIGHT) / box.height;
      const index = asteroids.findIndex((a) => Math.hypot(a.x - x, a.y - clickY) < a.size + 8);
      if (index >= 0) {
        asteroids[index] = newAsteroid();
        addPoint();
        if (points >= goal) finish(true);
      }
    }

    function crashed() {
      if (type === 'flappy' && (y < 0 || y > HEIGHT)) return true;
      for (const o of obstacles) {
        if (type === 'jump' && o.x + o.size > 62 && o.x - o.size < 96 && y > GROUND - o.size * 2 + 6) return true;
        if (type === 'flappy' && o.x < 115 && o.x + 60 > 85 && (y - 12 < o.gap - 70 || y + 12 > o.gap + 70)) return true;
      }
      return false;
    }

    function updateClick() {
      framesLeft--;
      if (framesLeft % 60 === 0) setTimeLeft(framesLeft / 60);
      for (const a of asteroids) {
        a.x += a.speedX;
        a.y += a.speedY;
        if (a.x < a.size || a.x > WIDTH - a.size) a.speedX *= -1;
        if (a.y < a.size || a.y > HEIGHT - a.size) a.speedY *= -1;
      }
      if (framesLeft <= 0) finish(points >= goal);
    }

    function update() {
      if (type === 'click') {
        updateClick();
        return;
      }
      frame++;
      speedY += type === 'jump' ? 0.6 : 0.4;
      y += speedY;
      if (type === 'jump' && y > GROUND) {
        y = GROUND;
        speedY = 0;
      }
      if (frame >= nextObstacle) {
        if (type === 'jump') {
          obstacles.push({ x: WIDTH + 30, size: 12 + Math.random() * 12 });
          nextObstacle = frame + 55 + Math.random() * 60;
        } else {
          obstacles.push({ x: WIDTH, gap: 80 + Math.random() * 140 });
          nextObstacle = frame + 100;
        }
      }
      for (const o of obstacles) {
        o.x -= type === 'jump' ? 6 : 3;
        if (!o.passed && o.x < 25) {
          o.passed = true;
          addPoint();
        }
      }
      obstacles = obstacles.filter((o) => o.x > -80);
      if (crashed()) finish(false);
      else if (points >= goal) finish(true);
    }

    function drawDino() {
      ctx.fillStyle = '#7cfc8a';
      ctx.fillRect(60, y - 30, 26, 22);
      ctx.fillRect(78, y - 44, 20, 16);
      ctx.fillRect(54, y - 26, 8, 8);
      ctx.fillRect(64, y - 8, 6, 8);
      ctx.fillRect(78, y - 8, 6, 8);
      ctx.fillStyle = '#000';
      ctx.fillRect(91, y - 40, 3, 3);
      ctx.strokeStyle = '#9fd8ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(88, y - 36, 15, 0, Math.PI * 2);
      ctx.stroke();
    }

    function drawRocket() {
      ctx.fillStyle = '#ffb020';
      ctx.beginPath();
      ctx.moveTo(86, y - 6);
      ctx.lineTo(74, y);
      ctx.lineTo(86, y + 6);
      ctx.fill();
      ctx.fillStyle = '#f2f4ff';
      ctx.fillRect(86, y - 8, 22, 16);
      ctx.beginPath();
      ctx.moveTo(108, y - 8);
      ctx.lineTo(120, y);
      ctx.lineTo(108, y + 8);
      ctx.fill();
      ctx.fillStyle = '#ff4f6d';
      ctx.fillRect(86, y - 13, 8, 5);
      ctx.fillRect(86, y + 8, 8, 5);
      ctx.fillStyle = '#4cc9f0';
      ctx.fillRect(100, y - 3, 5, 6);
    }

    function drawAsteroid(x, rockY, size) {
      ctx.fillStyle = '#8a7a6a';
      ctx.beginPath();
      ctx.arc(x, rockY, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5e5248';
      ctx.beginPath();
      ctx.arc(x - size / 3, rockY - size / 4, size / 4, 0, Math.PI * 2);
      ctx.fill();
    }

    function draw() {
      ctx.fillStyle = '#05060f';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = '#ffffff90';
      for (const s of STARS) ctx.fillRect(s.x, s.y, 2, 2);
      if (type === 'click') {
        for (const a of asteroids) drawAsteroid(a.x, a.y, a.size);
      }
      for (const o of obstacles) {
        if (type === 'jump') {
          drawAsteroid(o.x, GROUND - o.size, o.size);
        } else {
          ctx.fillStyle = '#8a7a6a';
          ctx.fillRect(o.x, 0, 60, o.gap - 70);
          ctx.fillRect(o.x, o.gap + 70, 60, HEIGHT);
        }
      }
      if (type === 'jump') {
        ctx.fillStyle = '#555';
        ctx.fillRect(0, GROUND, WIDTH, HEIGHT - GROUND);
        drawDino();
      }
      if (type === 'flappy') drawRocket();
      ctx.fillStyle = '#fff';
      ctx.font = '20px sans-serif';
      ctx.textAlign = 'center';
      if (!started) ctx.fillText(type === 'click' ? 'Click an asteroid to start' : 'Press space or tap to start', WIDTH / 2, 30);
      if (!running && points < goal) ctx.fillText(type === 'click' ? 'Time is up' : 'Game over', WIDTH / 2, 120);
      ctx.textAlign = 'left';
    }

    function loop(now) {
      while (now - last >= STEP) {
        if (started && running) update();
        last += STEP;
      }
      draw();
      if (running) animation = requestAnimationFrame(loop);
    }

    window.addEventListener('keydown', onKey);
    canvas.addEventListener('pointerdown', onPointer);
    animation = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener('keydown', onKey);
      canvas.removeEventListener('pointerdown', onPointer);
    };
  }, [round]);

  function restart() {
    setScore(0);
    setTimeLeft(60);
    setOver(false);
    setRound(round + 1);
  }

  return (
    <main className="lesson">
      <p className="muted center">{stop.title}</p>
      <div className="top">
        <a className="button" href="#/">
          ← Back
        </a>
        <div className="bar">
          <div style={{ width: Math.min(score / goal, 1) * 100 + '%' }} />
        </div>
      </div>

      {result ? (
        <>
          <div className="box">
            <h2>{stop.title} complete!</h2>
            <p>XP earned: {result.xpEarned}</p>
            <p>Coins earned: {result.coinsEarned}</p>
            {result.multiplierUsed && <p>XP Multiplier used: double XP!</p>}
            {result.saverUsed && <p>Streak Saver used: your streak is safe!</p>}
            {result.newBadges.length > 0 && <p>New badge!</p>}
            <div className="badges">
              {result.newBadges.map((badge) => (
                <Badge key={badge.id} badge={badge} earned />
              ))}
            </div>
          </div>
          <a className="button" href="#/">
            Back to the map
          </a>
        </>
      ) : (
        <>
          <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} className="game" />
          <p className="center">
            Score: {score} / {goal}
            {type === 'click' && ' · Time left: ' + timeLeft + 's'}
          </p>
          <p className="center muted">{HINTS[type]}</p>
          {over && (
            <p className="center">
              <button onClick={restart}>Try again</button>
            </p>
          )}
        </>
      )}
    </main>
  );
}
