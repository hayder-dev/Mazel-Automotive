'use client';
import { useEffect, useRef } from 'react';

// Schuine glazen blokken die "ademen" en met de muis meebewegen (uit het oude Mazel-ontwerp).
const BLOKKEN = [
  { k: 'a', diepte: 12 },
  { k: 'b', diepte: 20 },
  { k: 'c', diepte: 32 },
  { k: 'd', diepte: 12 },
  { k: 'e', diepte: 20 },
  { k: 'f', diepte: 30 },
];

export default function Blokken({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const kinderen = [...el.children];
    const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const muis = window.matchMedia('(pointer: fine)').matches;
    let tx = 0, ty = 0, x = 0, y = 0, raf = null, zichtbaar = false;
    const zet = (dx, dy) =>
      kinderen.forEach((k, i) => {
        const d = BLOKKEN[i].diepte;
        k.style.translate = `${(dx * d).toFixed(1)}px ${(dy * d * 0.8).toFixed(1)}px`;
      });

    // Computer: blokken volgen de muis. Telefoon: ze schuiven zacht mee met het scrollen.
    const beweeg = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const lus = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      zet(x, y);
      raf = zichtbaar ? requestAnimationFrame(lus) : null;
    };
    const scrol = () => {
      if (raf || !zichtbaar) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const r = el.getBoundingClientRect();
        const v = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight; // -1 .. 1
        zet(v * 0.4, -v * 1.6);
      });
    };

    // Alleen werken (en ademen) als de blokken in beeld zijn: scheelt veel rekenwerk.
    const io = new IntersectionObserver(([e]) => {
      const was = zichtbaar;
      zichtbaar = e.isIntersecting;
      el.classList.toggle('speelt', zichtbaar);
      if (rustig) return;
      if (muis && zichtbaar && !was) raf = requestAnimationFrame(lus);
      if (!muis && zichtbaar) scrol();
    });
    io.observe(el);
    if (!rustig && muis) window.addEventListener('mousemove', beweeg, { passive: true });
    if (!rustig && !muis) window.addEventListener('scroll', scrol, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', beweeg);
      window.removeEventListener('scroll', scrol);
    };
  }, []);
  return (
    <div ref={ref} className={`blokken ${className}`} aria-hidden="true">
      {BLOKKEN.map((b) => (
        <span key={b.k} className={`blok blok-${b.k}`} />
      ))}
    </div>
  );
}
