import { createHash } from 'node:crypto';
import { config } from './config';

// Wikimedia asks every app to say what it is.
const AGENT = { 'User-Agent': `EduWikiPathways/0.1 (${config.baseUrl})` };

export const redirectUri = () => `${config.baseUrl}/api/auth/wikimedia/callback`;

export function authorizeUrl(state, verifier) {
  const u = new URL(`${config.oauth.base}/authorize`);
  u.search = new URLSearchParams({
    response_type: 'code', client_id: config.oauth.clientId, redirect_uri: redirectUri(), state,
    code_challenge: createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 'S256',
  });
  return u.toString();
}
export async function fetchIdentity(code, verifier) {
  const r = await fetch(`${config.oauth.base}/access_token`, {
    method: 'POST', headers: AGENT, cache: 'no-store', signal: AbortSignal.timeout(15000),
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirectUri(), client_id: config.oauth.clientId, client_secret: config.oauth.clientSecret, code_verifier: verifier }),
  });
  if (!r.ok) throw new Error(`token ${r.status}`);
  const { access_token } = await r.json();
  const p = await fetch(`${config.oauth.base}/resource/profile`, { headers: { ...AGENT, Authorization: `Bearer ${access_token}` }, cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (!p.ok) throw new Error(`profile ${p.status}`);
  const d = await p.json();
  if (!d.sub || !d.username) throw new Error('profile incomplete');
  return { id: d.sub, username: d.username, blocked: d.blocked === true };
}
