import { Alert } from '@/components/ui';
import Guide from '@/components/guide';
import { reportProblem } from '@/lib/actions';
import { requireUser } from '@/lib/session';
export const metadata = { title: 'Report a problem' };
export default async function Page({ searchParams }) {
  await requireUser('/report');
  const q = await searchParams, target = String(q.target || '').slice(0, 200), kind = String(q.kind || 'site');
  return <div className="wrap page narrow"><h1>Report a problem</h1><Alert error={q.error} notice={q.sent ? 'Thank you. The team will look at it.' : null} />{q.sent ? <Guide who="mira" mood="cheer" className="mid" /> : <form action={reportProblem}><input type="hidden" name="target" value={target} /><div className="field"><label htmlFor="k">What is it about?</label><select id="k" name="kind" defaultValue={kind}><option value="course">A course</option><option value="lesson">A lesson or video</option><option value="rating">A rating</option><option value="person">A person</option><option value="site">The site</option></select></div>{target ? <p>Page: {target}</p> : null}<div className="field"><label htmlFor="m">What is wrong?</label><textarea id="m" name="message" required minLength={10} maxLength={1000} /></div><button className="btn">Send report</button></form>}</div>;
}
