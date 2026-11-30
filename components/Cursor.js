'use client';
import { useEffect, useRef, useState } from 'react';

// Eigen cursor: rode stip + ring die meezweeft. Alleen op apparaten met een muis.
export default function Cursor() {
  const stip = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const [aan, setAan] = useState(false);

  useEffect(() => {
    const fijn = window.matchMedia('(pointer: fine)').matches;
    const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fijn && !rustig) setAan(true);
  }, []);

  useEffect(() => {
    if (!aan) return;
    const root = document.documentElement;
    root.classList.add('eigen-cursor');
    let mx = -100, my = -100, rx = -100, ry = -100, raf;

    const beweeg = (e) => {
      mx = e.clientX;
      my = e.clientY;
      stip.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      root.classList.remove('cursor-weg');
    };
    const over = (e) => {
      const el = e.target.closest('a, button, select, summary, [data-cursor]');
      const tekst = e.target.closest('[data-cursor]')?.dataset.cursor || '';
      ring.current.classList.toggle('groot', !!el && !tekst);
      ring.current.classList.toggle('label', !!tekst);
      label.current.textContent = tekst;
    };
    const weg = () => root.classList.add('cursor-weg');
    const druk = () => ring.current.classList.add('druk');
    const los = () => ring.current.classList.remove('druk');
    const lus = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(lus);
    };

    window.addEventListener('mousemove', beweeg, { passive: true });
    document.addEventListener('mouseover', over);
    document.documentElement.addEventListener('mouseleave', weg);
    window.addEventListener('mousedown', druk);
    window.addEventListener('mouseup', los);
    lus();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', beweeg);
      document.removeEventListener('mouseover', over);
      document.documentElement.removeEventListener('mouseleave', weg);
      window.removeEventListener('mousedown', druk);
      window.removeEventListener('mouseup', los);
      root.classList.remove('eigen-cursor');
    };
  }, [aan]);

  if (!aan) return null;
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
      <div ref={stip} className="cursor-stip" aria-hidden="true" />
    </>
  );
}
