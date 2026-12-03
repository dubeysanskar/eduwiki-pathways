import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Alert } from '@/components/ui';
import { deleteCourse, saveAnnouncement, setRevoked, setRole, setStaff, setSuspended, signOutEverywhere } from '@/lib/actions';
import { isSuper } from '@/lib/config';
import { all, one } from '@/lib/db';
import { allCourses, announcement } from '@/lib/data';
import { requireUser } from '@/lib/session';
import { ROLES } from '@/lib/topics';

export const metadata = { title: 'Super admin' };
const day = (t) => new Date(t).toISOString().slice(0, 16).replace('T', ' ');
export default async function Page({ searchParams }) {
  const u = await requireUser('/super');
  if (!isSuper(u)) notFound();
  const q = await searchParams, find = typeof q.find === 'string' ? q.find.trim().slice(0, 60) : '';
  const like = `%${find.replace(/[\\%_]/g, '\\$&')}%`;
  const [n, people, courses, log, note] = await Promise.all([
    one("SELECT (SELECT COUNT(*) FROM users) AS people, (SELECT COUNT(*) FROM courses WHERE status = 'published') AS courses, (SELECT COUNT(*) FROM enrollments) AS joins, (SELECT COUNT(*) FROM certificates WHERE revoked = 0) AS certs, (SELECT COUNT(*) FROM reports WHERE status = 'open') AS reports, (SELECT COUNT(*) FROM courses WHERE status = 'pending') AS waiting"),
    all("SELECT id, wiki_id, username, display_name, role, staff, suspended, created FROM users WHERE username LIKE ? ESCAPE '\\' OR display_name LIKE ? ESCAPE '\\' ORDER BY id DESC LIMIT 50", like, like),
    allCourses(), all('SELECT * FROM audit ORDER BY id DESC LIMIT 60'), announcement()]);
  return <div className="wrap page"><h1>Super admin</h1><Alert error={q.error} />
    <dl className="tiles">{[[n.people, 'people'], [n.courses, 'live courses'], [n.joins, 'course joins'], [n.certs, 'certificates'], [n.waiting, 'waiting for review', '/admin'], [n.reports, 'open reports', '/admin#reports']].map(([v, t, h]) => <div key={t}><dt>{h ? <Link href={h}>{t}</Link> : t}</dt><dd>{v}</dd></div>)}</dl>
    <nav className="filters" aria-label="Sections">{[['people', 'People'], ['courses', 'Courses'], ['certificates', 'Certificates'], ['news', 'Announcement'], ['log', 'Log']].map(([h, t]) => <a className="chip" key={h} href={`#${h}`}>{t}</a>)}<Link className="chip" href="/admin">Reviews and reports</Link></nav>
    <section id="people" className="panel"><h2>People</h2><form className="row"><input type="search" name="find" aria-label="Find people" placeholder="Find by name" defaultValue={find} style={{ maxWidth: 320 }} /><button className="btn">Find</button></form>
      <div className="scroll"><table><thead><tr><th>Person</th><th>Role</th><th>Staff</th><th>Account</th></tr></thead><tbody>{people.map((p) => { const id = <input type="hidden" name="user" value={p.id} />, s = isSuper(p); return <tr key={p.id}><td><strong>{p.display_name}</strong><br /><span className="small muted">{p.username}, ID {p.wiki_id}</span></td>{s ? <td colSpan={3}>Super admin. Change this in the server settings.</td> : <><td><form action={setRole} className="row">{id}<select name="role" aria-label={`Role of ${p.username}`} defaultValue={p.role}>{Object.entries(ROLES).map(([k, r]) => <option key={k} value={k}>{r.name}</option>)}</select><button className="btn ghost small">Save</button></form></td><td><form action={setStaff}>{id}<button className="btn ghost small" name="staff" value={p.staff === 'admin' ? '' : 'admin'}>{p.staff === 'admin' ? 'Remove admin' : 'Make admin'}</button></form></td><td><div className="row"><form action={setSuspended}>{id}<button className={`btn small ${p.suspended ? 'ghost' : 'danger'}`} name="suspended" value={p.suspended ? '0' : '1'}>{p.suspended ? 'Restore' : 'Suspend'}</button></form><form action={signOutEverywhere}>{id}<button className="btn ghost small">Sign out everywhere</button></form></div></td></>}</tr>; })}</tbody></table></div></section>
    <section id="courses" className="panel"><h2>Courses</h2><ul className="list">{courses.map((c) => <li key={c.id}><div className="row"><Link href={`/teach/${c.id}`} style={{ flex: 1 }}><strong>{c.title}</strong></Link><span className="muted">{c.status}</span><span className="muted">{c.learners} {c.learners === 1 ? 'learner' : 'learners'}</span></div><details><summary className="small">Delete</summary><form action={deleteCourse} className="row" style={{ marginTop: 10 }}><input type="hidden" name="course" value={c.id} /><label className="small" style={{ margin: 0 }}>Type {c.slug}<input type="text" name="confirm" autoComplete="off" /></label><button className="btn danger small">Delete for ever</button></form></details></li>)}</ul></section>
    <section id="certificates" className="panel narrow"><h2>Certificates</h2><form action={setRevoked}><div className="field"><label htmlFor="cc">Certificate number</label><input id="cc" type="text" name="code" required placeholder="EWP-XXXX-XXXX-XXXX" /></div><div className="row"><button className="btn danger" name="revoked" value="1">Revoke</button><button className="btn ghost" name="revoked" value="0">Restore</button></div></form></section>
    <section id="news" className="panel narrow"><h2>Announcement</h2><form action={saveAnnouncement}><div className="field"><label htmlFor="tx">Shown at the top of every page. Leave it empty to hide it.</label><input id="tx" type="text" name="text" maxLength={200} defaultValue={note} /></div><button className="btn">Save</button></form></section>
    <section id="log" className="panel"><h2>Log</h2><ul className="list">{log.map((l) => <li key={l.id}><span className="muted small">{day(l.created)}</span> <strong>{l.actor}</strong> {l.action}: {l.target}</li>)}</ul></section></div>;
}
