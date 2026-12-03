import Link from 'next/link';
import Guide from '@/components/guide';
export default function Page() { return <div className="wrap page narrow"><Guide who="kavi" mood="think" className="mid" /><h1>This stop does not exist</h1><p>The page may have moved or is not public.</p><Link className="btn" href="/courses">Browse courses</Link></div>; }
