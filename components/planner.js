'use client';
import { useState } from 'react';
import Link from 'next/link';

const WHO = [['student', 'a student'], ['teacher', 'a teacher'], ['developer', 'a developer'], ['organiser', 'an event organiser'], ['curious', 'just curious']];
const PLAN = {
  student: ['start-editing-wikipedia', 'cite-sources', 'edit-on-your-phone', 'share-media-on-commons', 'wikidata-first-steps', 'proofread-on-wikisource'],
  teacher: ['teach-with-wikipedia', 'start-editing-wikipedia', 'safe-and-inclusive-wikis', 'share-media-on-commons'],
  developer: ['git-from-zero', 'ssh-keys-step-by-step', 'phabricator-step-by-step', 'gerrit-first-push', 'gerrit-reviews', 'github-and-gitlab', 'mediawiki-on-your-computer', 'build-wikimedia-tools', 'road-to-wiki-cohort-1', 'road-to-wiki-cohort-2'],
  organiser: ['run-an-edit-a-thon', 'run-wiki-programs', 'safe-and-inclusive-wikis', 'start-editing-wikipedia', 'teach-with-wikipedia'],
  curious: ['start-editing-wikipedia', 'translate-wikipedia', 'wikidata-first-steps', 'proofread-on-wikisource', 'build-wikimedia-tools'],
};
const TIME = [[1, '1 hour'], [3, '3 hours'], [6, '6 hours'], [15, 'all my time']];
const fmt = (s) => { const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : `${m} min`; };

export default function Planner({ courses }) {
  const [who, setWho] = useState('student');
  const [time, setTime] = useState(3);
  let left = time * 3600;
  const plan = [];
  for (const s of PLAN[who]) { const c = courses.find((x) => x.slug === s); if (c && c.seconds <= left) { plan.push(c); left -= c.seconds; } }
  const short = !plan.length ? PLAN[who].map((s) => courses.find((c) => c.slug === s)).filter(Boolean).sort((a, b) => a.seconds - b.seconds)[0] : null;
  const list = short ? [short] : plan;
  const total = list.reduce((n, c) => n + c.seconds, 0);
  return (
    <div className="plan">
      <div className="ask">
        <fieldset><legend>I am</legend><div className="opts">{WHO.map(([k, t]) => <label key={k}><input type="radio" name="who" checked={who === k} onChange={() => setWho(k)} /><span>{t}</span></label>)}</div></fieldset>
        <fieldset><legend>I have</legend><div className="opts">{TIME.map(([k, t]) => <label key={k}><input type="radio" name="time" checked={time === k} onChange={() => setTime(k)} /><span>{t}</span></label>)}</div></fieldset>
      </div>
      <div className="board" aria-live="polite">
        <div className="bh"><strong>Your route</strong><span>{list.length} {list.length === 1 ? 'course' : 'courses'}, {fmt(total)}</span></div>
        <ol>{list.map((c, i) => <li key={`${who}${time}${c.slug}`} style={{ '--c': c.color, animationDelay: `${i * 70}ms` }}><Link href={`/courses/${c.slug}`}><i aria-hidden="true">{i + 1}</i><span><b>{c.title}</b><small>{c.topic}, {c.lessons} lessons</small></span><em>{fmt(c.seconds)}</em></Link></li>)}</ol>
        {short ? <p>This is the shortest course for you. It takes a little longer than 1 hour.</p> : <p>Finish each quiz to collect {list.length === 1 ? 'a certificate' : `${list.length} certificates`}.</p>}
      </div>
    </div>
  );
}
