'use client';
import { useEffect, useRef } from 'react';
import Stripes from './Stripes';
import Blokken from './Blokken';

const PUNTEN = [
  ['Duidelijke prijzen', 'De prijs die je ziet is de prijs waar we over praten. Geen verrassingen achteraf.'],
  ['Eerlijk verhaal', 'We vertellen je wat we van elke auto weten, ook de minpunten.'],
  ['Inruil bespreekbaar', 'Neem je huidige auto mee, dan maken we er één deal van.'],
  ['Import op maat', 'Staat jouw auto er niet tussen? Dan zoeken we hem voor je op.'],
];

// De holle cijfers lopen vol met rood terwijl je erlangs scrolt.
export default function Waarom() {
  const lijst = useRef(null);

  useEffect(() => {
    const rijen = [...lijst.current.querySelectorAll('.rij')];
    let raf;
    const update = () => {
      const vh = window.innerHeight;
      for (const r of rijen) {
        const b = r.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.9 - b.top) / (vh * 0.45)));
        r.style.setProperty('--vul', p.toFixed(3));
      }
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

  return (
    <section className="met-blokken waarom wrap" aria-labelledby="waarom-kop">
      <Blokken className="zacht" />
      <div className="waarom-links">
        <div className="plak" data-reveal>
          <p className="eyebrow">
            <Stripes className="eyebrow-stripes" />
            Waarom Mazel
          </p>
          <h2 id="waarom-kop" className="kop h2">
            Geen praatjes.
            <br />
            <span className="rood">Gewoon rijden.</span>
          </h2>
          <p className="sub">Je koopt bij één aanspreekpunt, van begin tot eind. Zo hoort autokopen te voelen.</p>
        </div>
      </div>
      <div className="waarom-rechts" ref={lijst}>
        {PUNTEN.map(([t, p], i) => (
          <div className="rij" key={t} data-reveal>
            <span className="nr" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="kop rij-kop">{t}</h3>
              <p>{p}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
