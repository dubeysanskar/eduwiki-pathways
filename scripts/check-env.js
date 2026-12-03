// node scripts/check-env.js [file]. Says what is missing. Never prints a secret.
import fs from 'node:fs';
import { parseEnv } from 'node:util';

const file = process.argv[2] || '.env.local';
if (!fs.existsSync(file)) { console.log(`${file} does not exist.`); process.exit(1); }
const e = parseEnv(fs.readFileSync(file, 'utf8')), live = file.includes('deploy');
const tests = [
  ['Site address', live ? /^https:\/\/[^/]+$/.test(e.BASE_URL) : /^https?:\/\/[^/]+$/.test(e.BASE_URL)],
  ['Wikimedia client ID', Boolean(e.WIKIMEDIA_CLIENT_ID)],
  ['Wikimedia client secret', Boolean(e.WIKIMEDIA_CLIENT_SECRET)],
  ['Database', Boolean(e.DATABASE_URL) && (!e.DATABASE_URL.startsWith('libsql:') || Boolean(e.DATABASE_AUTH_TOKEN))],
  ['Super admin ID', /(^|,)\s*\d+/.test(e.SUPERADMIN_WIKI_IDS || '') && (!live || !e.SUPERADMIN_WIKI_IDS.includes('dev:'))],
  ['Email (SMTP)', Boolean(e.SMTP_HOST && e.SMTP_USER && e.SMTP_PASS && e.MAIL_FROM)],
  ...(live ? [['Test login is off', e.ALLOW_DEV_LOGIN !== 'true']] : []),
];
console.log(file);
for (const [name, ok] of tests) console.log(`${ok ? 'ready  ' : 'MISSING'} ${name}`);
