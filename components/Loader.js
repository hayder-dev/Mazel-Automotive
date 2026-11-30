'use client';
import { useEffect, useState } from 'react';
import Stripes from './Stripes';

// Intro-animatie: alleen bij het eerste bezoek per sessie.
export default function Loader() {
  const [status, setStatus] = useState('aan'); // aan → weg → uit

  useEffect(() => {
    const root = document.documentElement;
    const klaar = () => root.classList.add('klaar');
    if (root.dataset.gezien === '1') {
      setStatus('uit');
      klaar();
      return;
    }
    const kort = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t1 = setTimeout(() => {
      setStatus('weg');
      klaar();
      try {
        sessionStorage.setItem('mazel-intro', '1');
      } catch {}
    }, kort ? 200 : 1800);
    const t2 = setTimeout(() => setStatus('uit'), kort ? 500 : 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (status === 'uit') return null;
  return (
    <div className={`loader${status === 'weg' ? ' weg' : ''}`} aria-hidden="true">
      <div className="loader-in">
        <span className="loader-woord">Mazel</span>
        <Stripes className="loader-stripes" />
        <span className="loader-woord dun">Automotives</span>
      </div>
      <div className="loader-balk">
        <span />
      </div>
    </div>
  );
}
