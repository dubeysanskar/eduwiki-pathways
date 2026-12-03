import { redirect } from 'next/navigation';
import { one } from '@/lib/db';
import { Alert } from '@/components/ui';
export const metadata = { title: 'Check a certificate' };
export default async function Page({ searchParams }) {
  const code = String((await searchParams).code || '').trim().toUpperCase().slice(0, 30);
  if (code && (await one('SELECT 1 AS x FROM certificates WHERE code = ?', code))) redirect(`/certificates/${encodeURIComponent(code)}`);
  return <div className="wrap page narrow"><h1>Check a certificate</h1><Alert error={code ? 'We found no certificate with that number.' : null} /><form><div className="field"><label htmlFor="c">Certificate number</label><input id="c" type="text" name="code" defaultValue={code} placeholder="EWP-XXXX-XXXX-XXXX" required /></div><button className="btn">Check</button></form></div>;
}
