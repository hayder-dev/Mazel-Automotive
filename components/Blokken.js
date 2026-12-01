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
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    const kinderen = [...el.children];
    let tx = 0, ty = 0, x = 0, y = 0, raf, zichtbaar = false;
    const beweeg = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const lus = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      kinderen.forEach((k, i) => {
        const d = BLOKKEN[i].diepte;
        k.style.translate = `${(x * d).toFixed(1)}px ${(y * d * 0.8).toFixed(1)}px`;
      });
      raf = zichtbaar ? requestAnimationFrame(lus) : null;
    };
    // Alleen bewegen als de blokken in beeld zijn: scheelt rekenwerk met veel secties.
    const io = new IntersectionObserver(([e]) => {
      const was = zichtbaar;
      zichtbaar = e.isIntersecting;
      if (zichtbaar && !was) raf = requestAnimationFrame(lus);
    });
    io.observe(el);
    window.addEventListener('mousemove', beweeg, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', beweeg);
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
