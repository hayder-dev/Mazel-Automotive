'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Foto from './Foto';
import { IconArrow } from './icons';
import { prijs, specs, nr } from '@/lib/format';

// Autokaart met 3D-kanteling en een lichtvlek die de muis volgt.
const DUUR = 5000;

// rotatie: lijst auto's die deze (grote) kaart om de beurt laat zien.
export default function CarCard({ auto: vast, index = 0, groot = false, breed = 0, rotatie }) {
  const ref = useRef(null);
  const fijn = useRef(null);
  const reeks = rotatie?.length > 1 ? rotatie : null;
  const [stap, setStap] = useState(0);
  const [pauze, setPauze] = useState(false);
  const auto = reeks ? reeks[stap] : vast;

  useEffect(() => {
    if (!reeks || pauze) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setStap((s) => (s + 1) % reeks.length), DUUR);
    return () => clearTimeout(t);
  }, [reeks, stap, pauze]);

  const beweeg = (e) => {
    if (fijn.current === null) fijn.current = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fijn.current) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const sterkte = groot ? 4 : 8;
    el.style.setProperty('--rx', `${((0.5 - py) * sterkte).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * sterkte).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };
  const los = () => {
    setPauze(false);
    const el = ref.current;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <Link
      href={`/voorraad/${auto.slug}/`}
      ref={ref}
      className={`kaart${groot ? ' groot' : ''}${breed ? ` breed-${breed}` : ''}`}
      style={{ '--i': index }}
      onMouseMove={beweeg}
      onMouseEnter={() => reeks && setPauze(true)}
      onMouseLeave={los}
      data-cursor="Bekijk"
    >
      <div className="kaart-beeld">
        {reeks ? (
          reeks.map((a, i) => (
            <div key={a.slug} className={`kaart-laag${i === stap ? ' aan' : ''}`} aria-hidden={i !== stap}>
              <Foto src={a.fotos?.[0]} alt={i === stap ? `${a.merk} ${a.model}` : ''} loading="lazy" />
            </div>
          ))
        ) : (
          <Foto src={auto.fotos?.[0]} alt={`${auto.merk} ${auto.model}`} loading="lazy" sizes={groot ? '(max-width: 960px) 100vw, 66vw' : '(max-width: 960px) 100vw, 33vw'} />
        )}
      </div>
      <div className="kaart-glans" aria-hidden="true" />
      <span className="kaart-nr">
        {groot && <span className="kaart-uitgelicht">Uitgelicht ·</span>} {nr(index)}
      </span>
      {auto.voorbeeld && <span className="badge-voorbeeld">Voorbeeld</span>}
      <span className="prijslabel">{prijs(auto.prijs)}</span>
      <div className="kaart-info" key={reeks ? auto.slug : undefined}>
        <p className="kaart-merk">{auto.merk}</p>
        <h3 className="kaart-titel">{auto.model}</h3>
        <p className="kaart-specs">{specs(auto, groot ? 5 : 3) || auto.ondertitel}</p>
        <span className="kaart-meer">
          Bekijk {auto.soort || 'auto'} <IconArrow />
        </span>
      </div>
      {reeks && (
        <div className="kaart-stippen" aria-hidden="true">
          {reeks.map((a, i) => (
            <span key={a.slug} className={i === stap ? 'aan' : ''} style={i === stap && !pauze ? { '--duur': `${DUUR}ms` } : undefined} />
          ))}
        </div>
      )}
    </Link>
  );
}
