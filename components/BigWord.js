'use client';
import { useEffect, useRef } from 'react';

// Gigantisch hol "MAZEL": letters gloeien rood op waar de muis is.
export default function BigWord({ woord = 'Mazel' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    const letters = [...el.children];
    const beweeg = (e) => {
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        l.style.setProperty('--g', Math.max(0, 1 - d / 340).toFixed(3));
      }
    };
    const weg = () => letters.forEach((l) => l.style.setProperty('--g', '0'));
    el.addEventListener('mousemove', beweeg);
    el.addEventListener('mouseleave', weg);
    return () => {
      el.removeEventListener('mousemove', beweeg);
      el.removeEventListener('mouseleave', weg);
    };
  }, []);
  return (
    <div className="groot-woord" ref={ref} aria-hidden="true">
      {woord.split('').map((c, i) => (
        <span key={i}>{c}</span>
      ))}
    </div>
  );
}
