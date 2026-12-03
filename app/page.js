import './home.css';
import Link from 'next/link';
import Art from '@/components/art';
import Guide from '@/components/guide';
import Hero from '@/components/hero';
import { Resume } from '@/components/resume';
import { GAMES } from '@/lib/game';
import Film from '@/components/film';
import Network from '@/components/network';
import Planner from '@/components/planner';
import Seal from '@/components/seal';

import { PASS_MARK } from '@/lib/config';
import { all } from '@/lib/db';
import { publishedCourses } from '@/lib/data';
import { duration } from '@/lib/learning';
import { currentUser } from '@/lib/session';
import { colorOf, LEVELS, TOPICS } from '@/lib/topics';

const FEATURED = ['start-editing-wikipedia', 'teach-with-wikipedia', 'share-media-on-commons', 'git-and-gerrit', 'wikidata-first-steps', 'road-to-wiki-cohort-2'];
const TRENDING = [['wikipedia-in-the-age-of-ai', 'ai-wikipedia'], ['wikidata-for-ai', 'wikidata-ai'], ['wikifunctions-and-abstract-wikipedia', 'wikifunctions'], ['spot-misinformation', 'spot-misinformation'], ['photograph-your-world', 'wiki-loves-photos']];
const TECH = ['git-from-zero', 'ssh-keys-step-by-step', 'phabricator-step-by-step', 'gerrit-first-push', 'gerrit-reviews', 'github-and-gitlab', 'mediawiki-on-your-computer'];
const FAQ = [
  ['Is it free?', 'Yes. Every course and certificate is free.'],
  ['Do I need a Wikipedia account?', 'No. You can watch every lesson and play every game without one. Sign in to save points, rate courses and earn certificates. We never see your password and cannot edit for you.'],
  ['How do I earn a certificate?', `Watch at least 80% of each lesson, then score ${PASS_MARK}% or more in the final quiz.`],
  ['Can I publish my own course?', 'Yes. Join as a mentor or teacher, add YouTube videos and a quiz, and send the course for review.'],
  ['Who made the videos?', 'Most come from Wikimedia communities and other public YouTube channels. Every lesson names its creator. Our own films use a computer voice and say so.'],
  ['Is this an official Wikimedia Foundation site?', 'No. It is a volunteer project for the Wikimedia education community.'],
];
export default async function Home() {
  const [courses, u, makers] = await Promise.all([publishedCourses(), currentUser(), all("SELECT l.credit_name AS name, MIN(l.credit_url) AS url FROM lessons l JOIN courses c ON c.id = l.course_id WHERE c.status = 'published' AND l.file = '' GROUP BY l.credit_name ORDER BY COUNT(*) DESC LIMIT 24")]);
  const lessons = courses.reduce((n, c) => n + c.lesson_count, 0);
  const firsts = await all("SELECT c.slug, (SELECT l.id FROM lessons l WHERE l.course_id = c.id ORDER BY l.position LIMIT 1) AS id FROM courses c WHERE c.status = 'published'");
  const first = (slug) => { const f = firsts.find((x) => x.slug === slug && x.id); return f ? `/learn/${slug}/${f.id}` : '/courses'; };
  const starts = { edit: first('start-editing-wikipedia'), photo: first('photograph-your-world'), code: first('git-from-zero'), teach: first('teach-with-wikipedia') };
  const start = u ? ['/dashboard', 'Continue learning'] : ['/signin', 'Start learning free'];
  return (
    <>
      <Hero starts={starts} signedIn={Boolean(u)} facts={[[courses.length, 'courses'], [lessons, 'lessons'], [Object.keys(GAMES).length, 'games'], ['Free', 'for everyone']]} />
      <div className="wrap"><Resume /></div>

      <section className="h-film"><div className="wrap"><Film name="hero" loop /></div></section>

      <section className="h-map"><div className="wrap"><div className="head"><h2 className="big-h">Where do you want to go?</h2><p>Three lines, {Object.keys(TOPICS).length} stops. Choose any stop to see its courses.</p></div><Network courses={courses} /></div></section>

      <section className="h-tech"><div className="wrap"><div className="duo" aria-hidden="true"><Guide who="kavi" mood="talk" /><Guide who="mira" mood="talk late" flip /></div><div><h2 className="big-h">Code with Mira and Kavi</h2><p className="sub">From your first Git command to a merged patch. Seven courses, each with films and a game.</p><ol className="steps6">{TECH.map((s) => courses.find((c) => c.slug === s)).filter(Boolean).map((c) => <li key={c.id}><Link href={`/courses/${c.slug}`}>{c.title}</Link></li>)}</ol><Link className="btn big sun" href="/play">Play the games</Link></div></div></section>

      <section className="h-plan"><div className="wrap"><h2 className="big-h">Plan your route</h2><p className="sub">Two answers, and you get a plan made from real courses.</p><Planner courses={courses.map((c) => ({ slug: c.slug, title: c.title, seconds: c.seconds, lessons: c.lesson_count, color: colorOf(c.topic), topic: TOPICS[c.topic]?.name }))} /></div></section>

      <section className="h-feat"><div className="wrap"><div className="head"><h2 className="big-h">Great places to begin</h2><Link className="btn ghost" href="/courses">See all {courses.length} courses</Link></div>
        <div className="bento">{FEATURED.map((s) => courses.find((c) => c.slug === s)).filter(Boolean).map((c) => <Link className="bt" key={c.id} href={`/courses/${c.slug}`} style={{ '--c': colorOf(c.topic) }}><Art topic={c.topic} className="pic" /><span className="tx"><span className="tp">{TOPICS[c.topic]?.name}</span><span className="tt">{c.title}</span><span className="ds">{c.summary}</span><span className="meta"><span>{LEVELS[c.level]}</span><span>{c.lesson_count} lessons</span><span>{duration(c.seconds)}</span>{c.rating_count ? <span>★ {Number(c.stars).toFixed(1)}</span> : null}</span></span></Link>)}</div></div></section>

      <section className="h-new"><div className="wrap"><h2 className="big-h">New and trending</h2><p className="sub">Five short courses on what people are talking about now. Each opens with our own narrated film.</p>
        <div className="reels"><Film name="reel-ai" tall captions={false} label="Watch: Can AI write Wikipedia?" />
          <ul>{TRENDING.map(([s, f]) => [courses.find((c) => c.slug === s), f]).filter(([c]) => c).map(([c, f]) => <li key={c.id}><Link href={`/courses/${c.slug}`}><img src={`/videos/${f}.jpg`} alt="" width="208" height="117" loading="lazy" /><span><b>{c.title}</b><small>{c.summary}</small><em>{c.lesson_count} lessons, {duration(c.seconds)}</em></span></Link></li>)}</ul></div></div></section>

      <section className="h-tour"><div className="wrap"><div><h2 className="big-h">See how it works</h2><p className="sub">From your first choice to your certificate, in about 20 seconds.</p></div><Film name="tour" captions label="Play the tour" /></div></section>

      <section className="h-cert"><div className="wrap">
        <div><h2 className="big-h">A certificate worth sharing</h2><ul><li>Earned by watching the lessons and passing a quiz</li><li>Has its own number that anyone can check online</li><li>Add it to LinkedIn, post it, print it or save it as a PDF</li><li>Kept on your profile, and you choose who sees it there</li></ul><Link className="btn ghost big" href="/verify">Check a certificate</Link></div>
        <div className="cert" role="img" aria-label="Sample certificate"><strong>EduWiki Pathways</strong><p style={{ margin: '14px 0 0' }}>Certificate of completion</p><div className="who">Your name here</div><div className="what">Teach with Wikipedia</div><div className="track"><b /><i /><b /><i /><b /></div><Seal size={86} /><div className="small muted">Sample</div></div>
      </div></section>

      <section className="h-two">
        <div><h2 className="big-h">Come to learn</h2><ol><li>Pick the topics you like</li><li>Follow a course at your own pace</li><li>Ask a mentor for help</li><li>Pass the quiz and share your certificate</li></ol><Link className="btn big" href={u ? '/dashboard' : '/signin?next=/onboarding'}>Join as a mentee</Link></div>
        <div><h2 className="big-h">Come to teach</h2><ol><li>Turn your YouTube videos into a course</li><li>Add descriptions and a quiz</li><li>Get ratings from learners</li><li>Guide mentees one to one</li></ol><Link className="btn big" href="/teach">Create a course</Link></div>
      </section>

      <section className="thanks"><div className="wrap"><h2 className="big-h">Taught by the community</h2><p style={{ marginTop: 16 }}>These channels made the videos. Their work stays on their own pages and gets full credit. They do not run this site.</p><p className="names">{makers.map((m, i) => <span key={m.name}><a href={m.url} rel="noopener">{m.name}</a>{i < makers.length - 1 ? ', ' : ''}</span>)}</p></div></section>

      <section className="faq"><div className="wrap"><h2 className="big-h">Good to know</h2><div>{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
      <section className="h-end"><h2 className="big-h">Your first stop is one click away</h2><p>Use the Wikimedia account you already have.</p><Link className="btn big" href={start[0]}>{start[1]}</Link></section>
    </>
  );
}
