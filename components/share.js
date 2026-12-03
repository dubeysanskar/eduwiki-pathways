'use client';
import { useState } from 'react';

export default function Share({ url, title, code, issued }) {
  const [copied, setCopied] = useState('');
  const e = encodeURIComponent, d = new Date(issued), text = `I earned a certificate: ${title}`;
  const add = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${e(title)}&organizationName=${e('EduWiki Pathways')}&issueYear=${d.getUTCFullYear()}&issueMonth=${d.getUTCMonth() + 1}&certUrl=${e(url)}&certId=${e(code)}`;
  const links = [['Add to LinkedIn profile', add], ['LinkedIn post', `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}`], ['X', `https://x.com/intent/post?text=${e(text)}&url=${e(url)}`], ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${e(url)}`], ['WhatsApp', `https://wa.me/?text=${e(`${text} ${url}`)}`], ['Mastodon', `https://mastodonshare.com/?text=${e(text)}&url=${e(url)}`]];
  const copy = async () => { try { await navigator.clipboard.writeText(url); setCopied('Link copied'); } catch { setCopied('Copy the address from your browser bar'); } };
  return (
    <div className="noprint" style={{ marginTop: 28 }}>
      <h2>Save and share</h2>
      <div className="row"><a className="btn" href={`/certificates/${code}/image`} download={`${code}.png`}>Download image</a><button className="btn ghost" onClick={() => window.print()}>Print or save as PDF</button><button className="btn ghost" onClick={copy}>Copy link</button><span role="status">{copied}</span></div>
      <div className="row" style={{ marginTop: 14 }}>{links.map(([n, h]) => <a className="chip" key={n} href={h} target="_blank" rel="noopener noreferrer">{n}</a>)}</div>
    </div>
  );
}
