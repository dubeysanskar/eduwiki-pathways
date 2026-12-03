import Link from 'next/link';
import { Stars } from '@/components/ui';
import { mentors } from '@/lib/data';
import { ROLES, TOPICS } from '@/lib/topics';
export const metadata = { title: 'Mentors' };
export default async function Page() {
  const list = await mentors();
  return <div className="wrap page"><h1>Mentors and teachers</h1><p>Open a profile to see their courses and ask for guidance.</p>{list.length ? <div className="grid">{list.map((m) => <Link key={m.id} className="card" href={`/u/${encodeURIComponent(m.username)}`}><div className="body"><h3>{m.display_name}</h3><span className="small muted">{ROLES[m.role].name}</span><p>{m.bio}</p><div className="meta"><Stars value={m.stars} count={m.rating_count} /><span>{m.courses} courses</span><span>{JSON.parse(m.interests).map((t) => TOPICS[t]?.name).filter(Boolean).join(', ')}</span></div></div></Link>)}</div> : <p>No mentors have joined yet. <Link href="/signin?next=/onboarding">Be the first</Link>.</p>}</div>;
}
