'use client';
import { useEffect, useRef, useState } from 'react';
import Foto from './Foto';
import { IconClose, IconLeft, IconRight } from './icons';

export default function Gallery({ fotos = [], titel }) {
  const [actief, setActief] = useState(0);
  const [open, setOpen] = useState(false);
  const startX = useRef(null);
  const strook = useRef(null);
  const duimen = useRef([]);
  const aantal = fotos.length;
  const ga = (i) => setActief(((i % aantal) + aantal) % aantal);

  useEffect(() => {
    const rij = strook.current;
    const duim = duimen.current[actief];
    if (!rij || !duim || !window.matchMedia('(max-width: 960px)').matches) return;
    const links = duim.offsetLeft;
    if (links < rij.scrollLeft || links + duim.offsetWidth > rij.scrollLeft + rij.clientWidth) {
      rij.scrollTo({ left: Math.max(0, links - (rij.clientWidth - duim.offsetWidth) / 2), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }, [actief]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('menu-open');
    const toets = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowRight') setActief((a) => (a + 1) % aantal);
      if (e.key === 'ArrowLeft') setActief((a) => (a - 1 + aantal) % aantal);
    };
    window.addEventListener('keydown', toets);
    return () => {
      document.documentElement.classList.remove('menu-open');
      window.removeEventListener('keydown', toets);
    };
  }, [open, aantal]);

  if (!aantal) {
    return (
      <div className="galerij-hoofd leeg-foto">
        <Foto teken />
      </div>
    );
  }

  const neer = (e) => (startX.current = e.clientX);
  const op = (e) => {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 50) ga(actief + (dx < 0 ? 1 : -1));
    startX.current = null;
  };

  return (
    <div className="galerij">
      <button type="button" className="galerij-hoofd" onClick={() => setOpen(true)} data-cursor="Vergroot" aria-label="Foto vergroten">
        <Foto src={fotos[actief]} alt={`${titel}, foto ${actief + 1}`} teken />
        {aantal > 1 && (
          <span className="galerij-teller">
            {actief + 1} / {aantal}
          </span>
        )}
      </button>
      {aantal > 1 && (
        <div className="duimen" ref={strook} role="group" aria-label="Kies een foto">
          {fotos.map((f, i) => (
            <button type="button" key={f} ref={(el) => { duimen.current[i] = el; }} className={`duim${i === actief ? ' actief' : ''}`} onClick={() => setActief(i)} aria-label={`Toon foto ${i + 1}`} aria-pressed={i === actief}>
              <Foto src={f} alt={`${titel}, foto ${i + 1}`} loading="lazy" sizes="160px" />
            </button>
          ))}
        </div>
      )}
      {aantal > 1 && <p className="galerij-mobiel-hint">Veeg door alle {aantal} foto’s</p>}
      {open && (
        <div className="lichtbak" role="dialog" aria-modal="true" aria-label={`Foto's van ${titel}`} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <button type="button" className="lichtbak-sluit" onClick={() => setOpen(false)} aria-label="Sluiten" autoFocus>
            <IconClose />
          </button>
          <div className="lichtbak-foto" onPointerDown={neer} onPointerUp={op}>
            <Foto src={fotos[actief]} alt={`${titel}, foto ${actief + 1}`} />
          </div>
          {aantal > 1 && (
            <>
              <button type="button" className="lichtbak-pijl links" onClick={() => ga(actief - 1)} aria-label="Vorige foto">
                <IconLeft />
              </button>
              <button type="button" className="lichtbak-pijl rechts" onClick={() => ga(actief + 1)} aria-label="Volgende foto">
                <IconRight />
              </button>
              <span className="lichtbak-teller">
                {actief + 1} / {aantal}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}

