import { confirmEmail } from '@/lib/actions';
import { Alert } from '@/components/ui';
export const metadata = { title: 'Confirm email', referrer: 'no-referrer' };
// A button, not an automatic action, because mail scanners open links.
export default async function Page({ searchParams }) {
  const q = await searchParams;
  return <div className="wrap page narrow"><h1>Confirm your email</h1>{q.error || !q.token ? <Alert error="This link is not valid any more. Save your email again to get a new one." /> : <form action={confirmEmail}><input type="hidden" name="token" value={String(q.token)} /><button className="btn">Confirm email</button></form>}</div>;
}
