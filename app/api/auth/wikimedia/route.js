import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { config } from '@/lib/config';
import { authorizeUrl } from '@/lib/oauth';
import { safePath } from '@/lib/learning';
import { cookieOpts, token } from '@/lib/session';

export async function GET(req) {
  if (!config.oauth.clientId) return NextResponse.redirect(`${config.baseUrl}/signin?error=setup`);
  const state = token(16), verifier = token(32), jar = await cookies();
  jar.set('ep_state', state, cookieOpts(600));
  jar.set('ep_verifier', verifier, cookieOpts(600));
  jar.set('ep_next', safePath(new URL(req.url).searchParams.get('next')), cookieOpts(600));
  return NextResponse.redirect(authorizeUrl(state, verifier));
}
