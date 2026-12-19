import Rocket from './Rocket.jsx';

export default function Badge({ badge, earned }) {
  return (
    <div className={earned ? 'badge' : 'badge locked'}>
      <div className="badge-icon" style={{ background: badge.color }}>
        {badge.icon === 'rocket' && <Rocket />}
        {badge.icon === 'star' && <span className="star">★</span>}
        {badge.icon === 'meteor' && <span className="rock" />}
      </div>
      <strong>{badge.name}</strong>
      <span className="muted">{badge.desc}</span>
    </div>
  );
}
