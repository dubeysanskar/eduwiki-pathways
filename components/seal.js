export default function Seal({ size = 104 }) {
  const pts = Array.from({ length: 48 }, (_, i) => { const r = i % 2 ? 46 : 50, a = (i * Math.PI) / 24; return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`; }).join(' ');
  return <svg className="seal" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true"><polygon points={pts} fill="var(--c)" /><circle cx="50" cy="50" r="38" fill="none" stroke="#fff" strokeWidth="2" /><path d="M24 64h17l18-28h17" fill="none" stroke="#fff" strokeWidth="6" /><circle cx="41" cy="64" r="6.5" fill="#ffcc33" /><circle cx="59" cy="36" r="6.5" fill="#ffcc33" /></svg>;
}
