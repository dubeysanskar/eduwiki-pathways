import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Alert, CourseCard } from '@/components/ui';
import { askMentor } from '@/lib/actions';
import { canTeach } from '@/lib/config';
import { all, one } from '@/lib/db';
import { coursesBy } from '@/lib/data';
import { currentUser } from '@/lib/session';
import { ROLES, TOPICS } from '@/lib/topics';

export default async function Page({ params, searchParams }) {
  const name = decodeURIComponent((await params).username), q = await searchParams;
  const p = await one('SELECT * FROM users WHERE username = ? AND onboarded = 1 AND suspended = 0', name), u = await currentUser();
  if (!p || (!p.is_public && u?.id !== p.id)) notFound();
  const certs = await all('SELECT * FROM certificates WHERE user_id = ? AND hidden = 0 AND revoked = 0 ORDER BY issued DESC', p.id);
  const courses = canTeach(p) ? (await coursesBy(p.id)).filter((c) => c.status === 'published') : [];
  const asked = u && (await one('SELECT status FROM mentorships WHERE mentor_id = ? AND mentee_id = ?', p.id, u.id));
  return <div className="wrap page"><Alert error={q.error} notice={!p.is_public ? 'Only you can see this profile.' : null} /><h1>{p.display_name}</h1><p className="meta"><span>{ROLES[p.role].name}</span><a href={`https://meta.wikimedia.org/wiki/User:${encodeURIComponent(p.username.replace(/ /g, '_'))}`}>User:{p.username}</a><span>{JSON.parse(p.interests).map((t) => TOPICS[t]?.name).filter(Boolean).join(', ')}</span></p>{p.bio ? <p className="narrow" style={{ whiteSpace: 'pre-line' }}>{p.bio}</p> : null}
    {courses.length ? <section><h2>Courses</h2><div className="grid">{courses.map((c) => <CourseCard key={c.id} course={c} />)}</div></section> : null}
    <section style={{ marginTop: 40 }}><h2>Certificates</h2>{certs.length ? <ul className="list">{certs.map((c) => <li key={c.code}><Link href={`/certificates/${c.code}`}>{c.course_title}</Link> <span className="muted small">{new Date(c.issued).toISOString().slice(0, 10)}</span></li>)}</ul> : <p className="muted">None shown yet.</p>}</section>
    {canTeach(p) && u?.id !== p.id ? <section className="narrow" style={{ marginTop: 40 }}><h2>Ask for mentorship</h2>{!u ? <Link className="btn" href={`/signin?next=/u/${encodeURIComponent(p.username)}`}>Sign in to ask</Link> : asked ? <p>Your request is {asked.status}.</p> : <form action={askMentor}><input type="hidden" name="mentor" value={p.id} /><div className="field"><label htmlFor="m">What do you want help with?</label><textarea id="m" name="message" required minLength={10} maxLength={600} /></div><button className="btn">Send request</button></form>}</section> : null}
  </div>;
}
