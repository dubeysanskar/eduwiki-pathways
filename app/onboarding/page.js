import { redirect } from 'next/navigation';
import { Alert } from '@/components/ui';
import { deleteAccount, saveProfile, skipProfile } from '@/lib/actions';
import { currentUser } from '@/lib/session';
import { LINES, ROLES, TOPICS } from '@/lib/topics';

export const metadata = { title: 'Your profile' };
export default async function Page({ searchParams }) {
  const u = await currentUser(), q = await searchParams;
  if (!u) redirect('/signin?next=/onboarding');
  return <div className="wrap page narrow"><h1>{u.onboarded ? 'Your profile' : `Welcome, ${u.username}`}</h1><Alert error={q.error} />{u.onboarded ? null : <form action={skipProfile}><p><button className="btn ghost">Skip this and start learning</button></p></form>}
    <form action={saveProfile}>
      <fieldset><legend>How do you want to join?</legend><div className="pick">{Object.entries(ROLES).map(([k, r]) => <label key={k}><input type="radio" name="role" value={k} defaultChecked={u.role === k} /><strong>{r.name}</strong><span className="hint">{r.text}</span></label>)}</div></fieldset>
      <fieldset><legend>{u.role === 'mentee' ? 'What do you want to learn?' : 'Your topics'}</legend><span className="hint" style={{ marginBottom: 10 }}>You will see these courses first. All the others stay open to you.</span>
        {Object.entries(LINES).map(([lk, l]) => <div key={lk} style={{ marginBottom: 14 }}><strong style={{ color: l.color }}>{l.name}</strong><div className="pick">{Object.entries(TOPICS).filter(([, t]) => t.line === lk).map(([k, t]) => <label key={k}><input type="checkbox" name="interests" value={k} defaultChecked={u.interests.includes(k)} />{t.name}</label>)}</div></div>)}
      </fieldset>
      <div className="field"><label htmlFor="n">Name on your certificates</label><input id="n" type="text" name="display_name" required maxLength={60} defaultValue={u.display_name} /></div>
      <div className="field"><label htmlFor="b">About you <span className="hint">Optional</span></label><textarea id="b" name="bio" maxLength={400} defaultValue={u.bio} /></div>
      <div className="field"><label htmlFor="e">Email <span className="hint">Optional and private. Used only for messages about your account, courses and certificates.</span></label><input id="e" type="email" name="email" defaultValue={u.email || ''} /></div>
      <div className="field"><label style={{ fontWeight: 400 }}><input type="checkbox" name="is_public" defaultChecked={Boolean(u.is_public)} /> Show my public profile with the certificates I choose</label></div>
      <button className="btn">Save profile</button>
    </form>
    <p className="small muted" style={{ marginTop: 28 }}>Your account ID: {u.wiki_id}</p>
    {u.onboarded ? <details style={{ marginTop: 56 }}><summary>Delete my account</summary><form action={deleteAccount} style={{ marginTop: 16 }}><p>This removes your profile, progress, ratings and certificates. Certificate links will stop working. Published courses stay online without your name. This cannot be undone.</p><div className="field"><label htmlFor="c">Type your username to confirm</label><input id="c" type="text" name="confirm" autoComplete="off" /></div><button className="btn danger">Delete account</button></form></details> : null}
  </div>;
}
