import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Alert } from '@/components/ui';
import { config } from '@/lib/config';
import { safePath } from '@/lib/learning';
import { currentUser } from '@/lib/session';

export const metadata = { title: 'Sign in' };
const ERR = { setup: 'Wikimedia sign-in is not set up on this server yet.', cancelled: 'You cancelled the sign-in.', state: 'That sign-in link expired. Please try again.', wikimedia: 'Wikimedia did not answer. Please try again.', suspended: 'This account is suspended here. Contact the site team.', blocked: 'Blocked Wikimedia accounts cannot sign in.' };
export default async function Page({ searchParams }) {
  const q = await searchParams, next = safePath(q.next);
  if (await currentUser()) redirect(next);
  return <div className="wrap page narrow"><h1>Sign in</h1><Alert error={ERR[q.error]} /><p>Use your Wikipedia or other Wikimedia account. We only read your username and account ID. We cannot edit for you, and we never see your password.</p>
    <a className="btn" href={`/api/auth/wikimedia?next=${encodeURIComponent(next)}`}>Continue with Wikimedia</a> <Link className="btn ghost" href="/courses">Skip, just watch</Link>
    <p style={{ marginTop: 24 }}>No account? <a href="https://meta.wikimedia.org/wiki/Special:CreateAccount">Create one for free</a>.</p>
    {config.devLogin ? <div className="panel"><h3>Local testing</h3><form action="/api/auth/dev"><div className="field"><label htmlFor="u">Test username</label><input id="u" name="u" type="text" defaultValue="DevLearner" /></div><button className="btn ghost">Use test account</button></form></div> : null}
  </div>;
}
