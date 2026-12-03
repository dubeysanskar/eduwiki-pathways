import Link from 'next/link';
import { notFound } from 'next/navigation';
import Game from '@/components/game';
import { GAMES } from '@/lib/game';
import { currentUser } from '@/lib/session';
export const metadata = { title: 'Game' };
export default async function Page({ params }) {
  const { game } = await params;
  if (!Object.hasOwn(GAMES, game)) notFound();
  return <div className="wrap page"><p><Link href="/play">← All games</Link></p><h1>{GAMES[game].name}</h1><Game key={game} id={game} signedIn={Boolean(await currentUser())} /></div>;
}
