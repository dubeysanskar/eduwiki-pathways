import { NextResponse } from 'next/server';
import { config } from '@/lib/config';
import { createSession, upsertUser } from '@/lib/session';

// Local testing only. Never available in a production build.
export async function GET(req) {
  if (!config.devLogin) return new NextResponse('Not found', { status: 404 });
  const name = (new URL(req.url).searchParams.get('u') || 'DevLearner').slice(0, 40);
  const user = await upsertUser(`dev:${name}`, name);
  if (user.suspended) return NextResponse.redirect(`${config.baseUrl}/signin?error=suspended`);
  await createSession(user.id);
  return NextResponse.redirect(`${config.baseUrl}${user.onboarded ? '/dashboard' : '/onboarding'}`);
}
