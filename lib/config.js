const prod = process.env.NODE_ENV === 'production';

export const config = {
  name: 'EduWiki Pathways',
  baseUrl: (process.env.BASE_URL || 'http://localhost:3100').replace(/\/$/, ''),
  prod,
  devLogin: !prod && process.env.ALLOW_DEV_LOGIN === 'true',
  // Account IDs, not usernames: a renamed account's old name can be taken by someone else.
  superIds: (process.env.SUPERADMIN_WIKI_IDS || '').split(',').map((s) => s.trim()).filter(Boolean),
  oauth: {
    clientId: process.env.WIKIMEDIA_CLIENT_ID || '',
    clientSecret: process.env.WIKIMEDIA_CLIENT_SECRET || '',
    base: 'https://meta.wikimedia.org/w/rest.php/oauth2',
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.MAIL_FROM || '',
  },
};
export const PASS_MARK = 70;
export const DAILY_ATTEMPTS = 5;
export const isSuper = (user) => Boolean(user && config.superIds.includes(String(user.wiki_id)));
export const isAdmin = (user) => Boolean(user && (isSuper(user) || user.staff === 'admin'));
export const canTeach = (user) => Boolean(user && (user.role === 'mentor' || user.role === 'teacher'));
