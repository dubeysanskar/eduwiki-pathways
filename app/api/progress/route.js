import { NextResponse } from 'next/server';
import { config } from '@/lib/config';
import { one, run } from '@/lib/db';
import { dayOf } from '@/lib/game';
import { allowed } from '@/lib/limit';
import { creditSeconds, lessonDone } from '@/lib/learning';
import { currentUser } from '@/lib/session';

export async function POST(req) {
  const no = (status) => NextResponse.json({ error: true }, { status });
  if (req.headers.get('origin') !== new URL(config.baseUrl).origin) return no(403);
  const user = await currentUser();
  if (!user) return no(401);
  if (!allowed(`beat:${user.id}`, 60, 60)) return no(429);
  let body;
  try { body = await req.json(); } catch { return no(400); }
  if (!Number.isSafeInteger(body?.lesson)) return no(400);
  const l = await one("SELECT l.* FROM lessons l JOIN courses c ON c.id = l.course_id JOIN enrollments e ON e.course_id = c.id AND e.user_id = ? WHERE l.id = ? AND c.status = 'published'", user.id, body.lesson);
  if (!l) return no(404);
  const now = Date.now();
  await run('INSERT INTO progress (user_id, lesson_id, last_beat) VALUES (?, ?, ?) ON CONFLICT DO NOTHING', user.id, l.id, now);
  const p = await one('SELECT * FROM progress WHERE user_id = ? AND lesson_id = ?', user.id, l.id);
  const watched = Math.min(l.seconds, p.watched + creditSeconds(body.seconds, now - p.last_beat));
  const done = p.done || lessonDone(watched, l.seconds) ? 1 : 0;
  // The last_beat check stops two requests from being credited for the same moment.
  const r = await run('UPDATE progress SET watched = ?, done = ?, last_beat = ? WHERE user_id = ? AND lesson_id = ? AND last_beat = ?', watched, done, now, user.id, l.id, p.last_beat);
  if (done && !p.done) await run('INSERT INTO activity VALUES (?, ?) ON CONFLICT DO NOTHING', user.id, dayOf(now));
  return NextResponse.json(r.rowsAffected ? { watched, done: Boolean(done) } : { watched: p.watched, done: Boolean(p.done) });
}
