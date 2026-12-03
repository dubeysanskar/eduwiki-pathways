import Link from 'next/link';
import { notFound } from 'next/navigation';
import { closeReport, reviewCourse, unpublish } from '@/lib/actions';
import { Alert } from '@/components/ui';
import { all } from '@/lib/db';
import { isAdmin } from '@/lib/config';
import { lessonsOf, pendingCourses, publishedCourses, questionsOf } from '@/lib/data';
import { requireUser } from '@/lib/session';
export const metadata = { title: 'Review courses' };
export default async function Page({ searchParams }) {
  const u = await requireUser('/admin');
  if (!isAdmin(u)) notFound();
  const reports = await all('SELECT r.*, u.username FROM reports r JOIN users u ON u.id = r.user_id ORDER BY r.status DESC, r.id DESC LIMIT 60');
  const list = await Promise.all((await pendingCourses()).map(async (c) => ({ c, l: await lessonsOf(c.id), q: await questionsOf(c.id) })));
  return <div className="wrap page narrow"><h1>Review courses</h1><Alert error={(await searchParams).error} />{list.length ? list.map(({ c, l, q }) => <section className="panel" key={c.id}><h2>{c.title}</h2><p>By {c.mentor_name}. {c.summary}</p><h3>Lessons</h3><ul>{l.map((x) => <li key={x.id}><a href={x.credit_url} target="_blank" rel="noopener noreferrer">{x.title}</a></li>)}</ul><h3>Quiz</h3><ul>{q.map((x) => <li key={x.id}>{x.prompt} Answer: {x.options[x.answer]}</li>)}</ul><form action={reviewCourse}><input type="hidden" name="course" value={c.id} /><div className="field"><label htmlFor={`n${c.id}`}>Note to the mentor</label><textarea id={`n${c.id}`} name="note" maxLength={500} /></div><div className="row"><button className="btn" name="status" value="published">Publish</button><button className="btn ghost" name="status" value="rejected">Ask for changes</button></div></form></section>) : <p>Nothing is waiting.</p>}
    <section id="reports" className="panel"><h2>Problem reports</h2>{reports.length ? <ul className="list">{reports.map((r) => <li key={r.id}><strong>{r.kind}</strong> <span className="muted small">{r.status}, from {r.username}{r.target ? `, ${r.target}` : ''}</span><p style={{ whiteSpace: 'pre-line' }}>{r.message}</p><form action={closeReport} className="row"><input type="hidden" name="id" value={r.id} /><input type="text" name="note" aria-label="Team note" placeholder="Team note" maxLength={500} defaultValue={r.note} style={{ maxWidth: 300 }} /><button className="btn small" name="status" value={r.status === 'open' ? 'closed' : 'open'}>{r.status === 'open' ? 'Close' : 'Open again'}</button></form></li>)}</ul> : <p>No reports.</p>}</section>
    <details><summary>Live courses</summary><ul className="list">{(await publishedCourses()).map((c) => <li key={c.id} className="row"><Link href={`/courses/${c.slug}`} style={{ flex: 1 }}>{c.title}</Link><form action={unpublish}><input type="hidden" name="course" value={c.id} /><button className="btn danger small">Take down</button></form></li>)}</ul></details></div>;
}
