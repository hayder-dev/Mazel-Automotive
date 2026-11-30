'use client';
import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const balk = useRef(null);
  useEffect(() => {
    let raf;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      balk.current.style.transform = `scaleX(${p})`;
    };
    const op = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', op, { passive: true });
    window.addEventListener('resize', op);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', op);
      window.removeEventListener('resize', op);
    };
  }, []);
  return <div ref={balk} className="scroll-balk" aria-hidden="true" />;
}
