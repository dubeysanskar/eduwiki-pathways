import Link from 'next/link';
import { Alert, CourseCard } from '@/components/ui';
import { answerMentorship, toggleCertificate } from '@/lib/actions';
import { all } from '@/lib/db';
import Guide from '@/components/guide';
import { badgesOf, levelOf, streakOf, xpOf } from '@/lib/game';
import { progressOf, publishedCourses, statsOf } from '@/lib/data';
import { requireUser } from '@/lib/session';
import { GUIDES, ROLES } from '@/lib/topics';

export const metadata = { title: 'My learning' };
const NOTE = { 'check-email': 'Profile saved. Open the link we emailed you to confirm your address.', 'mail-failed': 'Profile saved, but we could not send the confirmation email.', 'email-ok': 'Your email is confirmed.', asked: 'Your request was sent.' };
export default async function Page({ searchParams }) {
  const u = await requireUser(), q = await searchParams;
  const [courses, mine, certs, asks, sent] = await Promise.all([
    publishedCourses(), all('SELECT course_id FROM enrollments WHERE user_id = ? ORDER BY created DESC', u.id), all('SELECT * FROM certificates WHERE user_id = ? ORDER BY issued DESC', u.id),
    all('SELECT m.*, x.username, x.display_name FROM mentorships m JOIN users x ON x.id = m.mentee_id WHERE m.mentor_id = ? ORDER BY m.created DESC', u.id),
    all('SELECT m.*, x.username, x.display_name FROM mentorships m JOIN users x ON x.id = m.mentor_id WHERE m.mentee_id = ? ORDER BY m.created DESC', u.id)]);
  const stats = await statsOf(u.id), xp = xpOf(stats), lv = levelOf(xp), streak = streakOf(stats.days);
  const joined = new Set(mine.map((m) => m.course_id)), certified = new Set(certs.map((c) => c.course_id));
  const active = await Promise.all(mine.map((m) => courses.find((c) => c.id === m.course_id)).filter((c) => c && !certified.has(c.id)).map(async (c) => ({ c, p: await progressOf(u.id, c.id) })));
  const rec = courses.filter((c) => !joined.has(c.id) && u.interests.includes(c.topic) && c.mentor_id !== u.id);
  const guides = GUIDES.filter((g) => u.interests.includes(g.topic)).slice(0, 6);
  const talk = (n) => `https://meta.wikimedia.org/wiki/User_talk:${encodeURIComponent(n.replace(/ /g, '_'))}`;
  return <div className="wrap page"><Alert notice={NOTE[q.notice]} /><h1>Hello, {u.display_name}</h1>
    <div className="row"><span className="muted">{ROLES[u.role].name}</span><Link href="/onboarding">Edit profile</Link><Link href={`/u/${encodeURIComponent(u.username)}`}>View profile</Link></div>
    <section className="level"><Guide who="kavi" mood="talk" /><div><strong className="lvn">Level {lv.number}: {lv.name}</strong><div className="bar" role="progressbar" aria-label="Level progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={lv.percent}><i style={{ width: `${lv.percent}%` }} /></div><p>{xp} points.{lv.next ? ` ${lv.left} more to become ${lv.next}.` : ' You reached the top!'} {streak ? `${streak}-day streak.` : 'Learn today to start a streak.'}</p><Link className="btn small" href="/play">Play a game</Link></div></section>
    <section style={{ marginTop: 40 }}><h2>Badges</h2><ul className="badges">{badgesOf(stats).map((b) => <li key={b.name} className={b.got ? 'got' : ''}><span aria-hidden="true">★</span><strong>{b.name}</strong><small>{b.got ? 'Earned' : b.how}</small></li>)}</ul></section>
    {active.length ? <section style={{ marginTop: 40 }}><h2>Continue</h2>{active.map(({ c, p }) => <div key={c.id} className="panel"><h3><Link href={`/courses/${c.slug}`}>{c.title}</Link></h3><div className="bar"><i style={{ width: `${p.percent}%` }} /></div><span className="small muted">{p.done} of {p.total} lessons{p.complete ? '. Quiz is ready.' : ''}</span></div>)}</section> : null}
    <section style={{ marginTop: 40 }}><h2>Certificates</h2>{certs.length ? <ul className="list">{certs.map((c) => <li key={c.code} className="row"><Link href={`/certificates/${c.code}`} style={{ flex: 1 }}>{c.course_title}</Link><span className="small muted">{c.hidden ? 'Hidden from profile' : 'On your profile'}</span><form action={toggleCertificate}><input type="hidden" name="code" value={c.code} /><button className="btn ghost small">{c.hidden ? 'Show' : 'Hide'}</button></form></li>)}</ul> : <p>Finish a course and pass its quiz to earn your first one.</p>}</section>
    {asks.length ? <section style={{ marginTop: 40 }}><h2>Mentees</h2><ul className="list">{asks.map((m) => <li key={m.id}><strong>{m.display_name}</strong> <a href={talk(m.username)}>talk page</a> <span className="muted">{m.status}</span><p>{m.message}</p>{m.status === 'pending' ? <form action={answerMentorship} className="row"><input type="hidden" name="id" value={m.id} /><button className="btn small" name="status" value="accepted">Accept</button><button className="btn ghost small" name="status" value="declined">Decline</button></form> : null}</li>)}</ul></section> : null}
    {sent.length ? <section style={{ marginTop: 40 }}><h2>Mentors you asked</h2><ul className="list">{sent.map((m) => <li key={m.id}><strong>{m.display_name}</strong> <span className="muted">{m.status}</span>{m.status === 'accepted' ? <> <a href={talk(m.username)}>Write on their talk page</a></> : null}</li>)}</ul></section> : null}
    <section style={{ marginTop: 40 }}><h2>For your topics</h2>{rec.length ? <div className="grid">{rec.map((c) => <CourseCard key={c.id} course={c} />)}</div> : <p>You have joined every course in your topics.</p>}<p style={{ marginTop: 20 }}><Link href="/courses">See all courses</Link></p></section>
    {guides.length ? <section style={{ marginTop: 40 }}><h2>Guides to read</h2><ul>{guides.map((g) => <li key={g.url}><a href={g.url}>{g.title}</a>: {g.text}</li>)}</ul></section> : null}
  </div>;
}
