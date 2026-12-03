'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export const readLocal = () => { try { return JSON.parse(localStorage.getItem('ep_learn')) || {}; } catch { return {}; } };
export const saveLocal = (change) => { try { localStorage.setItem('ep_learn', JSON.stringify({ ...readLocal(), ...change })); } catch {} };

/** Remembers the last lesson on this device, so guests can carry on. */
export function Remember({ href, title }) {
  useEffect(() => saveLocal({ href, title }), [href, title]);
  return null;
}
export function Resume() {
  const [last, setLast] = useState(null);
  useEffect(() => { const l = readLocal(); if (typeof l.href === 'string' && /^\/learn\/[\w-]+\/\d+$/.test(l.href)) setLast(l); }, []);
  if (!last) return null;
  return <aside className="resume"><span>Carry on: <strong>{last.title}</strong></span><Link className="btn small" href={last.href}>Continue</Link><button className="linkbtn" onClick={() => { saveLocal({ href: null }); setLast(null); }}>Hide</button></aside>;
}
