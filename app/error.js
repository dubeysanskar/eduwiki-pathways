'use client';
export default function Err({ reset }) { return <div className="wrap page narrow"><h1>Something went wrong</h1><p>Please try again.</p><button className="btn" onClick={() => reset()}>Try again</button></div>; }
