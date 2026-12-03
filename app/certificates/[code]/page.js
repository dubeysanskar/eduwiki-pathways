import Link from 'next/link';
import { notFound } from 'next/navigation';
import Seal from '@/components/seal';
import Share from '@/components/share';
import { config } from '@/lib/config';
import { one } from '@/lib/db';
import { questionsOf } from '@/lib/data';
import { duration } from '@/lib/learning';
import { currentUser } from '@/lib/session';
import { colorOf, TOPICS } from '@/lib/topics';

const get = (code) => one('SELECT * FROM certificates WHERE code = ?', code.toUpperCase());
export async function generateMetadata({ params }) { const c = await get((await params).code); return c ? { title: `${c.name}: ${c.course_title}`, description: `Certificate of completion from ${config.name}`, robots: { index: false }, openGraph: { images: [`/certificates/${c.code}/image`] }, twitter: { card: 'summary_large_image' } } : {}; }

export default async function Page({ params, searchParams }) {
  const c = await get((await params).code), q = await searchParams;
  if (!c) notFound();
  if (c.revoked) return <div className="wrap page narrow"><h1>Not valid</h1><p className="note err">This certificate was revoked.</p></div>;
  const u = await currentUser(), own = u?.id === c.user_id;
  const date = new Date(c.issued).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return <div className="wrap page">{own && q.new ? <p className="note noprint" role="status">You passed with {c.percent}%. Your certificate is saved in your profile.</p> : null}
    <article className="cert" style={{ '--c': colorOf(c.topic) }}>
      <strong>{config.name}</strong><h1 style={{ fontSize: 'clamp(1.4rem,3vw,2rem)', marginTop: 18 }}>Certificate of completion</h1><p style={{ margin: 0 }}>This certifies that</p><div className="who">{c.name}</div><p style={{ margin: 0 }}>completed the course</p><div className="what">{c.course_title}</div>
      <div className="track" aria-hidden="true"><b /><i /><b /><i /><b /></div>
      <dl><div><dt>Topic</dt><dd>{TOPICS[c.topic]?.name}</dd></div><div><dt>Course length</dt><dd>{duration(c.seconds)}</dd></div><div><dt>Quiz score</dt><dd>{c.percent}%</dd></div><div><dt>Course by</dt><dd>{c.mentor_name}</dd></div><div><dt>Issued</dt><dd>{date}</dd></div></dl>
      <Seal /><p className="small muted" style={{ margin: 0 }}>Wikimedia user: {c.username}. Certificate {c.code}<br />Check it at {config.baseUrl}/certificates/{c.code}</p>
    </article>
    <p className="note noprint" style={{ marginTop: 24 }}>✓ Valid. Issued by {config.name}. It shows course completion and gives no rights on any wiki.</p>
    {own ? <>{!(await questionsOf(c.course_id)).length ? null : <details className="noprint panel"><summary>Review the quiz answers</summary>{(await questionsOf(c.course_id)).map((x) => <p key={x.id}><strong>{x.prompt}</strong><br />{x.options[x.answer]}. {x.explanation}</p>)}</details>}<Share url={`${config.baseUrl}/certificates/${c.code}`} title={c.course_title} code={c.code} issued={c.issued} /></> : <Link className="btn noprint" href="/courses">Explore courses</Link>}
  </div>;
}
