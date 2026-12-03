'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { randomInt } from 'node:crypto';
import { all, batch, one, run } from './db';
import { canTeach, config, DAILY_ATTEMPTS, isAdmin, isSuper, PASS_MARK } from './config';
import { dayOf } from './game';
import { allowed } from './limit';
import { currentUser, requireUser, sha, token } from './session';
import { certFor, courseById, isEnrolled, lessonsOf, modulesOf, progressOf, questionsOf } from './data';
import { grade, slugify, youtubeId } from './learning';
import { sendMail } from './mail';
import { LEVELS, ROLES, TOPICS } from './topics';

const str = (form, key, max) => String(form.get(key) ?? '').trim().slice(0, max);
const int = (form, key) => { const n = Number(form.get(key)); return Number.isSafeInteger(n) ? n : 0; };
// A link to the same page with only a new # would not load fresh data by itself.
const back = (path) => { revalidatePath(path.split('#')[0]); redirect(path); };
const fail = (path, msg) => redirect(`${path}${path.includes('?') ? '&' : '?'}error=${encodeURIComponent(msg)}`);

const log = (user, action, target) => run('INSERT INTO audit (actor, action, target, created) VALUES (?, ?, ?, ?)', user.username, action, String(target).slice(0, 200), Date.now());
const today = (id) => run('INSERT INTO activity VALUES (?, ?) ON CONFLICT DO NOTHING', id, dayOf(Date.now()));

export async function skipProfile() {
  const user = await currentUser();
  if (user) await run('UPDATE users SET onboarded = 1 WHERE id = ?', user.id);
  redirect('/courses');
}

export async function saveProfile(form) {
  const user = await currentUser();
  if (!user) redirect('/signin');
  const role = str(form, 'role', 20);
  const name = str(form, 'display_name', 60);
  const email = str(form, 'email', 200).toLowerCase();
  const interests = form.getAll('interests').filter((t) => TOPICS[t]);
  if (!ROLES[role]) fail('/onboarding', 'Choose how you want to join.');
  if (!name) fail('/onboarding', 'Enter the name for your certificates.');
  if (!interests.length) fail('/onboarding', 'Pick at least one topic.');
  if (email && !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email)) fail('/onboarding', 'That email does not look right.');
  await run('UPDATE users SET role = ?, display_name = ?, interests = ?, bio = ?, is_public = ?, onboarded = 1 WHERE id = ?', role, name, JSON.stringify(interests), str(form, 'bio', 400), form.get('is_public') ? 1 : 0, user.id);
  let sent = '';
  if (!email && user.email) await run('UPDATE users SET email = NULL WHERE id = ?', user.id);
  if (email && email !== user.email) {
    const recent = (await one('SELECT COUNT(*) AS n FROM email_tokens WHERE user_id = ? AND created > ?', user.id, Date.now() - 36e5)).n;
    if (recent >= 3) fail('/onboarding', 'Too many email checks. Try again in an hour. Your other changes were saved.');
    const t = token();
    await run('INSERT INTO email_tokens VALUES (?, ?, ?, ?, ?)', sha(t), user.id, email, Date.now(), Date.now() + 864e5);
    const ok = await sendMail(email, 'Confirm your email', ['Someone added this email to an account on EduWiki Pathways. If it was you, confirm it within 24 hours. If not, ignore this message.'], { label: 'Confirm email', url: `${config.baseUrl}/verify-email?token=${t}` });
    sent = ok ? '?notice=check-email' : '?notice=mail-failed';
  }
  redirect(`/dashboard${sent}`);
}

export async function confirmEmail(form) {
  const hash = sha(str(form, 'token', 100));
  const row = await one('SELECT * FROM email_tokens WHERE token_hash = ? AND expires > ?', hash, Date.now());
  if (!row) redirect('/verify-email?error=1');
  await batch([['UPDATE users SET email = ? WHERE id = ?', row.email, row.user_id], ['DELETE FROM email_tokens WHERE user_id = ?', row.user_id]]);
  await sendMail(row.email, 'Welcome to EduWiki Pathways', ['Your email is confirmed. We will write to you about certificates, your courses and mentorship requests.'], { label: 'Open your dashboard', url: `${config.baseUrl}/dashboard` });
  redirect('/dashboard?notice=email-ok');
}

async function openCourse(id) {
  const c = await courseById(id);
  if (!c || c.status !== 'published') redirect('/courses');
  return c;
}

export async function enroll(form) {
  const c = await openCourse(int(form, 'course'));
  const user = await requireUser(`/courses/${c.slug}`);
  if (c.mentor_id === user.id) fail(`/courses/${c.slug}`, 'You cannot enrol in your own course.');
  const r = await run('INSERT INTO enrollments VALUES (?, ?, ?) ON CONFLICT DO NOTHING', user.id, c.id, Date.now());
  if (r.rowsAffected && c.mentor_id) {
    const m = await one('SELECT email FROM users WHERE id = ?', c.mentor_id);
    await sendMail(m?.email, 'A new learner joined your course', [`${user.username} joined “${c.title}”.`], { label: 'View course', url: `${config.baseUrl}/courses/${c.slug}` });
  }
  const first = (await lessonsOf(c.id))[0];
  redirect(first ? `/learn/${c.slug}/${first.id}` : `/courses/${c.slug}`);
}

export async function submitQuiz(form) {
  const c = await openCourse(int(form, 'course'));
  const m = int(form, 'module');
  const path = `/learn/${c.slug}/quiz${m ? `?m=${m}` : ''}`;
  const user = await requireUser(path);
  if (!(await isEnrolled(user, c.id))) redirect(`/courses/${c.slug}`);
  const p = await progressOf(user.id, c.id);
  if (m) {
    if (!(await modulesOf(c.id)).some((x) => x.id === m)) redirect(`/courses/${c.slug}`);
    if (!(await lessonsOf(c.id)).filter((l) => l.module_id === m).every((l) => p.byLesson[l.id]?.done)) fail(path, 'Finish the lessons of this module first.');
  } else {
    if (!p.complete) fail(path, 'Finish all lessons and module quizzes first.');
    const had = await certFor(user.id, c.id);
    if (had) redirect(`/certificates/${had.code}`);
  }
  const questions = await questionsOf(c.id, m);
  if (!questions.length) fail(path, 'There is no quiz here yet.');
  const g = grade(questions.map((q) => q.answer), questions.map((q) => form.get(`q${q.id}`)));
  // One statement, so two tabs cannot slip past the daily limit.
  const ins = await run('INSERT INTO attempts (user_id, course_id, module_id, percent, created) SELECT ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM attempts WHERE user_id = ? AND course_id = ? AND module_id = ? AND created > ?) < ?', user.id, c.id, m, g.percent, Date.now(), user.id, c.id, m, Date.now() - 864e5, DAILY_ATTEMPTS);
  if (!ins.rowsAffected) fail(path, `You can try ${DAILY_ATTEMPTS} times a day. Come back tomorrow.`);
  await today(user.id);
  if (m || g.percent < PASS_MARK) redirect(`${path}${m ? '&' : '?'}score=${g.percent}`);

  const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const code = `EWP-${Array.from({ length: 12 }, (_, i) => (i && i % 4 === 0 ? '-' : '') + abc[randomInt(abc.length)]).join('')}`;
  await run('INSERT INTO certificates (code, user_id, course_id, name, username, course_title, topic, mentor_name, seconds, percent, issued) VALUES (?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT DO NOTHING', code, user.id, c.id, user.display_name, user.username, c.title, c.topic, c.mentor_name || 'Public library', c.seconds, g.percent, Date.now());
  const cert = await certFor(user.id, c.id);
  if (cert.code === code) await sendMail(user.email, 'Your certificate is ready', [`Well done! You completed “${c.title}” with ${g.percent}%.`], { label: 'View and share certificate', url: `${config.baseUrl}/certificates/${code}` });
  redirect(`/certificates/${cert.code}?new=1`);
}

export async function toggleCertificate(form) {
  const user = await requireUser();
  await run('UPDATE certificates SET hidden = 1 - hidden WHERE code = ? AND user_id = ?', str(form, 'code', 30), user.id);
  revalidatePath('/dashboard');
}

export async function rateCourse(form) {
  const c = await openCourse(int(form, 'course'));
  const path = `/courses/${c.slug}`;
  const user = await requireUser(path);
  if (!allowed(`rate:${user.id}`, 20, 3600)) fail(path, 'Too many ratings. Try again later.');
  const stars = int(form, 'stars');
  if (stars < 1 || stars > 5) fail(path, 'Choose 1 to 5 stars.');
  if (c.mentor_id === user.id || !(await progressOf(user.id, c.id)).done) fail(path, 'Finish at least one lesson before rating.');
  await run('INSERT INTO ratings VALUES (?, ?, ?, ?, ?) ON CONFLICT (user_id, course_id) DO UPDATE SET stars = excluded.stars, comment = excluded.comment, created = excluded.created', user.id, c.id, stars, str(form, 'comment', 500), Date.now());
  back(`${path}#ratings`);
}

export async function askMentor(form) {
  const user = await requireUser('/mentors');
  const m = await one("SELECT * FROM users WHERE id = ? AND role IN ('mentor','teacher') AND is_public = 1 AND suspended = 0", int(form, 'mentor'));
  if (!m || m.id === user.id) redirect('/mentors');
  const message = str(form, 'message', 600);
  const path = `/u/${encodeURIComponent(m.username)}`;
  if (message.length < 10) fail(path, 'Write a short message, at least 10 letters.');
  const today = (await one('SELECT COUNT(*) AS n FROM mentorships WHERE mentee_id = ? AND created > ?', user.id, Date.now() - 864e5)).n;
  if (today >= 5) fail(path, 'You can send 5 requests a day.');
  const r = await run('INSERT INTO mentorships (mentor_id, mentee_id, message, created) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING', m.id, user.id, message, Date.now());
  if (!r.rowsAffected) fail(path, 'You already asked this mentor.');
  await sendMail(m.email, 'New mentorship request', [`${user.username} asked you to be their mentor:`, message], { label: 'Answer on your dashboard', url: `${config.baseUrl}/dashboard` });
  redirect('/dashboard?notice=asked');
}

export async function answerMentorship(form) {
  const user = await requireUser();
  const status = form.get('status') === 'accepted' ? 'accepted' : 'declined';
  const id = int(form, 'id');
  const r = await run("UPDATE mentorships SET status = ? WHERE id = ? AND mentor_id = ? AND status = 'pending'", status, id, user.id);
  if (r.rowsAffected) {
    const m = await one('SELECT u.email FROM mentorships x JOIN users u ON u.id = x.mentee_id WHERE x.id = ?', id);
    await sendMail(m?.email, `Mentorship request ${status}`, [`${user.username} ${status} your request.${status === 'accepted' ? ' You can now reach them on their Wikimedia talk page.' : ''}`], { label: 'Open dashboard', url: `${config.baseUrl}/dashboard` });
  }
  revalidatePath('/dashboard');
}

/* ---- Teaching ---- */
async function teacher() {
  const user = await requireUser('/teach');
  if (!canTeach(user) && !isAdmin(user)) fail('/onboarding', 'Choose Mentor or Teacher to publish courses.');
  return user;
}
/** Owners edit their drafts. Admins can edit any course at any time, and each edit is logged. */
async function ownDraft(form) {
  const user = await teacher();
  const c = await courseById(int(form, 'course'));
  if (!c || (c.mentor_id !== user.id && !isAdmin(user))) redirect('/teach');
  if (isAdmin(user)) {
    if (c.mentor_id !== user.id) await log(user, 'edited course', c.title);
  } else if (c.status === 'published' || c.status === 'pending') fail(`/teach/${c.id}`, 'Move the course back to draft before changing it.');
  return c;
}
async function moduleIn(form, c) {
  const m = int(form, 'module');
  return m && (await modulesOf(c.id)).some((x) => x.id === m) ? m : 0;
}
function courseFields(form, path) {
  const f = { title: str(form, 'title', 90), summary: str(form, 'summary', 600), topic: str(form, 'topic', 30), level: str(form, 'level', 20) };
  if (f.title.length < 4 || f.summary.length < 20) fail(path, 'Add a title and a description of at least 20 letters.');
  if (!TOPICS[f.topic] || !LEVELS[f.level]) fail(path, 'Choose a topic and level.');
  return f;
}
export async function createCourse(form) {
  const user = await teacher();
  const f = courseFields(form, '/teach');
  const r = await run('INSERT INTO courses (slug, title, summary, topic, level, mentor_id, created) VALUES (?, ?, ?, ?, ?, ?, ?)', `${slugify(f.title)}-${token(4).replace(/[^a-z0-9]/gi, '').toLowerCase()}`, f.title, f.summary, f.topic, f.level, user.id, Date.now());
  redirect(`/teach/${r.lastInsertRowid}`);
}
export async function updateCourse(form) {
  const c = await ownDraft(form);
  const f = courseFields(form, `/teach/${c.id}`);
  await run('UPDATE courses SET title = ?, summary = ?, topic = ?, level = ? WHERE id = ?', f.title, f.summary, f.topic, f.level, c.id);
  redirect(`/teach/${c.id}`);
}
export async function addLesson(form) {
  const c = await ownDraft(form);
  const path = `/teach/${c.id}`;
  const vid = youtubeId(form.get('url'));
  const seconds = Math.round(Number(form.get('minutes')) * 60);
  const title = str(form, 'title', 140);
  if (!vid) fail(path, 'That is not a YouTube video link.');
  if (!title || !(seconds >= 20 && seconds <= 6 * 3600)) fail(path, 'Add a title and the video length in minutes.');
  // YouTube tells us whether the video exists and who made it. Unlisted videos work too.
  let info;
  try {
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${vid}`)}`, { signal: AbortSignal.timeout(8000), cache: 'no-store' });
    if (r.ok) info = await r.json();
  } catch {}
  if (!info) fail(path, 'YouTube says this video is private, missing or cannot be embedded.');
  const pos = ((await one('SELECT MAX(position) AS p FROM lessons WHERE course_id = ?', c.id)).p || 0) + 1;
  await run('INSERT INTO lessons (course_id, position, title, description, youtube_id, seconds, credit_name, credit_url, module_id) VALUES (?,?,?,?,?,?,?,?,?)', c.id, pos, title, str(form, 'description', 1500), vid, seconds, String(info.author_name || 'YouTube').slice(0, 120), `https://www.youtube.com/watch?v=${vid}`, await moduleIn(form, c));
  back(`${path}#lessons`);
}
export async function removeLesson(form) {
  const c = await ownDraft(form);
  const id = int(form, 'lesson');
  await batch([['DELETE FROM progress WHERE lesson_id IN (SELECT id FROM lessons WHERE id = ? AND course_id = ?)', id, c.id], ['DELETE FROM lessons WHERE id = ? AND course_id = ?', id, c.id]]);
  redirect(`/teach/${c.id}`);
}
export async function moveLesson(form) {
  const c = await ownDraft(form);
  const list = await lessonsOf(c.id);
  const i = list.findIndex((l) => l.id === int(form, 'lesson'));
  const j = i + (form.get('dir') === 'up' ? -1 : 1);
  if (i >= 0 && list[j]) {
    [list[i], list[j]] = [list[j], list[i]];
    await batch(list.map((l, k) => ['UPDATE lessons SET position = ? WHERE id = ?', k + 1, l.id]));
  }
  redirect(`/teach/${c.id}`);
}
export async function updateLesson(form) {
  const c = await ownDraft(form);
  const title = str(form, 'title', 140);
  if (!title) fail(`/teach/${c.id}`, 'A lesson needs a title.');
  await run('UPDATE lessons SET title = ?, description = ?, module_id = ? WHERE id = ? AND course_id = ?', title, str(form, 'description', 1500), await moduleIn(form, c), int(form, 'lesson'), c.id);
  back(`/teach/${c.id}#lessons`);
}
function questionFields(form, path) {
  const prompt = str(form, 'prompt', 300);
  const all4 = [0, 1, 2, 3].map((i) => str(form, `o${i}`, 160));
  const right = all4[int(form, 'answer')];
  const options = all4.filter(Boolean);
  if (!prompt || options.length < 2 || !right) fail(path, 'Write the question and at least two options, and mark a filled option as correct.');
  if (new Set(options).size !== options.length) fail(path, 'Two options are the same.');
  return [prompt, JSON.stringify(options), options.indexOf(right), str(form, 'explanation', 300)];
}
export async function addQuestion(form) {
  const c = await ownDraft(form);
  const f = questionFields(form, `/teach/${c.id}`);
  await run('INSERT INTO questions (course_id, prompt, options, answer, explanation, module_id) VALUES (?, ?, ?, ?, ?, ?)', c.id, ...f, await moduleIn(form, c));
  back(`/teach/${c.id}#quizzes`);
}
export async function updateQuestion(form) {
  const c = await ownDraft(form);
  const f = questionFields(form, `/teach/${c.id}`);
  await run('UPDATE questions SET prompt = ?, options = ?, answer = ?, explanation = ?, module_id = ? WHERE id = ? AND course_id = ?', ...f, await moduleIn(form, c), int(form, 'question'), c.id);
  back(`/teach/${c.id}#quizzes`);
}
export async function addModule(form) {
  const c = await ownDraft(form);
  const title = str(form, 'title', 90);
  if (!title) fail(`/teach/${c.id}`, 'A module needs a title.');
  const pos = ((await one('SELECT MAX(position) AS p FROM modules WHERE course_id = ?', c.id)).p || 0) + 1;
  await run('INSERT INTO modules (course_id, position, title, description) VALUES (?, ?, ?, ?)', c.id, pos, title, str(form, 'description', 400));
  back(`/teach/${c.id}#modules`);
}
export async function updateModule(form) {
  const c = await ownDraft(form);
  const title = str(form, 'title', 90);
  if (!title) fail(`/teach/${c.id}`, 'A module needs a title.');
  await run('UPDATE modules SET title = ?, description = ? WHERE id = ? AND course_id = ?', title, str(form, 'description', 400), int(form, 'module'), c.id);
  back(`/teach/${c.id}#modules`);
}
export async function moveModule(form) {
  const c = await ownDraft(form);
  const list = await modulesOf(c.id);
  const i = list.findIndex((m) => m.id === int(form, 'module')), j = i + (form.get('dir') === 'up' ? -1 : 1);
  if (i >= 0 && list[j]) {
    [list[i], list[j]] = [list[j], list[i]];
    await batch(list.map((m, k) => ['UPDATE modules SET position = ? WHERE id = ?', k + 1, m.id]));
  }
  back(`/teach/${c.id}#modules`);
}
/** Lessons stay in the course. The module's quiz goes. */
export async function removeModule(form) {
  const c = await ownDraft(form);
  const m = await moduleIn(form, c);
  if (m) await batch([['UPDATE lessons SET module_id = 0 WHERE module_id = ? AND course_id = ?', m, c.id], ['DELETE FROM questions WHERE module_id = ? AND course_id = ?', m, c.id], ['DELETE FROM attempts WHERE module_id = ? AND course_id = ?', m, c.id], ['DELETE FROM modules WHERE id = ? AND course_id = ?', m, c.id]]);
  back(`/teach/${c.id}#modules`);
}
export async function removeQuestion(form) {
  const c = await ownDraft(form);
  await run('DELETE FROM questions WHERE id = ? AND course_id = ?', int(form, 'question'), c.id);
  redirect(`/teach/${c.id}`);
}
export async function submitCourse(form) {
  const c = await ownDraft(form);
  const q = await questionsOf(c.id);
  if (!c.lesson_count || q.length < 3) fail(`/teach/${c.id}`, 'Add at least 1 lesson and 3 final quiz questions.');
  await run("UPDATE courses SET status = 'pending', note = '' WHERE id = ?", c.id);
  for (const a of await all("SELECT email, wiki_id, staff FROM users WHERE email IS NOT NULL AND suspended = 0")) {
    if (isAdmin(a)) await sendMail(a.email, 'A course needs review', [`“${c.title}” was sent for review.`], { label: 'Review', url: `${config.baseUrl}/admin` });
  }
  redirect(`/teach/${c.id}`);
}
export async function backToDraft(form) {
  const user = await teacher();
  const id = int(form, 'course');
  await run("UPDATE courses SET status = 'draft' WHERE id = ? AND mentor_id = ?", id, user.id);
  redirect(`/teach/${id}`);
}

/* ---- Review ---- */
export async function reviewCourse(form) {
  const user = await requireUser('/admin');
  if (!isAdmin(user)) redirect('/');
  const status = form.get('status') === 'published' ? 'published' : 'rejected';
  const id = int(form, 'course');
  const note = str(form, 'note', 500);
  const r = await run("UPDATE courses SET status = ?, note = ? WHERE id = ? AND status = 'pending'", status, note, id);
  if (r.rowsAffected) {
    const c = await courseById(id);
    await log(user, status === 'published' ? 'published course' : 'returned course', c.title);
    const m = c.mentor_id && (await one('SELECT email FROM users WHERE id = ?', c.mentor_id));
    await sendMail(m?.email, status === 'published' ? 'Your course is live' : 'Your course needs changes', [`“${c.title}”`, ...(note ? [note] : [])], { label: 'Open course', url: `${config.baseUrl}/teach/${id}` });
  }
  redirect('/admin');
}
export async function unpublish(form) {
  const user = await requireUser('/admin');
  if (!isAdmin(user)) redirect('/');
  const c = await courseById(int(form, 'course'));
  if (c) {
    await run("UPDATE courses SET status = 'rejected', note = 'Taken down by a reviewer' WHERE id = ?", c.id);
    await log(user, 'took down course', c.title);
  }
  redirect('/admin');
}
export async function putLive(form) {
  const user = await requireUser('/admin');
  if (!isAdmin(user)) redirect('/');
  const c = await courseById(int(form, 'course'));
  if (c && c.lesson_count && (await questionsOf(c.id)).length >= 3) {
    await run("UPDATE courses SET status = 'published', note = '' WHERE id = ?", c.id);
    await log(user, 'put course live', c.title);
    redirect('/admin');
  }
  fail('/admin', 'A live course needs 1 lesson and 3 final quiz questions.');
}

/* ---- Problem reports ---- */
export async function reportProblem(form) {
  const user = await requireUser('/report');
  const kind = ['course', 'lesson', 'rating', 'person', 'site'].includes(form.get('kind')) ? form.get('kind') : 'site';
  const message = str(form, 'message', 1000);
  if (message.length < 10) fail('/report', 'Tell us a little more, at least 10 letters.');
  if (!allowed(`report:${user.id}`, 5, 86400)) fail('/report', 'You can send 5 reports a day.');
  await run('INSERT INTO reports (user_id, kind, target, message, created) VALUES (?, ?, ?, ?, ?)', user.id, kind, str(form, 'target', 200), message, Date.now());
  redirect('/report?sent=1');
}
export async function closeReport(form) {
  const user = await requireUser('/admin');
  if (!isAdmin(user)) redirect('/');
  const status = form.get('status') === 'open' ? 'open' : 'closed';
  await run('UPDATE reports SET status = ?, note = ? WHERE id = ?', status, str(form, 'note', 500), int(form, 'id'));
  await log(user, `report ${status}`, int(form, 'id'));
  back('/admin#reports');
}
export async function removeRating(form) {
  const user = await requireUser('/admin');
  if (!isAdmin(user)) redirect('/');
  const c = await courseById(int(form, 'course'));
  if (c) {
    await run('DELETE FROM ratings WHERE user_id = ? AND course_id = ?', int(form, 'user'), c.id);
    await log(user, 'removed a rating', c.title);
    back(`/courses/${c.slug}#ratings`);
  }
  redirect('/admin');
}

/* ---- Super admin ---- */
async function superUser() {
  const user = await requireUser('/super');
  if (!isSuper(user)) redirect('/');
  return user;
}
async function target(form) {
  const t = await one('SELECT * FROM users WHERE id = ?', int(form, 'user'));
  if (!t) fail('/super', 'That person was not found.');
  if (isSuper(t)) fail('/super', 'Super admins can only be changed in the server settings.');
  return t;
}
export async function setStaff(form) {
  const me = await superUser(), t = await target(form);
  const staff = form.get('staff') === 'admin' ? 'admin' : '';
  await run('UPDATE users SET staff = ? WHERE id = ?', staff, t.id);
  await log(me, staff ? 'made admin' : 'removed admin', t.username);
  back('/super#people');
}
export async function setSuspended(form) {
  const me = await superUser(), t = await target(form);
  const on = form.get('suspended') === '1' ? 1 : 0;
  await batch([['UPDATE users SET suspended = ?, staff = CASE WHEN ? = 1 THEN \'\' ELSE staff END WHERE id = ?', on, on, t.id], ['DELETE FROM sessions WHERE user_id = ? AND ? = 1', t.id, on]]);
  await log(me, on ? 'suspended' : 'restored', t.username);
  back('/super#people');
}
export async function setRole(form) {
  const me = await superUser(), t = await target(form);
  const role = str(form, 'role', 20);
  if (!ROLES[role]) fail('/super', 'Unknown role.');
  await run('UPDATE users SET role = ? WHERE id = ?', role, t.id);
  await log(me, `set role ${role}`, t.username);
  back('/super#people');
}
export async function signOutEverywhere(form) {
  const me = await superUser(), t = await target(form);
  await run('DELETE FROM sessions WHERE user_id = ?', t.id);
  await log(me, 'signed out everywhere', t.username);
  back('/super#people');
}
export async function setRevoked(form) {
  const me = await superUser();
  const code = str(form, 'code', 30).toUpperCase();
  const on = form.get('revoked') === '1' ? 1 : 0;
  const done = await run('UPDATE certificates SET revoked = ? WHERE code = ?', on, code);
  if (!done.rowsAffected) fail('/super', 'We found no certificate with that number.');
  await log(me, on ? 'revoked certificate' : 'restored certificate', code);
  back('/super#certificates');
}
export async function deleteCourse(form) {
  const me = await superUser();
  const c = await courseById(int(form, 'course'));
  if (!c) redirect('/super');
  if (str(form, 'confirm', 100) !== c.slug) fail('/super', 'Type the exact course address to delete it.');
  await batch([
    ['DELETE FROM progress WHERE lesson_id IN (SELECT id FROM lessons WHERE course_id = ?)', c.id],
    ...['lessons', 'questions', 'modules', 'enrollments', 'attempts', 'ratings'].map((t) => [`DELETE FROM ${t} WHERE course_id = ?`, c.id]),
    ['DELETE FROM courses WHERE id = ?', c.id],
  ]);
  await log(me, 'deleted course', c.title);
  back('/super#courses');
}
export async function saveAnnouncement(form) {
  const me = await superUser();
  const text = str(form, 'text', 200);
  await run("INSERT INTO settings VALUES ('announcement', ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value", text);
  await log(me, text ? 'set announcement' : 'cleared announcement', text);
  redirect('/super');
}

export async function deleteAccount(form) {
  const user = await requireUser();
  if (form.get('confirm') !== user.username) fail('/onboarding', 'Type your exact username to delete your account.');
  const own = (await all("SELECT id FROM courses WHERE mentor_id = ? AND status <> 'published'", user.id)).map((c) => c.id);
  await batch([
    ...['sessions', 'email_tokens', 'enrollments', 'progress', 'attempts', 'certificates', 'ratings', 'reports', 'activity', 'plays'].map((t) => [`DELETE FROM ${t} WHERE user_id = ?`, user.id]),
    ['DELETE FROM mentorships WHERE mentor_id = ? OR mentee_id = ?', user.id, user.id],
    ...own.flatMap((id) => [['DELETE FROM lessons WHERE course_id = ?', id], ['DELETE FROM questions WHERE course_id = ?', id], ['DELETE FROM modules WHERE course_id = ?', id], ['DELETE FROM courses WHERE id = ?', id]]),
    ['UPDATE courses SET mentor_id = NULL WHERE mentor_id = ?', user.id],
    ['DELETE FROM users WHERE id = ?', user.id],
  ]);
  redirect('/');
}
