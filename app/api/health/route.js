import { NextResponse } from 'next/server';
import { one } from '@/lib/db';

export const dynamic = 'force-dynamic';
// For hosts that check whether the site is up. Says nothing about the data.
export async function GET() {
  try { await one('SELECT 1 AS x'); return NextResponse.json({ ok: true }); } catch { return NextResponse.json({ ok: false }, { status: 503 }); }
}
