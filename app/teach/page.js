import Link from 'next/link';
import { Alert } from '@/components/ui';
import { CourseFields } from '@/components/teach';
import { createCourse } from '@/lib/actions';
import { canTeach, isAdmin } from '@/lib/config';
import { coursesBy } from '@/lib/data';
import { requireUser } from '@/lib/session';
export const metadata = { title: 'Teach' };
export default async function Page({ searchParams }) {
  const u = await requireUser('/teach'), q = await searchParams;
  if (!canTeach(u) && !isAdmin(u)) return <div className="wrap page narrow"><h1>Teach</h1><p>Your profile is set to Mentee. Change it to Mentor or Teacher to create courses.</p><Link className="btn" href="/onboarding">Edit profile</Link></div>;
  const list = await coursesBy(u.id);
  return <div className="wrap page"><h1>Teach</h1><Alert error={q.error} />{list.length ? <div className="panel" style={{ overflowX: 'auto' }}><table><thead><tr><th>Course</th><th>Status</th><th>Learners</th><th>Rating</th></tr></thead><tbody>{list.map((c) => <tr key={c.id}><td><Link href={`/teach/${c.id}`}>{c.title}</Link></td><td>{c.status}</td><td>{c.learners}</td><td>{c.rating_count ? `★ ${c.stars.toFixed(1)} (${c.rating_count})` : 'None'}</td></tr>)}</tbody></table></div> : null}
    <form action={createCourse} className="panel narrow"><h2>New course</h2><CourseFields /><button className="btn">Create draft</button></form></div>;
}
