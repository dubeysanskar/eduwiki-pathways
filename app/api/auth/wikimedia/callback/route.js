import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { config } from '@/lib/config';
import { fetchIdentity } from '@/lib/oauth';
import { safePath } from '@/lib/learning';
import { createSession, sha, upsertUser } from '@/lib/session';

export async function GET(req) {
  const q = new URL(req.url).searchParams, jar = await cookies();
  const state = jar.get('ep_state')?.value, verifier = jar.get('ep_verifier')?.value, next = safePath(jar.get('ep_next')?.value);
  for (const c of ['ep_state', 'ep_verifier', 'ep_next']) jar.delete(c);
  const back = (e) => NextResponse.redirect(`${config.baseUrl}/signin?error=${e}`);
  if (q.get('error')) return back('cancelled');
  if (!q.get('code') || !state || !verifier || sha(q.get('state') || '') !== sha(state)) return back('state');
  let who;
  try { who = await fetchIdentity(q.get('code'), verifier); } catch (e) { console.error('[oauth]', e.message); return back('wikimedia'); }
  if (who.blocked) return back('blocked');
  const user = await upsertUser(who.id, who.username);
  if (user.suspended) return back('suspended');
  await createSession(user.id);
  return NextResponse.redirect(config.baseUrl + (user.onboarded ? next : '/onboarding'));
}
