'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Stripes from './Stripes';
import Foto from './Foto';
import Magneet from './Magneet';
import Blokken from './Blokken';
import { IconArrow, IconLeft, IconRight } from './icons';
import { site } from '@/data/site';
import { prijs, specs } from '@/lib/format';

const DUUR = 5500;

export default function Hero({ slides = [] }) {
  const sectie = useRef(null);
  const beeld = useRef(null);
  const [actief, setActief] = useState(0);
  const [pauze, setPauze] = useState(false);
  const aantal = slides.length;

  const ga = useCallback((i) => setActief(((i % aantal) + aantal) % aantal), [aantal]);

  // Niet steeds met dezelfde auto beginnen: eerste bezoek willekeurig, daarna steeds de volgende.
  useEffect(() => {
    if (aantal < 2) return;
    let start;
    try {
      const vorige = sessionStorage.getItem('mazel-hero');
      start = vorige == null ? Math.floor(Math.random() * aantal) : (Number(vorige) + 1) % aantal;
    } catch {
      start = Math.floor(Math.random() * aantal);
    }
    if (start) setActief(start);
  }, [aantal]);
  useEffect(() => {
    try {
      sessionStorage.setItem('mazel-hero', String(actief));
    } catch {}
  }, [actief]);

  // Automatisch doorschuiven
  useEffect(() => {
    if (aantal < 2 || pauze) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => ga(actief + 1), DUUR);
    return () => clearTimeout(t);
  }, [actief, pauze, aantal, ga]);

  // 3D-kanteling op de muis + parallax bij scrollen
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const s = sectie.current;
    const b = beeld.current;
    let raf;
    const muis = (e) => {
      const r = s.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      b.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
      b.style.setProperty('--ry', `${(px * 8).toFixed(2)}deg`);
      b.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
      b.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
    };
    const reset = () => {
      b.style.setProperty('--rx', '0deg');
      b.style.setProperty('--ry', '0deg');
    };
    const scroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 1000);
        s.style.setProperty('--sy', `${(y * 0.14).toFixed(1)}px`);
        s.style.setProperty('--ty', `${(y * -0.07).toFixed(1)}px`);
      });
    };
    s.addEventListener('mousemove', muis);
    s.addEventListener('mouseleave', reset);
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      s.removeEventListener('mousemove', muis);
      s.removeEventListener('mouseleave', reset);
      window.removeEventListener('scroll', scroll);
    };
  }, []);

  // Swipen op mobiel
  const startX = useRef(null);
  const touchStart = (e) => (startX.current = e.touches[0].clientX);
  const touchEnd = (e) => {
    if (startX.current == null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) ga(actief + (dx < 0 ? 1 : -1));
    startX.current = null;
  };

  const huidige = slides[actief];

  return (
    <section id="top" className="hero" ref={sectie}>
      <Blokken />
      <div className="snelheidslijnen" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="wrap hero-in-wrap">
        <div className="hero-tekst">
          <h1 className="hero-kop">
            <span className="regel"><span style={{ '--d': '0.05s' }}>Occasions</span></span>
            <span className="regel"><span className="rood" style={{ '--d': '0.15s' }}>in Zaandam</span></span>
          </h1>
          <p className="intro hero-in" style={{ '--d': '0.5s' }}>
            Mazel Automotives verkoopt, importeert en koopt occasions. Bekijk onze voorraad, vraag een import aan of laat je huidige
            auto taxeren.
          </p>
          <div className="knoppen hero-in" style={{ '--d': '0.6s' }}>
            <Magneet>
              <Link href="/voorraad/" className="knop knop-rood knop-groot">
                Bekijk de voorraad <IconArrow />
              </Link>
            </Magneet>
            <Magneet>
              <Link href="/inruilen/" className="knop knop-glas knop-groot">
                Auto inruilen
              </Link>
            </Magneet>
          </div>
          <p className="hero-contact hero-in" style={{ '--d': '0.7s' }}>
             Bel of app: <a href={site.telefoonLink}>{site.telefoon}</a>
          </p>
          {site.beoordelingen?.length > 0 && (
            <div className="mp-badges hero-in" style={{ '--d': '0.8s' }}>
              {site.beoordelingen.map((b) => (
                <a key={b.naam} href={b.url} className="mp-badge" target="_blank" rel="noopener">
                  <span className="mp-sterren" aria-hidden="true">★</span>
                  <strong>{b.score}</strong> op {b.naam} · {b.aantal} reviews
                </a>
              ))}
            </div>
          )}
        </div>

        <div
          className="hero-beeld-wrap hero-in"
          style={{ '--d': '0.3s' }}
          onMouseEnter={() => setPauze(true)}
          onMouseLeave={() => setPauze(false)}
        >
          <div
            className="hero-beeld"
            ref={beeld}
            onTouchStart={touchStart}
            onTouchEnd={touchEnd}
            aria-roledescription="carrousel"
            aria-label="Uitgelichte auto's"
          >
            {slides.length ? (
              slides.map((s, i) => (
                <div className={`slide${i === actief ? ' actief' : ''}`} key={s.slug} aria-hidden={i !== actief}>
                  <Foto src={s.fotos?.[0]} alt={`${s.merk} ${s.model}`} className="slide-foto" teken sizes="(max-width: 960px) 100vw, 55vw" {...(i === 0 ? { fetchPriority: 'high' } : { loading: 'lazy' })} />
                </div>
              ))
            ) : (
              <div className="slide actief">
                <Foto className="slide-foto" teken />
              </div>
            )}
            <div className="hero-glans" aria-hidden="true" />
            <Stripes className="hero-hoek" />

            {huidige && (
              <Link href={`/voorraad/${huidige.slug}/`} className="slide-info glas" key={huidige.slug} data-cursor="Bekijk">
                <span className="slide-merk">{huidige.merk}</span>
                <span className="slide-titel kop">{huidige.model}</span>
                <span className="slide-sub">{huidige.ondertitel || specs(huidige, 3)}</span>
                <span className="slide-prijs">{prijs(huidige.prijs)}</span>
              </Link>
            )}

            {aantal > 1 && (
              <div className="slide-bediening">
                <div className="slide-balkjes">
                  {slides.map((s, i) => (
                    <button
                      key={s.slug}
                      type="button"
                      className={`balkje${i === actief ? ' actief' : ''}${i < actief ? ' gehad' : ''}${pauze ? ' pauze' : ''}`}
                      style={{ '--duur': `${DUUR}ms` }}
                      onClick={() => ga(i)}
                      aria-label={`Toon ${s.merk} ${s.model}`}
                      aria-current={i === actief}
                    >
                      <span />
                    </button>
                  ))}
                </div>
                <div className="pijlen klein">
                  <button type="button" className="pijl" onClick={() => ga(actief - 1)} aria-label="Vorige auto">
                    <IconLeft />
                  </button>
                  <button type="button" className="pijl" onClick={() => ga(actief + 1)} aria-label="Volgende auto">
                    <IconRight />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

    </section>
  );
}
