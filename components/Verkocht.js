'use client';
import { useEffect, useRef, useState } from 'react';
import Stripes from './Stripes';
import Foto from './Foto';
import { IconLeft, IconRight } from './icons';
import { kmVan } from '@/lib/format';
import Blokken from './Blokken';

// Horizontale strook: slepen met de muis, swipen op mobiel.
export default function Verkocht({ autos }) {
  const track = useRef(null);
  const [voortgang, setVoortgang] = useState(0);

  useEffect(() => {
    const el = track.current;
    let neer = false, startX = 0, startScroll = 0, gesleept = false, snelheid = 0, vorigeX = 0, raf;
    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      neer = true;
      gesleept = false;
      startX = vorigeX = e.clientX;
      startScroll = el.scrollLeft;
      cancelAnimationFrame(raf);
      el.classList.add('sleept');
    };
    const move = (e) => {
      if (!neer) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) gesleept = true;
      snelheid = e.clientX - vorigeX;
      vorigeX = e.clientX;
      el.scrollLeft = startScroll - dx;
    };
    const up = () => {
      if (!neer) return;
      neer = false;
      const uitrol = () => {
        snelheid *= 0.93;
        el.scrollLeft -= snelheid;
        if (Math.abs(snelheid) > 0.5) raf = requestAnimationFrame(uitrol);
        else el.classList.remove('sleept');
      };
      uitrol();
    };
    const klik = (e) => {
      if (gesleept) {
        e.preventDefault();
        e.stopPropagation();
        gesleept = false;
      }
    };
    const scroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setVoortgang(max > 0 ? el.scrollLeft / max : 1);
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    el.addEventListener('click', klik, true);
    el.addEventListener('scroll', scroll, { passive: true });
    scroll();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('click', klik, true);
      el.removeEventListener('scroll', scroll);
    };
  }, []);

  const schuif = (r) => track.current.scrollBy({ left: r * track.current.clientWidth * 0.7, behavior: 'smooth' });

  return (
    <section id="verkocht" className="met-blokken verkocht" aria-labelledby="verkocht-kop">
      <Blokken className="zacht spiegel" />
      <div className="wrap sectie-kop" data-reveal>
        <div>
          <p className="eyebrow">
            <Stripes className="eyebrow-stripes" />
            Weggereden
          </p>
          <h2 id="verkocht-kop" className="kop h2">
            Recent verkocht
          </h2>
        </div>
        <div className="verkocht-acties">
          <p className="sub smal">Deze auto&apos;s hebben al een nieuwe eigenaar. Zoek je iets vergelijkbaars? Wij vinden hem.</p>
          <div className="pijlen">
            <button type="button" className="pijl" onClick={() => schuif(-1)} aria-label="Vorige auto's">
              <IconLeft />
            </button>
            <button type="button" className="pijl" onClick={() => schuif(1)} aria-label="Volgende auto's">
              <IconRight />
            </button>
          </div>
        </div>
      </div>
      <div className="verkocht-track" ref={track} data-cursor="Sleep">
        {autos.map((a, i) => (
          <article className="verkocht-kaart" key={a.slug} data-reveal style={{ '--d': `${i * 0.07}s` }}>
            <div className="verkocht-beeld">
              <Foto src={a.fotos?.[0]} alt={`${a.merk} ${a.model}`} loading="lazy" sizes="(max-width: 960px) 80vw, 25vw" />
            </div>
            <span className="lint">Verkocht</span>
            {a.voorbeeld && <span className="badge-voorbeeld">Voorbeeld</span>}
            <div className="verkocht-info">
              <p className="kaart-merk">{a.merk}</p>
              <h3 className="kop">{a.model}</h3>
              <p className="verkocht-specs">{[a.bouwjaar, kmVan(a)].filter(Boolean).join(' · ')}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="wrap">
        <div className="voortgang" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.06, voortgang)})` }} />
        </div>
      </div>
    </section>
  );
}
