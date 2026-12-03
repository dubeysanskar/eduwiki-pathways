// Pure rules, so they can be tested without a database.
export const COMPLETE_AT = 0.8;

/** Seconds to credit for a heartbeat. Never more than 2x the real time since the last one. */
export function creditSeconds(claimed, elapsedMs) {
  const c = Number(claimed);
  if (!Number.isFinite(c) || c <= 0 || elapsedMs <= 0) return 0;
  const real = Math.min(elapsedMs / 1000, 30);
  return Math.floor(Math.min(c, real * 2));
}
export const lessonDone = (watched, seconds) => watched >= Math.floor(seconds * COMPLETE_AT);
export const percent = (done, total) => (total ? Math.round((done / total) * 100) : 0);

export function grade(answers, given) {
  const score = answers.filter((a, i) => Number(given[i]) === a && given[i] !== null && given[i] !== undefined && given[i] !== '').length;
  return { score, total: answers.length, percent: answers.length ? Math.floor((score / answers.length) * 100) : 0 };
}

/** Video ID from any normal YouTube link, or null. */
export function youtubeId(input) {
  const s = String(input || '').trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  let u;
  try { u = new URL(s); } catch { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  const host = u.hostname.replace(/^(www|m)\./, '');
  let id = null;
  if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:watch|embed|shorts|live|v)\/([\w-]{11})/) || [])[1];
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

/** Only allow same-site paths, so "next" links cannot send people elsewhere. */
export function safePath(p, fallback = '/dashboard') {
  return typeof p === 'string' && /^\/(?![/\\])[^\\\s]*$/.test(p) ? p : fallback;
}
export const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'course';
export function duration(sec) {
  const m = Math.round(sec / 60);
  if (m < 1) return `${sec} sec`;
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim();
}
