import { all, one } from './db';
import { PASS_MARK } from './config';
import { percent } from './learning';

const CARD = `SELECT c.*, u.username AS mentor_username, u.display_name AS mentor_name,
  (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lesson_count,
  (SELECT file FROM lessons l WHERE l.course_id = c.id ORDER BY position LIMIT 1) AS film,
  (SELECT COALESCE(SUM(seconds),0) FROM lessons l WHERE l.course_id = c.id) AS seconds,
  (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS learners,
  (SELECT AVG(stars) FROM ratings r WHERE r.course_id = c.id) AS stars,
  (SELECT COUNT(*) FROM ratings r WHERE r.course_id = c.id) AS rating_count
  FROM courses c LEFT JOIN users u ON u.id = c.mentor_id`;

export const publishedCourses = () => all(`${CARD} WHERE c.status = 'published' ORDER BY c.id`);
export const allCourses = () => all(`${CARD} ORDER BY c.id DESC`);
export const coursesBy = (id) => all(`${CARD} WHERE c.mentor_id = ? ORDER BY c.id DESC`, id);
export const pendingCourses = () => all(`${CARD} WHERE c.status = 'pending' ORDER BY c.id`);
export const courseBySlug = (slug) => one(`${CARD} WHERE c.slug = ?`, slug);
export const courseById = (id) => one(`${CARD} WHERE c.id = ?`, id);
export const lessonsOf = (id) => all('SELECT * FROM lessons WHERE course_id = ? ORDER BY position, id', id);
export const modulesOf = (id) => all('SELECT * FROM modules WHERE course_id = ? ORDER BY position, id', id);
export const questionsOf = async (id, moduleId = 0) => (await all('SELECT * FROM questions WHERE course_id = ? AND module_id = ? ORDER BY id', id, moduleId)).map((q) => ({ ...q, options: JSON.parse(q.options) }));
export const ratingsOf = (id) => all('SELECT r.*, u.display_name, u.username, u.is_public FROM ratings r JOIN users u ON u.id = r.user_id WHERE r.course_id = ? ORDER BY r.created DESC LIMIT 50', id);
export const isEnrolled = async (u, c) => Boolean(u && (await one('SELECT 1 AS x FROM enrollments WHERE user_id = ? AND course_id = ?', u.id, c)));
export const certFor = (userId, courseId) => one('SELECT * FROM certificates WHERE user_id = ? AND course_id = ?', userId, courseId);

export async function progressOf(userId, courseId) {
  const rows = await all('SELECT p.* FROM progress p JOIN lessons l ON l.id = p.lesson_id WHERE p.user_id = ? AND l.course_id = ?', userId, courseId);
  const total = (await one('SELECT COUNT(*) AS n FROM lessons WHERE course_id = ?', courseId)).n;
  const done = rows.filter((r) => r.done).length;
  const quizzes = await all(`SELECT q.module_id AS id, (SELECT MAX(percent) FROM attempts a WHERE a.user_id = ? AND a.course_id = ? AND a.module_id = q.module_id) AS best FROM (SELECT DISTINCT module_id FROM questions WHERE course_id = ? AND module_id <> 0) q`, userId, courseId, courseId);
  const byModule = Object.fromEntries(quizzes.map((q) => [q.id, { best: q.best, passed: q.best !== null && q.best >= PASS_MARK }]));
  const quizzesLeft = quizzes.filter((q) => !byModule[q.id].passed).length;
  return { byModule, quizzesLeft, byLesson: Object.fromEntries(rows.map((r) => [r.lesson_id, r])), done, total, percent: percent(done, total), lessonsDone: total > 0 && done === total, complete: total > 0 && done === total && !quizzesLeft };
}
export const mentors = () => all(`SELECT u.id, u.username, u.display_name, u.role, u.bio, u.interests,
  (SELECT COUNT(*) FROM courses c WHERE c.mentor_id = u.id AND c.status = 'published') AS courses,
  (SELECT AVG(r.stars) FROM ratings r JOIN courses c ON c.id = r.course_id WHERE c.mentor_id = u.id) AS stars,
  (SELECT COUNT(*) FROM ratings r JOIN courses c ON c.id = r.course_id WHERE c.mentor_id = u.id) AS rating_count
  FROM users u WHERE u.role IN ('mentor','teacher') AND u.onboarded = 1 AND u.is_public = 1 AND u.suspended = 0 ORDER BY courses DESC, stars DESC LIMIT 200`);

export async function statsOf(userId) {
  const n = async (sql) => (await one(sql, userId)).n;
  const [lessons, certs, quizzes, ratings, plays, days] = await Promise.all([
    n('SELECT COUNT(*) AS n FROM progress WHERE user_id = ? AND done = 1'), n('SELECT COUNT(*) AS n FROM certificates WHERE user_id = ? AND revoked = 0'),
    n(`SELECT COUNT(*) AS n FROM (SELECT DISTINCT course_id, module_id FROM attempts WHERE user_id = ? AND module_id <> 0 AND percent >= ${PASS_MARK})`),
    n('SELECT COUNT(*) AS n FROM ratings WHERE user_id = ?'), all('SELECT game, stars FROM plays WHERE user_id = ?', userId), all('SELECT day FROM activity WHERE user_id = ? ORDER BY day DESC LIMIT 400', userId)]);
  return { lessons, certs, quizzes, ratings, plays, days: days.map((d) => d.day) };
}
export const announcement = async () => (await one("SELECT value FROM settings WHERE key = 'announcement'"))?.value || '';
