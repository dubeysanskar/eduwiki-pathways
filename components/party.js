export default function Party() {
  return <div className="party" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, background: ['#3366cc', '#14866d', '#b32424', '#ffcc33'][i % 4], animationDelay: `${(i % 9) * 0.09}s`, animationDuration: `${1.8 + (i % 5) * 0.3}s` }} />)}</div>;
}
