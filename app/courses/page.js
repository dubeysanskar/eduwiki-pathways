import Link from 'next/link';
import { Resume } from '@/components/resume';
import { CourseCard } from '@/components/ui';
import { publishedCourses } from '@/lib/data';
import { currentUser } from '@/lib/session';
import { LEVELS, TOPICS } from '@/lib/topics';

export const metadata = { title: 'Courses' };
export default async function Page({ searchParams }) {
  const q = await searchParams, u = await currentUser();
  const topic = TOPICS[q.topic] ? q.topic : '', level = LEVELS[q.level] ? q.level : '', s = typeof q.q === 'string' ? q.q.trim().slice(0, 80) : '';
  let list = (await publishedCourses()).filter((c) => (!topic || c.topic === topic) && (!level || c.level === level) && (!s || `${c.title} ${c.summary} ${TOPICS[c.topic]?.name} ${c.mentor_name || ''}`.toLowerCase().includes(s.toLowerCase())));
  if (u && !topic) list = [...list.filter((c) => u.interests.includes(c.topic)), ...list.filter((c) => !u.interests.includes(c.topic))];
  const href = (t) => `/courses?${new URLSearchParams({ ...(t && { topic: t }), ...(level && { level }), ...(s && { q: s }) })}`;
  return <div className="wrap page"><h1>Courses</h1><Resume />
    <form className="row" role="search"><input type="search" name="q" aria-label="Search courses" placeholder="Search courses" defaultValue={s} style={{ maxWidth: 360 }} /><select name="level" aria-label="Level" defaultValue={level} style={{ width: 'auto' }}><option value="">All levels</option>{Object.entries(LEVELS).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>{topic ? <input type="hidden" name="topic" value={topic} /> : null}<button className="btn">Search</button></form>
    <nav className="filters" aria-label="Topics"><Link className="chip" href={href('')} aria-current={!topic ? 'true' : undefined}>All topics</Link>{Object.entries(TOPICS).map(([k, t]) => <Link key={k} className="chip" href={href(k)} aria-current={topic === k ? 'true' : undefined}>{t.name}</Link>)}</nav>
    {list.length ? <div className="grid">{list.map((c) => <CourseCard key={c.id} course={c} />)}</div> : <p>No courses match. <Link href="/courses">Show all courses</Link></p>}
  </div>;
}
