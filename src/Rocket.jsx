export default function Rocket() {
  return (
    <svg width="50" height="50" viewBox="0 0 64 64">
      <g transform="rotate(20 32 32)">
        <path className="flame" d="M25 49 Q32 68 39 49 Z" fill="#ffb020" />
        <path d="M32 4c9 7 13 17 13 28v15H19V32c0-11 4-21 13-28z" fill="#f2f4ff" />
        <path d="M19 33l-8 11v8l8-5zM45 33l8 11v8l-8-5z" fill="#ff4f6d" />
        <circle cx="32" cy="25" r="6.5" fill="#4cc9f0" stroke="#1b1f3b" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
