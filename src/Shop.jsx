import { useProgress } from './progress.jsx';

const ITEMS = [
  { key: 'savers', name: 'Streak Saver', price: 2, desc: 'Keeps your streak alive if you miss a day.' },
  { key: 'multipliers', name: 'XP Multiplier', price: 3, desc: 'Doubles the XP from your next new lesson, game, or unit test.' },
];

export default function Shop() {
  const { progress, buy } = useProgress();

  return (
    <main className="narrow">
      <h1>Shop</h1>
      <p className="center">Coins: {progress.coins}</p>
      <p className="muted center">Earn 1 coin for each lesson, 2 for each unit test, and 2 for each game you pass.</p>
      {ITEMS.map((item) => (
        <div className="box" key={item.key}>
          <h2>{item.name}</h2>
          <p>{item.desc}</p>
          <p>
            Price: {item.price} coins · You own: {progress[item.key]}
          </p>
          <button disabled={progress.coins < item.price} onClick={() => buy(item.key, item.price)}>
            Buy
          </button>
        </div>
      ))}
    </main>
  );
}
