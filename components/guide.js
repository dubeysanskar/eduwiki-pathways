import { character } from '@/lib/characters';

// mood: '' | 'talk' | 'cheer' | 'think'
export default function Guide({ who, mood = '', flip, className = '' }) {
  return <svg className={`guide ${mood} ${className}`} viewBox="0 0 400 560" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined} dangerouslySetInnerHTML={{ __html: character(who) }} />;
}
