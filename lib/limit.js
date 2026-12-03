// Simple limits kept in memory. They stop one person from flooding the site.
const hits = (globalThis.__pathwaysHits ??= new Map());
export function allowed(key, max, seconds) {
  const now = Date.now(), list = (hits.get(key) || []).filter((t) => now - t < seconds * 1000);
  if (list.length >= max) { hits.set(key, list); return false; }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.length || now - v.at(-1) > 864e5) hits.delete(k);
  return true;
}
