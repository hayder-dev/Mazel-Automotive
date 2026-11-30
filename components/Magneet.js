'use client';
import { useEffect, useRef } from 'react';

// Laat knoppen een stukje met de muis "meetrekken".
export default function Magneet({ children, kracht = 0.3, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const beweeg = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * kracht}px, ${y * kracht}px)`;
    };
    const los = () => {
      el.style.transform = '';
    };
    el.addEventListener('mousemove', beweeg);
    el.addEventListener('mouseleave', los);
    return () => {
      el.removeEventListener('mousemove', beweeg);
      el.removeEventListener('mouseleave', los);
    };
  }, [kracht]);
  return (
    <span ref={ref} className={`magneet ${className}`}>
      {children}
    </span>
  );
}
