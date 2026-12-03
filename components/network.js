import Link from 'next/link';
import { LINES, TOPICS } from '@/lib/topics';

const BRIGHT = { content: '#6f9bff', teaching: '#38c9a6', tech: '#ff7b7b' };
const PATHS = { content: 'M30 120H330L440 230H800L910 120H1170', teaching: 'M30 330H1170', tech: 'M30 540H330L440 430H800L910 540H1170' };
const AT = {
  wikipedia: [110, 120, -1], commons: [290, 120, -1], wikidata: [560, 230, -1], wikisource: [1010, 120, -1],
  eduwiki: [180, 330, 1], community: [620, 330, 1], programs: [1010, 330, 1],
  phabricator: [110, 540, 1], gerrit: [290, 540, 1], mediawiki: [560, 430, 1], tools: [1010, 540, 1],
};
export default function Network({ courses }) {
  const n = (k) => courses.filter((c) => c.topic === k).length;
  const label = (k) => `${n(k)} ${n(k) === 1 ? 'course' : 'courses'}`;
  return (
    <>
      <svg className="net" viewBox="0 20 1200 620" role="group" aria-label="Map of learning topics">
        {Object.entries(PATHS).map(([k, d], i) => <g key={k}><path className="ln" d={d} stroke={BRIGHT[k]} /><circle className="train" r="7" opacity="0"><set attributeName="opacity" to="1" begin={`${i * 2}s`} /><animateMotion dur={`${14 + i * 3}s`} begin={`${i * 2}s`} repeatCount="indefinite" path={d} /></circle></g>)}
        {Object.entries(AT).map(([k, [x, y, s]]) => <a key={k} href={`/courses?topic=${k}`}><circle cx={x} cy={y} r="15" fill="#10243e" stroke="#fff" strokeWidth="6" /><text x={x} y={s < 0 ? y - 52 : y + 46} textAnchor="middle">{TOPICS[k].name}</text><text className="n" x={x} y={s < 0 ? y - 31 : y + 67} textAnchor="middle">{label(k)}</text></a>)}
      </svg>
      <div className="h-lines">{Object.entries(LINES).map(([lk, l]) => <section key={lk} style={{ '--c': BRIGHT[lk] }}><h3>{l.name}</h3><div className="filters">{Object.entries(TOPICS).filter(([, t]) => t.line === lk).map(([k, t]) => <Link key={k} className="chip" href={`/courses?topic=${k}`}>{t.name}</Link>)}</div></section>)}</div>
    </>
  );
}
