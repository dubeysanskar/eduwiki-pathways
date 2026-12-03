import Link from 'next/link';
import { notFound } from 'next/navigation';
import Player from '@/components/player';
import { Remember } from '@/components/resume';
import { Route } from '@/components/ui';
import { enroll } from '@/lib/actions';
import { courseBySlug, isEnrolled, lessonsOf, modulesOf, progressOf } from '@/lib/data';
import { GAMES } from '@/lib/game';
import { currentUser } from '@/lib/session';

export const metadata = { title: 'Lesson' };
export default async function Page({ params }) {
  const { slug, lesson } = await params, c = await courseBySlug(slug);
  if (!c || c.status !== 'published') notFound();
  const u = await currentUser(), joined = await isEnrolled(u, c.id), [lessons, modules] = await Promise.all([lessonsOf(c.id), modulesOf(c.id)]);
  const i = lessons.findIndex((l) => String(l.id) === lesson), l = lessons[i], next = lessons[i + 1];
  if (!l) notFound();
  const p = joined ? await progressOf(u.id, c.id) : null, mine = p?.byLesson[l.id], here = `/learn/${slug}/${l.id}`;
  const mod = modules.find((m) => m.id === l.module_id), lastOfModule = mod && (!next || next.module_id !== l.module_id) && l.module_id;
  const after = lastOfModule && (!p || p.byModule[mod.id]) ? { href: `/learn/${slug}/quiz?m=${mod.id}`, title: `Quiz: ${mod.title}` } : next ? { href: `/learn/${slug}/${next.id}`, title: next.title } : { href: `/learn/${slug}/quiz`, title: 'Final quiz' };
  const game = Object.entries(GAMES).find(([, g]) => g.course === slug);
  return <div className="wrap page lesson"><Remember href={here} title={l.title} /><p><Link href={`/courses/${slug}`}>← {c.title}</Link>{mod ? <span className="muted"> / {mod.title}</span> : null}</p>
    {!joined ? <div className="guestbar"><span>You are watching as a guest. Nothing is saved to an account.</span>{u ? <form action={enroll}><input type="hidden" name="course" value={c.id} /><button className="btn small">Join to save progress</button></form> : <Link className="btn small" href={`/signin?next=${encodeURIComponent(`/courses/${slug}`)}`}>Sign in to save</Link>}</div> : null}
    <div className="split"><div>
      <Player key={`${l.id}${joined}`} lesson={l.id} youtubeId={l.youtube_id} file={l.file} title={l.title} seconds={l.seconds} startWatched={mine?.watched || 0} startDone={Boolean(mine?.done)} guest={!joined} next={after} />
      <h1 style={{ fontSize: '1.9rem', marginTop: 20 }}>{l.title}</h1>{l.file ? <p>Original lesson by {l.credit_name}</p> : <p>Video by <a href={l.credit_url} rel="noopener">{l.credit_name} on YouTube</a></p>}{l.description ? <p style={{ whiteSpace: 'pre-line' }}>{l.description.split(/(https:\/\/\S+)/).map((x, k) => (k % 2 ? <a key={k} href={x} rel="noopener">{x}</a> : x))}</p> : null}
      <div className="row">{lessons[i - 1] ? <Link className="btn ghost" href={`/learn/${slug}/${lessons[i - 1].id}`}>Previous</Link> : null}<Link className="btn" href={after.href}>Next: {after.title}</Link>{game ? <Link className="btn ghost" href={`/play/${game[0]}`}>Play: {game[1].name}</Link> : null}</div>
      <p className="small" style={{ marginTop: 28 }}><Link href={`/report?kind=lesson&target=${encodeURIComponent(here)}`}>Report a problem with this lesson</Link></p>
    </div><aside><h2>Route</h2>{p ? <p>{p.done} of {p.total} done</p> : null}<Route course={c} lessons={lessons} modules={modules} progress={p} now={l.id} link /><p><Link href={`/learn/${slug}/quiz`}>Final quiz</Link></p></aside></div></div>;
}
