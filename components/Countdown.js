'use client';
import { useEffect, useState } from 'react';
export default function Countdown({ date }) {
  const [t, setT] = useState(null);
  useEffect(() => {
    const tick = () => setT(Math.max(0, new Date(date) - new Date()));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [date]);
  if (t === null) return <div className="cd" style={{ minHeight: 70 }} />;
  const u = [['jours', Math.floor(t / 864e5)], ['h', Math.floor(t / 36e5) % 24], ['min', Math.floor(t / 6e4) % 60], ['s', Math.floor(t / 1e3) % 60]];
  return <div className="cd">{u.map(([l, v]) => <div key={l}><b>{String(v).padStart(2, '0')}</b><span>{l}</span></div>)}</div>;
}
