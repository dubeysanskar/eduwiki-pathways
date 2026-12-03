import { createClient } from '@libsql/client';
import fs from 'node:fs';
import path from 'node:path';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, wiki_id TEXT NOT NULL UNIQUE, username TEXT NOT NULL, display_name TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'mentee', interests TEXT NOT NULL DEFAULT '[]', bio TEXT NOT NULL DEFAULT '', email TEXT, onboarded INTEGER NOT NULL DEFAULT 0, is_public INTEGER NOT NULL DEFAULT 1, created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS email_tokens (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, email TEXT NOT NULL, created INTEGER NOT NULL, expires INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS courses (id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, summary TEXT NOT NULL, topic TEXT NOT NULL, level TEXT NOT NULL DEFAULT 'beginner', mentor_id INTEGER, status TEXT NOT NULL DEFAULT 'draft', note TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS lessons (id INTEGER PRIMARY KEY, course_id INTEGER NOT NULL, position INTEGER NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', youtube_id TEXT NOT NULL, seconds INTEGER NOT NULL, credit_name TEXT NOT NULL, credit_url TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS lessons_course ON lessons (course_id, position)`,
  `CREATE TABLE IF NOT EXISTS questions (id INTEGER PRIMARY KEY, course_id INTEGER NOT NULL, prompt TEXT NOT NULL, options TEXT NOT NULL, answer INTEGER NOT NULL, explanation TEXT NOT NULL DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS enrollments (user_id INTEGER NOT NULL, course_id INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (user_id, course_id))`,
  `CREATE TABLE IF NOT EXISTS progress (user_id INTEGER NOT NULL, lesson_id INTEGER NOT NULL, watched INTEGER NOT NULL DEFAULT 0, done INTEGER NOT NULL DEFAULT 0, last_beat INTEGER NOT NULL, PRIMARY KEY (user_id, lesson_id))`,
  `CREATE TABLE IF NOT EXISTS attempts (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, course_id INTEGER NOT NULL, percent INTEGER NOT NULL, created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS certificates (code TEXT PRIMARY KEY, user_id INTEGER NOT NULL, course_id INTEGER NOT NULL, name TEXT NOT NULL, username TEXT NOT NULL, course_title TEXT NOT NULL, topic TEXT NOT NULL, mentor_name TEXT NOT NULL, seconds INTEGER NOT NULL, percent INTEGER NOT NULL, hidden INTEGER NOT NULL DEFAULT 0, issued INTEGER NOT NULL, UNIQUE (user_id, course_id))`,
  `CREATE TABLE IF NOT EXISTS ratings (user_id INTEGER NOT NULL, course_id INTEGER NOT NULL, stars INTEGER NOT NULL, comment TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL, PRIMARY KEY (user_id, course_id))`,
  `CREATE TABLE IF NOT EXISTS mentorships (id INTEGER PRIMARY KEY, mentor_id INTEGER NOT NULL, mentee_id INTEGER NOT NULL, message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created INTEGER NOT NULL, UNIQUE (mentor_id, mentee_id))`,
  `CREATE TABLE IF NOT EXISTS modules (id INTEGER PRIMARY KEY, course_id INTEGER NOT NULL, position INTEGER NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, kind TEXT NOT NULL, target TEXT NOT NULL, message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open', note TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY, actor TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL, created INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS activity (user_id INTEGER NOT NULL, day TEXT NOT NULL, PRIMARY KEY (user_id, day))`,
  `CREATE TABLE IF NOT EXISTS plays (user_id INTEGER NOT NULL, game TEXT NOT NULL, stars INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY (user_id, game))`,
];

// Columns added after the first version. An error here means the column already exists.
const LATER = [
  `ALTER TABLE lessons ADD COLUMN file TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE lessons ADD COLUMN module_id INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE questions ADD COLUMN module_id INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE attempts ADD COLUMN module_id INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE users ADD COLUMN staff TEXT NOT NULL DEFAULT ''`,
  `ALTER TABLE users ADD COLUMN suspended INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE certificates ADD COLUMN revoked INTEGER NOT NULL DEFAULT 0`,
];
async function prepare(client) {
  await client.batch(SCHEMA, 'write');
  for (const sql of LATER) {
    try { await client.execute(sql); } catch (e) { if (!/duplicate column/i.test(e.message)) throw e; }
  }
}

function open() {
  const url = process.env.DATABASE_URL || 'file:.data/pathways.db';
  if (url.startsWith('file:')) fs.mkdirSync(path.dirname(url.slice(5)), { recursive: true });
  const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
  return { client, ready: prepare(client) };
}
function handle() {
  globalThis.__pathwaysDb ??= open();
  return globalThis.__pathwaysDb;
}
export async function run(sql, ...args) {
  const { client, ready } = handle();
  await ready;
  return client.execute({ sql, args });
}
// Plain objects, so rows can also be passed to client components.
export const all = async (sql, ...args) => (await run(sql, ...args)).rows.map((r) => ({ ...r }));
export const one = async (sql, ...args) => (await all(sql, ...args))[0] || null;
export async function batch(statements) {
  const { client, ready } = handle();
  await ready;
  return client.batch(statements.map(([sql, ...args]) => ({ sql, args })), 'write');
}
