const dev = process.env.NODE_ENV !== 'production';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${dev ? ' ws:' : ''}`,
  'frame-src https://www.youtube-nocookie.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://meta.wikimedia.org",
  "object-src 'none'",
].join('; ');

export default {
  poweredByHeader: false,
  agentRules: false,
  turbopack: { root: import.meta.dirname },
  serverExternalPackages: ['@libsql/client', 'nodemailer'],
  // Films kept out of Git are served from VIDEO_DIR (see app/api/media).
  // Fallback rewrites run only when no file in public/ matches.
  async rewrites() {
    return { fallback: [{ source: '/videos/:file(.+\\.mp4)', destination: '/api/media/:file' }] };
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};
