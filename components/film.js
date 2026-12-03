'use client';
import { useEffect, useRef, useState } from 'react';

// loop: plays silently when seen, with sound and pause buttons. Otherwise it waits for a click.
export default function Film({ name, loop, tall, captions, label }) {
  const v = useRef(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!loop || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = v.current;
    let stoppedByUs = true;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && stoppedByUs) el.play().catch(() => {});
      else if (!e.isIntersecting) { stoppedByUs = !el.paused || stoppedByUs; if (!el.paused) el.pause(); }
    }, { threshold: 0.35 });
    const byHand = () => { stoppedByUs = false; };
    const again = () => { stoppedByUs = true; };
    el.addEventListener('filmpause', byHand);
    el.addEventListener('filmplay', again);
    o.observe(el);
    return () => { o.disconnect(); el.removeEventListener('filmpause', byHand); el.removeEventListener('filmplay', again); };
  }, [loop]);
  const flip = () => { const el = v.current; if (el.paused) { el.dispatchEvent(new Event('filmplay')); el.play().catch(() => {}); } else { el.dispatchEvent(new Event('filmpause')); el.pause(); } };
  const sound = () => { v.current.muted = !muted; setMuted(!muted); };
  const start = () => { setStarted(true); v.current.play().catch(() => setStarted(false)); };
  return (
    <figure className={`film${tall ? ' tall' : ''}`}>
      <video ref={v} src={`/videos/${name}.mp4`} poster={`/videos/${name}.jpg`} preload={loop ? 'metadata' : 'none'} loop={loop} muted={loop ? muted : undefined} controls={!loop && started} playsInline aria-label={label || 'EduWiki Pathways film'} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        {captions ? <track kind="captions" srcLang="en" label="English" src={`/videos/${name}.vtt`} default /> : null}
      </video>
      {loop ? <div className="fb"><button onClick={flip}>{playing ? 'Pause' : 'Play'}</button><button onClick={sound}>{muted ? 'Turn sound on' : 'Turn sound off'}</button></div> : started ? null : <button className="go" onClick={start}><i aria-hidden="true" /><span>{label || 'Play'}</span></button>}
    </figure>
  );
}
