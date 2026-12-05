'use client';
import { useEffect, useRef } from 'react';
import Stripes from './Stripes';

// Eén bewegende band. Snelheid en richting reageren op hoe snel en welke kant je op scrolt.
function Band({ items, variant, richting }) {
  const track = useRef(null);

  useEffect(() => {
    const el = track.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 0, raf, vorigeY = window.scrollY, extra = 0, dir = 1, inBeeld = true;
    const io = new IntersectionObserver(([e]) => {
      const was = inBeeld;
      inBeeld = e.isIntersecting;
      if (inBeeld && !was) {
        vorigeY = window.scrollY;
        raf = requestAnimationFrame(lus);
      }
    });
    io.observe(el);
    const lus = () => {
      const y = window.scrollY;
      const dy = y - vorigeY;
      vorigeY = y;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      extra += (Math.min(Math.abs(dy), 120) * 0.12 - extra) * 0.08;
      if (inBeeld) {
        const helft = el.scrollWidth / 2;
        x -= (0.7 + extra) * richting * dir;
        if (x <= -helft) x += helft;
        if (x > 0) x -= helft;
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      }
      raf = inBeeld ? requestAnimationFrame(lus) : null;
    };
    lus();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [richting]);

  const reeks = [...items, ...items, ...items];
  return (
    <div className={`band band-${variant}`}>
      <div className="band-track" ref={track}>
        {[0, 1].map((k) => (
          <div className="band-helft" key={k}>
            {reeks.map((t, i) => (
              <span className="band-item" key={i}>
                {t}
                {variant === 'rood' ? <Stripes kleur="#0B0B0C" className="band-stripes" /> : <span className="band-sep">///</span>}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Kruis({ items }) {
  return (
    <section className="kruis" aria-label={items.join(', ')}>
      <div aria-hidden="true">
        <Band items={items} variant="hol" richting={-1} />
        <Band items={items} variant="rood" richting={1} />
      </div>
    </section>
  );
}
