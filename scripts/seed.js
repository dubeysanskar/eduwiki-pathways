// Adds the public library. Safe to run again: existing courses are left alone.
import fs from 'node:fs';
import { one, run, batch } from '../lib/db.js';
import { COURSES } from '../seed/courses.js';

if (fs.existsSync('.env.local')) process.loadEnvFile('.env.local');
const videos = JSON.parse(fs.readFileSync('seed/videos.json', 'utf8'));
let added = 0;
for (const c of COURSES) {
  if (await one('SELECT 1 AS x FROM courses WHERE slug = ?', c.slug)) continue;
  const id = Number((await run("INSERT INTO courses (slug, title, summary, topic, level, status, created) VALUES (?, ?, ?, ?, ?, 'draft', ?)", c.slug, c.title, c.summary, c.topic, c.level, Date.now())).lastInsertRowid);
  const mods = c.modules || [{ videos: c.videos, quiz: [] }];
  let pos = 0;
  const jobs = [];
  const lesson = (v, m) => {
    pos++;
    if (v.file) return ['INSERT INTO lessons (course_id, position, title, description, youtube_id, seconds, credit_name, credit_url, file, module_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, pos, v.title, v.about, '', v.seconds, 'EduWiki Pathways', '/about', v.file, m];
    const d = videos[v];
    if (!d) throw new Error(`No data for video ${v}`);
    return ['INSERT INTO lessons (course_id, position, title, youtube_id, seconds, credit_name, credit_url, module_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', id, pos, d.title.replace(/\s+/g, ' ').trim(), v, d.seconds, d.channel, `https://www.youtube.com/watch?v=${v}`, m];
  };
  const ask = ([prompt, options, why], i, m) => {
    const shift = (i * 2 + 1 + c.slug.length + m) % options.length;
    const mixed = options.map((_, k) => options[(k + shift) % options.length]);
    return ['INSERT INTO questions (course_id, prompt, options, answer, explanation, module_id) VALUES (?, ?, ?, ?, ?, ?)', id, prompt, JSON.stringify(mixed), mixed.indexOf(options[0]), why, m];
  };
  for (const [k, m] of mods.entries()) {
    const mid = c.modules ? Number((await run('INSERT INTO modules (course_id, position, title) VALUES (?, ?, ?)', id, k + 1, m.title)).lastInsertRowid) : 0;
    jobs.push(...m.videos.map((v) => lesson(v, mid)), ...m.quiz.map((q, i) => ask(q, i, mid)));
  }
  await batch([...jobs, ...c.quiz.map((q, i) => ask(q, i, 0)), ["UPDATE courses SET status = 'published' WHERE id = ?", id]]);
  added++;
}
console.log(`Added ${added} of ${COURSES.length} courses.`);
