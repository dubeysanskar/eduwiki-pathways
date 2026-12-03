import Art from './art';
import Link from 'next/link';
import { colorOf, LEVELS, TOPICS } from '@/lib/topics';
import { duration } from '@/lib/learning';

export const Stars = ({ value, count }) => count ? <span className="stars">★ {Number(value).toFixed(1)} ({count})</span> : <span>No ratings yet</span>;
export const Alert = ({ error, notice }) => error ? <p className="note err" role="alert">{String(error).slice(0, 200)}</p> : notice ? <p className="note" role="status">{notice}</p> : null;

export const Cover = ({ course }) => (course.film ? <img className="cover" src={`/videos/${course.film}.jpg`} alt="" loading="lazy" /> : <Art topic={course.topic} />);
export function CourseCard({ course: c }) {
  return (
    <Link className="card" href={`/courses/${c.slug}`}>
      <Cover course={c} />
      <div className="body">
        <span className="small" style={{ color: colorOf(c.topic), fontWeight: 700 }}>{TOPICS[c.topic]?.name}</span>
        <h3>{c.title}</h3>
        <p>{c.summary}</p>
        <div className="meta"><Stars value={c.stars} count={c.rating_count} /><span>{LEVELS[c.level]}</span><span>{c.lesson_count} {c.lesson_count === 1 ? 'lesson' : 'lessons'}</span><span>{duration(c.seconds)}</span></div>
      </div>
    </Link>
  );
}
export function Route({ course, lessons, modules = [], progress, now, link }) {
  const groups = modules.length ? [...modules, { id: 0, title: 'More lessons' }].map((m) => ({ ...m, list: lessons.filter((l) => l.module_id === m.id) })).filter((m) => m.list.length) : [{ id: 0, list: lessons }];
  return groups.map((m) => (
    <div key={m.id}>
      {modules.length ? <h3 className="mod">{m.title}</h3> : null}
      <ol className="route" style={{ '--c': colorOf(course.topic) }}>
        {m.list.map((l) => (
          <li key={l.id} className={`${progress?.byLesson[l.id]?.done ? 'done' : ''} ${now === l.id ? 'now' : ''}`}>
            {link ? <Link href={`/learn/${course.slug}/${l.id}`} aria-current={now === l.id ? 'page' : undefined}>{l.title}</Link> : <span>{l.title}</span>}
            {progress?.byLesson[l.id]?.done ? <span className="small muted"> (done)</span> : null}
            <div className="small muted">{duration(l.seconds)}, {l.file ? 'original lesson' : `video by ${l.credit_name}`}</div>
          </li>
        ))}
        {m.id && (!progress || progress.byModule[m.id]) ? <li className={progress?.byModule[m.id]?.passed ? 'done' : ''}><Link href={`/learn/${course.slug}/quiz?m=${m.id}`}>Quiz</Link><div className="small muted">{progress?.byModule[m.id]?.passed ? 'Passed' : 'Check what you learned'}</div></li> : null}
      </ol>
    </div>
  ));
}
