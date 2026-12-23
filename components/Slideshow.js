'use client';
import { useEffect, useRef, useState } from 'react';
import './slideshow.css';

// images : liste de chemins (ex. ["/images/robes/1.jpg", "/images/robes/2.jpg"])
// interval : durée d'affichage en millisecondes (3000 = 3 secondes)
export default function Slideshow({ images = [], interval = 3000, fallback = '#222', shade = '', className = '', children }) {
  const list = images.length ? images : [''];
  const [i, setI] = useState(0);
  const [max, setMax] = useState(2);      // charge les images au fur et à mesure
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {                         // ne tourne que lorsque la case est visible
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || list.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % list.length), interval);
    return () => clearInterval(id);
  }, [visible, list.length, interval]);

  useEffect(() => { setMax((m) => Math.max(m, i + 2)); }, [i]);

  return (
    <div ref={ref} className={`ss ${className}`}>
      <div className="ss-fallback" style={{ background: fallback }} />
      {list.map((src, k) => k < max && src ? (
        <div key={src} className={`ss-slide${k === i ? ' on' : ''}`} style={{ backgroundImage: `url(${src})` }} />
      ) : null)}
      {shade ? <div className="ss-shade" style={{ background: shade }} /> : null}
      <div className="ss-in">{children}</div>
      {list.length > 1 && (
        <div className="ss-dots">
          {list.map((_, k) => <button key={k} className={k === i ? 'on' : ''} aria-label={`Image ${k + 1}`} onClick={() => setI(k)} />)}
        </div>
      )}
    </div>
  );
}
