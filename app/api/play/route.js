import { NextResponse } from 'next/server';
import { config } from '@/lib/config';
import { run } from '@/lib/db';
import { dayOf, GAMES, rightAnswer, starsFor } from '@/lib/game';
import { allowed } from '@/lib/limit';
import { currentUser } from '@/lib/session';

export async function POST(req) {
  const no = (status) => NextResponse.json({ error: true }, { status });
  if (req.headers.get('origin') !== new URL(config.baseUrl).origin) return no(403);
  const user = await currentUser();
  if (!user) return no(401);
  if (!allowed(`play:${user.id}`, 30, 600)) return no(429);
  let b;
  try { b = await req.json(); } catch { return no(400); }
  const g = Object.hasOwn(GAMES, b?.game) ? GAMES[b.game] : null;
  if (!g || !Array.isArray(b.answers) || b.answers.length !== g.rounds.length || !g.rounds.every((r, i) => rightAnswer(r, b.answers[i]))) return no(400);
  const stars = starsFor(Number.isSafeInteger(b.slips) && b.slips >= 0 ? b.slips : 9);
  await run('INSERT INTO plays VALUES (?, ?, ?, ?) ON CONFLICT (user_id, game) DO UPDATE SET stars = MAX(stars, excluded.stars)', user.id, b.game, stars, Date.now());
  await run('INSERT INTO activity VALUES (?, ?) ON CONFLICT DO NOTHING', user.id, dayOf(Date.now()));
  return NextResponse.json({ stars });
}
