import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Alert, Cover, Route, Stars } from '@/components/ui';
import { enroll, rateCourse, removeRating } from '@/lib/actions';
import { isAdmin, PASS_MARK } from '@/lib/config';
import { certFor, courseBySlug, isEnrolled, lessonsOf, modulesOf, progressOf, ratingsOf } from '@/lib/data';
import { duration } from '@/lib/learning';
import { currentUser } from '@/lib/session';
import { GUIDES, LEVELS, TOPICS } from '@/lib/topics';

async function load(slug) {
  const [c, u] = await Promise.all([courseBySlug(slug), currentUser()]);
  return c && (c.status === 'published' || (u && c.mentor_id === u.id) || isAdmin(u)) ? { c, u } : null;
}
export async function generateMetadata({ params }) { const d = await load((await params).slug); return d ? { title: d.c.title, description: d.c.summary } : {}; }

export default async function Page({ params, searchParams }) {
  const d = await load((await params).slug), q = await searchParams;
  if (!d) notFound();
  const { c, u } = d;
  const [modules, lessons, ratings, enrolled] = await Promise.all([modulesOf(c.id), lessonsOf(c.id), ratingsOf(c.id), isEnrolled(u, c.id)]);
  const p = enrolled ? await progressOf(u.id, c.id) : null, cert = u ? await certFor(u.id, c.id) : null;
  const next = p && (lessons.find((l) => !p.byLesson[l.id]?.done) || null);
  const mine = u && ratings.find((r) => r.user_id === u.id);
  const credits = [...new Set(lessons.filter((l) => !l.file).map((l) => l.credit_name))];
  return <div className="wrap page"><Alert error={q.error} notice={c.status !== 'published' ? 'Preview. This course is not public.' : null} />
    <div className="split"><div>
      <p><Link href={`/courses?topic=${c.topic}`}>{TOPICS[c.topic]?.name}</Link></p><h1>{c.title}</h1><p style={{ fontSize: '1.2rem' }}>{c.summary}</p>
      <p className="meta"><Stars value={c.stars} count={c.rating_count} /><span>{c.learners} {c.learners === 1 ? 'learner' : 'learners'}</span><span>{c.mentor_username ? <>By <Link href={`/u/${encodeURIComponent(c.mentor_username)}`}>{c.mentor_name}</Link></> : 'Public library'}</span></p>
      {lessons[0]?.file ? <div className="player" style={{ marginTop: 24 }}><video controls preload="none" playsInline poster={`/videos/${lessons[0].file}.jpg`} src={`/videos/${lessons[0].file}.mp4`} aria-label="Course preview"><track kind="captions" srcLang="en" label="English" src={`/videos/${lessons[0].file}.vtt`} default /></video></div> : null}
      <h2 style={{ marginTop: 40 }}>Route</h2><Route course={c} lessons={lessons} modules={modules} progress={p} link={c.status === 'published'} />
      <h2 style={{ marginTop: 40 }}>Video credits</h2><p>{credits.length ? `Thanks to ${credits.join(', ')}. Each of their lessons links to the original video on YouTube.` : ''}{lessons.some((l) => l.file) ? ' The original lesson was made by EduWiki Pathways with a computer voice.' : ''}</p>
      <h2 id="ratings" style={{ marginTop: 40 }}>Ratings</h2>
      {p?.done && c.mentor_id !== u.id ? <form action={rateCourse} className="panel"><input type="hidden" name="course" value={c.id} /><div className="field"><label htmlFor="s">Your rating</label><select id="s" name="stars" defaultValue={mine?.stars || 5}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'star' : 'stars'}</option>)}</select></div><div className="field"><label htmlFor="m">Comment <span className="hint">Optional and public</span></label><textarea id="m" name="comment" maxLength={500} defaultValue={mine?.comment} /></div><button className="btn">{mine ? 'Update rating' : 'Send rating'}</button></form> : null}
      {ratings.length ? <ul className="list">{ratings.map((r) => <li key={r.user_id}><strong>{r.is_public ? r.display_name : 'A learner'}</strong> <span className="stars">{'★'.repeat(r.stars)}<span className="small"> {r.stars}/5</span></span>{r.comment ? <p style={{ margin: 0 }}>{r.comment}</p> : null}{isAdmin(u) ? <form action={removeRating}><input type="hidden" name="course" value={c.id} /><input type="hidden" name="user" value={r.user_id} /><button className="btn danger small">Remove rating</button></form> : null}</li>)}</ul> : <p className="muted">No ratings yet. Learners can rate after one lesson.</p>}
    </div>
    <aside><div className="card"><Cover course={c} /><div className="body">
      <ul style={{ paddingLeft: 20, marginTop: 0 }}><li>{c.lesson_count} lessons, {duration(c.seconds)}</li><li>{LEVELS[c.level]} level</li><li>Quiz pass mark: {PASS_MARK}%</li><li>Certificate at the end</li></ul>
      {p ? <><strong>{p.done} of {p.total} lessons done</strong><div className="bar"><i style={{ width: `${p.percent}%` }} /></div></> : null}
      {cert ? <Link className="btn" href={`/certificates/${cert.code}`}>View certificate</Link> : c.status !== 'published' ? null : p ? <Link className="btn" href={next ? `/learn/${c.slug}/${next.id}` : p.complete ? `/learn/${c.slug}/quiz` : `/learn/${c.slug}/quiz?m=${modules.find((m) => p.byModule[m.id] && !p.byModule[m.id].passed)?.id}`}>{next ? (p.done ? 'Continue' : 'Start') : 'Take the quiz'}</Link> : <form action={enroll}><input type="hidden" name="course" value={c.id} /><button className="btn" style={{ width: '100%' }}>Join this course</button></form>}
      {!p && c.status === 'published' && lessons[0] ? <Link className="btn ghost" style={{ marginTop: 10, textAlign: 'center' }} href={`/learn/${c.slug}/${lessons[0].id}`}>Watch without joining</Link> : null}
      {isAdmin(u) ? <Link style={{ marginTop: 12 }} href={`/teach/${c.id}`}>Edit this course</Link> : null}
    </div></div>
    <h3 style={{ marginTop: 28 }}>Related guides</h3><ul style={{ paddingLeft: 20 }}>{GUIDES.filter((g) => g.topic === c.topic).map((g) => <li key={g.url}><a href={g.url} rel="noopener">{g.title}</a></li>)}</ul><p className="small"><Link href={`/report?kind=course&target=${encodeURIComponent(`/courses/${c.slug}`)}`}>Report a problem</Link></p></aside></div>
  </div>;
}
