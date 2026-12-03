import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createHash, randomBytes } from 'node:crypto';
import { config } from './config';
import { one, run } from './db';

const NAME = 'ep_session';
const DAYS = 30;
export const token = (n = 32) => randomBytes(n).toString('base64url');
export const sha = (s) => createHash('sha256').update(s).digest('hex');
export const cookieOpts = (maxAge) => ({ httpOnly: true, secure: config.baseUrl.startsWith('https:'), sameSite: 'lax', path: '/', maxAge });

export async function createSession(userId) {
  const t = token();
  await run('DELETE FROM sessions WHERE expires < ?', Date.now());
  await run('INSERT INTO sessions VALUES (?, ?, ?)', sha(t), userId, Date.now() + DAYS * 864e5);
  (await cookies()).set(NAME, t, cookieOpts(DAYS * 86400));
}
export async function endSession() {
  const jar = await cookies();
  const t = jar.get(NAME)?.value;
  if (t) await run('DELETE FROM sessions WHERE token_hash = ?', sha(t));
  jar.delete(NAME);
}
export const currentUser = cache(async () => {
  const t = (await cookies()).get(NAME)?.value;
  if (!t) return null;
  const u = await one('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires > ? AND u.suspended = 0', sha(t), Date.now());
  return u && { ...u, interests: JSON.parse(u.interests) };
});
export async function requireUser(next = '/dashboard') {
  const u = await currentUser();
  if (!u) redirect(`/signin?next=${encodeURIComponent(next)}`);
  if (!u.onboarded) redirect('/onboarding');
  return u;
}
/** Finds or creates the local account for a Wikimedia identity. */
export async function upsertUser(wikiId, username) {
  await run('INSERT INTO users (wiki_id, username, display_name, created) VALUES (?, ?, ?, ?) ON CONFLICT (wiki_id) DO UPDATE SET username = excluded.username', String(wikiId), username, username, Date.now());
  return one('SELECT * FROM users WHERE wiki_id = ?', String(wikiId));
}
