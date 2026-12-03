'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { GAMES, rightAnswer, starsFor } from '@/lib/game';
import Guide from './guide';
import Party from './party';
import { readLocal, saveLocal } from './resume';

const mix = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export default function Game({ id, signedIn }) {
  const g = GAMES[id];
  const [n, setN] = useState(0);
  const [text, setText] = useState('');
  const [log, setLog] = useState([]);
  const [picked, setPicked] = useState([]);
  const [cards, setCards] = useState([]);
  const [say, setSay] = useState(g.text);
  const [mood, setMood] = useState('talk');
  const [slips, setSlips] = useState(0);
  const [hint, setHint] = useState(false);
  const [saved, setSaved] = useState('');
  const answers = useRef([]), box = useRef(null);
  const r = g.rounds[n], over = n >= g.rounds.length, stars = starsFor(slips);

  useEffect(() => {
    if (!r) return;
    setCards(r.type === 'pick' ? mix([r.right, ...r.wrong]) : r.type === 'order' ? mix(r.items) : []);
    setPicked([]); setText(''); setHint(false);
    if (r.type === 'cmd') box.current?.focus({ preventScroll: true });
  }, [n, r]);
  useEffect(() => {
    if (!over) return;
    const l = readLocal();
    saveLocal({ games: { ...l.games, [id]: Math.max(stars, l.games?.[id] || 0) } });
    if (signedIn) fetch('/api/play', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ game: id, answers: answers.current, slips }) }).then((x) => setSaved(x.ok ? `Saved. You earned ${stars * 10} points.` : 'Your points could not be saved.')).catch(() => setSaved('Your points could not be saved.'));
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps

  const good = (a) => { answers.current[n] = a; setMood('cheer'); setSay(['Yes!', 'Nice one!', 'That works!', 'You got it!'][n % 4]); setN(n + 1); };
  const bad = (why) => { setSlips(slips + 1); setMood('think'); setSay(why); };
  const run = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (rightAnswer(r, text)) { setLog([...log, ['$', text], ...(r.out ? [['', r.out]] : [])]); good(text); }
    else { setLog([...log, ['$', text], ['!', 'Not this one. Try again or ask for a hint.']]); setText(''); bad('Close! Check the spelling and the spaces.'); }
  };
  const tap = (c) => {
    if (r.type === 'pick') return rightAnswer(r, c) ? good(c) : (setCards(cards.filter((x) => x !== c)), bad('Not that one. Have another look.'));
    if (c !== r.items[picked.length]) return bad('Something else comes first.');
    const p = [...picked, c];
    setPicked(p);
    setMood('cheer');
    if (p.length === r.items.length) good(p);
  };
  const again = () => { answers.current = []; setN(0); setSlips(0); setLog([]); setSaved(''); setMood('talk'); setSay(g.text); };

  return (
    <div className="game">
      <div className="g-main">
        <div className="g-track" role="progressbar" aria-label="Game progress" aria-valuemin={0} aria-valuemax={g.rounds.length} aria-valuenow={n}>{g.rounds.map((_, i) => <i key={i} className={i < n ? 'on' : i === n ? 'now' : ''} />)}</div>
        {over ? <div className="g-end"><Party /><h2>{'★'.repeat(stars)}<span className="off">{'★'.repeat(3 - stars)}</span><span className="sr">{stars} of 3 stars</span></h2><p>{slips ? `You finished with ${slips} ${slips === 1 ? 'slip' : 'slips'}.` : 'A perfect run!'} {signedIn ? saved : 'Sign in to keep your points.'}</p><div className="row"><button className="btn" onClick={again}>Play again</button><Link className="btn ghost" href={`/courses/${g.course}`}>Watch the course</Link><Link className="btn ghost" href="/play">More games</Link></div></div>
          : <><h2 aria-live="polite">{r.ask}</h2>
            {r.type === 'cmd' ? <form onSubmit={run} className="g-term" onClick={() => box.current?.focus()}><div aria-live="polite">{log.slice(-7).map(([k, t], i) => <div key={i} className={k === '!' ? 'no' : k ? 'me' : ''}>{k === '$' ? '$ ' : ''}{t}</div>)}</div><label><span>$</span><input ref={box} type="text" value={text} onChange={(e) => setText(e.target.value)} aria-label="Type the command" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} maxLength={200} /></label><div className="row"><button className="btn small">Run</button><button type="button" className="btn small clear" onClick={() => { if (!hint) setSlips(slips + 1); setHint(true); }}>Hint</button>{hint ? <code>{r.show}</code> : null}</div></form>
              : <><div className="g-cards">{cards.map((c) => <button key={c} disabled={picked.includes(c)} onClick={() => tap(c)}>{picked.includes(c) ? `${picked.indexOf(c) + 1}. ` : ''}{c}</button>)}</div></>}
            <p className="small muted">{r.type === 'cmd' ? 'This terminal is pretend. Nothing runs on your computer. Never type a real password here.' : r.type === 'order' ? 'Tap the steps in the right order.' : 'Tap the best answer.'}</p></>}
      </div>
      <div className="g-side"><p className="hx-b" aria-live="polite">{over ? 'Well played!' : say}</p><Guide who={g.guide} mood={over ? 'cheer' : mood} /></div>
    </div>
  );
}
