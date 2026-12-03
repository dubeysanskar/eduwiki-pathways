import Link from 'next/link';
import Guide from '@/components/guide';
import { GAMES } from '@/lib/game';
import { statsOf } from '@/lib/data';
import { currentUser } from '@/lib/session';
export const metadata = { title: 'Games' };
export default async function Page() {
  const u = await currentUser(), plays = u ? (await statsOf(u.id)).plays : [];
  return <div className="wrap page"><h1>Play and practise</h1><p>Type real commands in a pretend terminal. Nothing can break.</p><div className="grid">{Object.entries(GAMES).map(([id, g]) => { const s = plays.find((p) => p.game === id)?.stars || 0; return <Link key={id} className="card g-card" href={`/play/${id}`}><span className="pic"><Guide who={g.guide} mood="talk" /></span><span className="body"><h3>{g.name}</h3><p>{g.text}</p><span className="stars">{s ? '★'.repeat(s) : 'Not played yet'}</span></span></Link>; })}</div></div>;
}
