'use client';
import { useState } from 'react';
import Link from 'next/link';
import Guide from './guide';

const SAY = [
  ['edit', 'edit Wikipedia', 'Could I really edit Wikipedia?', 'Yes. Your first edit takes a few minutes.', '#3366cc'],
  ['photo', 'share photos', 'Can my phone photos help?', 'They can end up in real articles!', '#0f7a64'],
  ['code', 'push code', 'How do I push code to Gerrit?', 'Step by step. I will type along with you.', '#b32424'],
  ['teach', 'teach a class', 'Can I use this in my class?', 'Of course. Start small, then grow.', '#0f7a64'],
];
export default function Hero({ starts, facts, signedIn }) {
  const [i, setI] = useState(0);
  const [key, , ask, answer, color] = SAY[i];
  const go = starts[key];
  return (
    <section className="hx" style={{ '--c': color }}>
      <svg className="hx-lines" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M-40 560H330L560 330H1480" /><path d="M-40 620H430L780 270H1480" /><path d="M-40 680H1480" />
        <g className="hx-train"><rect x="-78" y="-52" width="156" height="78" rx="22" /><rect className="w" x="-58" y="-36" width="46" height="32" rx="7" /><rect className="w" x="10" y="-36" width="46" height="32" rx="7" /><circle cx="-40" cy="30" r="17" /><circle cx="40" cy="30" r="17" /></g>
      </svg>
      <div className="wrap">
        <div className="hx-text">
          <h1>Learn the wiki way</h1>
          <p>Short films, games and real tasks. Two friends show you how, and you earn a certificate.</p>
          <fieldset><legend>I want to</legend><div className="hx-pick">{SAY.map((s, k) => <label key={s[0]}><input type="radio" name="want" checked={i === k} onChange={() => setI(k)} /><span>{s[1]}</span></label>)}</div></fieldset>
          <div className="row"><Link className="btn big sun" href={go}>Start now</Link><Link className="btn big clear" href="/courses">Skip to all courses</Link></div>
          <p className="hx-note">{signedIn ? 'Your progress saves by itself.' : 'No sign-in needed to watch. Sign in later to save points and earn certificates.'}</p>
          <dl>{facts.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
        </div>
        <div className="hx-stage" aria-hidden="true">
          <div className="hx-b b1" key={`a${i}`}>{ask}</div><div className="hx-b b2" key={`b${i}`}>{answer}</div>
          <Guide who="kavi" mood="talk" className="left" /><Guide who="mira" mood="talk late" flip className="right" />
        </div>
      </div>
    </section>
  );
}
