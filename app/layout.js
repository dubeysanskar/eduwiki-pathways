import './globals.css';
import Link from 'next/link';
import { Newsreader, Overpass } from 'next/font/google';
import { canTeach, config, isAdmin, isSuper } from '@/lib/config';
import { announcement, statsOf } from '@/lib/data';
import { levelOf, streakOf, xpOf } from '@/lib/game';
import { currentUser } from '@/lib/session';

const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--f-sans' });
const serif = Newsreader({ subsets: ['latin', 'latin-ext'], variable: '--f-serif' });
export const metadata = { metadataBase: new URL(config.baseUrl), title: { default: config.name, template: `%s | ${config.name}` }, description: 'Free courses on Wikimedia projects, with mentors and certificates you can share.' };
export const dynamic = 'force-dynamic';

export default async function Layout({ children }) {
  const [u, news] = await Promise.all([currentUser(), announcement()]);
  const s = u ? await statsOf(u.id) : null, xp = s ? xpOf(s) : 0;
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {news ? <p className="news" role="status">{news}</p> : null}
        <header className="top"><div className="wrap">
          <Link className="brand" href="/"><svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#10243e" /><path d="M4 23h8l8-14h8" fill="none" stroke="#fff" strokeWidth="4" /><circle cx="12" cy="23" r="4" fill="#fc3" /><circle cx="20" cy="9" r="4" fill="#fc3" /></svg>{config.name}</Link>
          <nav aria-label="Main">
            <Link href="/courses">Courses</Link><Link href="/play">Games</Link><Link href="/mentors">Mentors</Link><Link href="/guides">Guides</Link>
            {u ? <><Link href="/dashboard" className="xp" title={`Level ${levelOf(xp).number}, ${levelOf(xp).name}`}>★ {xp}<span className="sr"> points. My learning</span>{streakOf(s.days) ? <span> {streakOf(s.days)}-day streak</span> : null}</Link><Link href="/dashboard">My learning</Link>{canTeach(u) || isAdmin(u) ? <Link href="/teach">Teach</Link> : null}{isAdmin(u) ? <Link href="/admin">Review</Link> : null}{isSuper(u) ? <Link href="/super">Admin</Link> : null}<form action="/api/auth/logout" method="post"><button className="linkbtn">Sign out</button></form></> : <Link className="btn" href="/signin">Sign in</Link>}
          </nav>
        </div></header>
        <main id="main">{children}</main>
        <footer className="foot"><div className="wrap"><p>{config.name} is a volunteer project for the Wikimedia education community. It is not run by the Wikimedia Foundation. Videos belong to their creators.</p><nav aria-label="Footer" className="row"><Link href="/verify">Check a certificate</Link><Link href="/about">About and privacy</Link><Link href="/report">Report a problem</Link></nav></div></footer>
        <nav className="tabs" aria-label="Quick"><Link href="/">Home</Link><Link href="/courses">Courses</Link><Link href="/play">Games</Link><Link href={u ? '/dashboard' : '/signin'}>{u ? 'Me' : 'Sign in'}</Link></nav>
      </body>
    </html>
  );
}
