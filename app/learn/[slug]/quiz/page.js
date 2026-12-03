import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import Guide from '@/components/guide';
import Party from '@/components/party';
import { Alert } from '@/components/ui';
import { submitQuiz } from '@/lib/actions';
import { DAILY_ATTEMPTS, PASS_MARK } from '@/lib/config';
import { certFor, courseBySlug, isEnrolled, lessonsOf, modulesOf, progressOf, questionsOf } from '@/lib/data';
import { currentUser } from '@/lib/session';

export const metadata = { title: 'Quiz' };
export default async function Page({ params, searchParams }) {
  const { slug } = await params, q = await searchParams, c = await courseBySlug(slug);
  if (!c || c.status !== 'published') notFound();
  const modules = await modulesOf(c.id), m = modules.find((x) => String(x.id) === q.m);
  if (q.m && !m) notFound();
  const u = await currentUser(), joined = await isEnrolled(u, c.id), [lessons, questions] = await Promise.all([lessonsOf(c.id), questionsOf(c.id, m?.id || 0)]);
  const cert = u && !m ? await certFor(u.id, c.id) : null;
  if (cert) redirect(`/certificates/${cert.code}`);
  const p = joined ? await progressOf(u.id, c.id) : null;
  const open = p && (m ? lessons.filter((l) => l.module_id === m.id).every((l) => p.byLesson[l.id]?.done) : p.complete);
  const score = q.score !== undefined && /^\d{1,3}$/.test(q.score) ? Number(q.score) : null, passed = m && p?.byModule[m.id]?.passed;
  const at = m ? lessons.findLastIndex((l) => l.module_id === m.id) : -1, next = m && lessons[at + 1];
  return <div className="wrap page narrow"><p><Link href={`/courses/${slug}`}>← {c.title}</Link></p><h1>{m ? `Quiz: ${m.title}` : 'Final quiz'}</h1>
    <Alert error={q.error || (score !== null && score < PASS_MARK && !passed ? `You scored ${score}%. You need ${PASS_MARK}%. Go over the lessons and try again.` : null)} />
    {passed ? <div className="donecard"><Party /><Guide who="kavi" mood="cheer" /><div><h2>You passed!</h2><p>Best score: {p.byModule[m.id].best}%. You earned 20 points.</p><Link className="btn" href={next ? `/learn/${slug}/${next.id}` : `/learn/${slug}/quiz`}>{next ? `Next: ${next.title}` : 'Go to the final quiz'}</Link></div></div>
      : !questions.length ? <p>There is no quiz here yet.</p>
      : open ? <><p>You need {PASS_MARK}% to pass. You can try {DAILY_ATTEMPTS} times a day.</p><form action={submitQuiz}><input type="hidden" name="course" value={c.id} /><input type="hidden" name="module" value={m?.id || 0} />{questions.map((x, i) => <fieldset key={x.id} className="panel qbox"><legend>{i + 1}. {x.prompt}</legend>{x.options.map((o, k) => <label key={k}><input type="radio" name={`q${x.id}`} value={k} required /><span>{o}</span></label>)}</fieldset>)}<button className="btn big">Submit answers</button></form></>
      : <><p className="note">{!joined ? <>You can read the questions as a guest. <Link href={u ? `/courses/${slug}` : `/signin?next=${encodeURIComponent(`/courses/${slug}`)}`}>{u ? 'Join the course' : 'Sign in and join'}</Link> to answer and earn your certificate.</> : m ? 'Finish the lessons of this module first.' : `Finish all lessons and module quizzes first. You have done ${p.done} of ${p.total} lessons${p.quizzesLeft ? ` and have ${p.quizzesLeft} module ${p.quizzesLeft === 1 ? 'quiz' : 'quizzes'} left` : ''}.`}</p>{!joined ? <ol>{questions.map((x) => <li key={x.id} style={{ marginBottom: 14 }}><strong>{x.prompt}</strong><ul>{x.options.map((o) => <li key={o}>{o}</li>)}</ul></li>)}</ol> : <Link className="btn" href={`/courses/${slug}`}>Back to the route</Link>}</>}
  </div>;
}
