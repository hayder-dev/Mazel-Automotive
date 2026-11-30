'use client';
import { useEffect, useRef } from 'react';

// Rode gloed die zacht met de muis meezweeft over de hele site.
export default function Achtergrond() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    let tx = window.innerWidth * 0.5, ty = window.innerHeight * 0.3, x = tx, y = ty, raf;
    const beweeg = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const lus = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.setProperty('--gx', `${x.toFixed(1)}px`);
      el.style.setProperty('--gy', `${y.toFixed(1)}px`);
      raf = requestAnimationFrame(lus);
    };
    window.addEventListener('mousemove', beweeg, { passive: true });
    lus();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', beweeg);
    };
  }, []);
  return <div ref={ref} className="achtergrond" aria-hidden="true" />;
}
