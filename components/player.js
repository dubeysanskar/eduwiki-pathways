'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Guide from './guide';
import Party from './party';

const YT = 'https://www.youtube-nocookie.com';

// Talks to the embedded player by messages, so no YouTube script runs on our page.
export default function Player({ lesson, youtubeId, file, title, seconds, startWatched, startDone, guest, next }) {
  const [on, setOn] = useState(false);
  const [watched, setWatched] = useState(startWatched);
  const [done, setDone] = useState(startDone);
  const [problem, setProblem] = useState('');
  const [fresh, setFresh] = useState(false);
  const frame = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (!on && !file) return;
    let last = null, pending = 0, playing = false, busy = false, wasDone = startDone, alive = true, local = 0;
    const say = (m) => frame.current?.contentWindow?.postMessage(JSON.stringify({ id: lesson, channel: 'widget', ...m }), YT);
    const beat = async () => {
      if (busy) return;
      if (guest) {
        // Guests see their progress, but nothing is sent or saved.
        local += pending; pending = 0;
        if (!alive) return;
        setWatched(Math.min(seconds, Math.floor(local)));
        if (local >= Math.floor(seconds * 0.8) && !wasDone) { wasDone = true; setDone(true); setFresh(true); }
        return;
      }
      busy = true;
      const sent = pending;
      try {
        const r = await fetch('/api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lesson, seconds: sent }) });
        if (!r.ok) throw new Error();
        const d = await r.json();
        pending -= sent;
        if (!alive) return;
        setWatched(d.watched); setProblem('');
        if (d.done && !wasDone) { wasDone = true; setDone(true); setFresh(true); router.refresh(); }
      } catch { if (alive) setProblem('Your progress is not saving. Check your connection or sign in again.'); }
      busy = false;
    };
    const onMsg = (e) => {
      if (e.origin !== YT || e.source !== frame.current?.contentWindow) return;
      let m; try { m = JSON.parse(e.data); } catch { return; }
      const info = m.info;
      if (m.event === 'onError') setProblem('YouTube cannot play this video here. Use the credit link below to watch it on YouTube.');
      const state = m.event === 'onStateChange' ? info : info?.playerState;
      if (typeof state === 'number') {
        const was = playing;
        playing = state === 1;
        if (playing && !was) { last = null; beat(); }
        if (was && !playing) beat();
      }
      if (typeof info?.currentTime === 'number') {
        // Small forward steps are playback. Big jumps are seeking and do not count.
        if (last !== null) { const d = info.currentTime - last; if (d > 0 && d < 3) pending += d; }
        last = info.currentTime;
      }
    };
    const video = file ? frame.current : null;
    const onPlay = () => { playing = true; last = null; beat(); };
    const onStop = () => { if (playing) { playing = false; beat(); } };
    const onTime = () => {
      if (video.seeking) { last = null; return; }
      if (last !== null) { const d = video.currentTime - last; if (d > 0 && d < 3) pending += d; }
      last = video.currentTime;
    };
    video?.addEventListener('play', onPlay);
    video?.addEventListener('pause', onStop);
    video?.addEventListener('ended', onStop);
    video?.addEventListener('timeupdate', onTime);
    if (!file) window.addEventListener('message', onMsg);
    const hello = file ? 0 : setInterval(() => { say({ event: 'listening' }); say({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }); say({ event: 'command', func: 'addEventListener', args: ['onError'] }); }, 1000);
    const stop = setTimeout(() => clearInterval(hello), 12000);
    const timer = setInterval(() => playing && beat(), 10000);
    return () => { alive = false; video?.removeEventListener('play', onPlay); video?.removeEventListener('pause', onStop); video?.removeEventListener('ended', onStop); video?.removeEventListener('timeupdate', onTime); window.removeEventListener('message', onMsg); clearInterval(hello); clearTimeout(stop); clearInterval(timer); };
  // startDone is only the first value. Leaving it out keeps the video playing when the page refreshes.
  }, [on, file, lesson, router]); // eslint-disable-line react-hooks/exhaustive-deps

  const pct = Math.min(100, Math.round((watched / Math.max(1, Math.floor(seconds * 0.8))) * 100));
  return (
    <div>
      <div className="player">
        {file ? <video ref={frame} onError={() => setProblem('This film is not included in this copy of the site.')} controls preload="metadata" playsInline poster={`/videos/${file}.jpg`} src={`/videos/${file}.mp4`} aria-label={title}><track kind="captions" srcLang="en" label="English" src={`/videos/${file}.vtt`} default /></video> : on ? (
          <iframe ref={frame} title={title} src={`${YT}/embed/${youtubeId}?enablejsapi=1&rel=0&autoplay=1&playsinline=1&origin=${encodeURIComponent(window.location.origin)}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <div><p><button className="btn" onClick={() => setOn(true)}>▶ Play lesson</button></p><p className="small" style={{ color: '#d4deec', margin: 0 }}>The video loads from YouTube, which will see your IP address.</p></div>
        )}
      </div>
      <div style={{ marginTop: 14 }} aria-live="polite">
        <strong>{done ? 'Lesson complete' : 'Watch 80% to complete this lesson'}</strong>
        <div className="bar" role="progressbar" aria-label="Lesson progress" aria-valuenow={done ? 100 : pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${done ? 100 : pct}%` }} /></div>
        {fresh ? <div className="donecard"><Party /><Guide who="mira" mood="cheer" /><div><h2>Well done!</h2><p>{guest ? 'Sign in next time to collect points.' : 'You earned 10 points.'}</p><Link className="btn" href={next.href}>Next: {next.title}</Link></div></div> : null}
        {problem ? <p className="note err">{problem}</p> : null}
      </div>
    </div>
  );
}
