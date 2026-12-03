import { ImageResponse } from 'next/og';
import { config } from '@/lib/config';
import { one } from '@/lib/db';
import { colorOf } from '@/lib/topics';

export async function GET(_req, { params }) {
  const c = await one('SELECT * FROM certificates WHERE code = ?', (await params).code.toUpperCase());
  if (!c || c.revoked) return new Response('Not found', { status: 404 });
  const col = colorOf(c.topic), dot = (fill) => <div style={{ width: 24, height: 24, borderRadius: 12, border: `5px solid ${col}`, background: fill }} />, bar = <div style={{ width: 150, height: 6, background: col }} />;
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', background: '#fff', color: '#10243e', borderTop: `24px solid ${col}`, padding: '42px 70px 40px', textAlign: 'center' }}>
      <div style={{ display: 'flex', fontSize: 28, fontWeight: 700 }}>{config.name}</div>
      <div style={{ display: 'flex', fontSize: 28, color: '#51637a' }}>Certificate of completion</div>
      <div style={{ display: 'flex', fontSize: c.name.length > 28 ? 46 : 70 }}>{c.name}</div>
      <div style={{ display: 'flex', fontSize: c.course_title.length > 45 ? 32 : 42, fontWeight: 700, justifyContent: 'center' }}>{c.course_title}</div>
      <div style={{ display: 'flex', alignItems: 'center' }}>{dot('#fff')}{bar}{dot('#fff')}{bar}{dot(col)}</div>
      <div style={{ display: 'flex', fontSize: 22, color: '#51637a' }}>{new Date(c.issued).toISOString().slice(0, 10)}, {c.code}</div>
    </div>, { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=3600' } });
}
