'use client';
import { useEffect, useRef, useState } from 'react';

// Tekst die even "doorrolt" als een teller voordat hij op z'n plek valt.
export default function Scramble({ tekst, as: Tag = 'span', ...rest }) {
  const [weergave, setWeergave] = useState(tekst);
  const ref = useRef(null);
  const raf = useRef(0);

  const start = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cancelAnimationFrame(raf.current);
    const tekens = '0123456789';
    const totaal = 22;
    let frame = 0;
    const lus = () => {
      frame++;
      const klaar = (frame / totaal) * tekst.length;
      setWeergave(
        tekst
          .split('')
          .map((c, i) => (c === ' ' || i < klaar ? c : tekens[Math.floor(Math.random() * tekens.length)]))
          .join('')
      );
      if (frame < totaal) raf.current = requestAnimationFrame(lus);
      else setWeergave(tekst);
    };
    lus();
  };

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        start();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Tag ref={ref} onMouseEnter={start} aria-label={tekst} {...rest}>
      <span aria-hidden="true">{weergave}</span>
    </Tag>
  );
}
