'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Foto from './Foto';
import { IconArrow } from './icons';
import { prijs, specs, nr } from '@/lib/format';

// Autokaart met 3D-kanteling en een lichtvlek die de muis volgt.
export default function CarCard({ auto, index = 0, groot = false, breed = 0 }) {
  const ref = useRef(null);
  const fijn = useRef(null);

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
      onMouseLeave={los}
      data-cursor="Bekijk"
    >
      <div className="kaart-beeld">
        <Foto src={auto.fotos?.[0]} alt={`${auto.merk} ${auto.model}`} loading="lazy" />
      </div>
      <div className="kaart-glans" aria-hidden="true" />
      <span className="kaart-nr">
        {groot && <span className="kaart-uitgelicht">Uitgelicht ·</span>}{!groot && auto.opBestelling && <span className="kaart-uitgelicht">Op bestelling ·</span>} {nr(index)}
      </span>
      {auto.voorbeeld && <span className="badge-voorbeeld">Voorbeeld</span>}
      <span className="prijslabel">{prijs(auto.prijs)}</span>
      <div className="kaart-info">
        <p className="kaart-merk">{auto.merk}</p>
        <h3 className="kaart-titel">{auto.model}</h3>
        <p className="kaart-specs">{specs(auto, groot ? 5 : 3) || auto.ondertitel}</p>
        <span className="kaart-meer">
          Bekijk {auto.soort || 'auto'} <IconArrow />
        </span>
      </div>
    </Link>
  );
}
