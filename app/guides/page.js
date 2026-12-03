import Link from 'next/link';
import { GUIDES, LINES, TOPICS } from '@/lib/topics';
export const metadata = { title: 'Guides' };
export default function Page() {
  return <div className="wrap page"><h1>Guides and help pages</h1><p>Official and community pages to read next to your courses.</p>{Object.entries(LINES).map(([k, l]) => <section key={k} style={{ marginTop: 36, borderTop: `8px solid ${l.color}`, paddingTop: 18 }}><h2>{l.name}</h2><p>{l.blurb}</p><ul className="list">{GUIDES.filter((g) => TOPICS[g.topic].line === k).map((g) => <li key={g.url}><a href={g.url}><strong>{g.title}</strong></a><br />{g.text}. <Link className="small" href={`/courses?topic=${g.topic}`}>{TOPICS[g.topic].name} courses</Link></li>)}</ul></section>)}</div>;
}
