'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
import Magneet from './Magneet';
import { IconArrow } from './icons';
import { site } from '@/data/site';
import Formcheck from './Formcheck';

// Formulier in stappen. Alle velden blijven in één <form>, zodat alles in één keer wordt verstuurd.
export default function Wizard({ type, stappen, knopTekst = 'Versturen', className = '' }) {
  const form = useRef(null);
  const venster = useRef(null);
  const eersteRender = useRef(true);
  const [stap, setStap] = useState(0);
  const [fout, setFout] = useState('');
  const [bezig, setBezig] = useState(false);
  const [serverFout, setServerFout] = useState(false);
  const laatste = stappen.length - 1;

  useEffect(() => {
    setServerFout(new URLSearchParams(window.location.search).has('fout'));
  }, []);

  useEffect(() => {
    if (eersteRender.current) {
      eersteRender.current = false;
      return;
    }
    const veld = form.current.querySelector(`[data-stap="${stap}"] input:not([type=hidden]), [data-stap="${stap}"] textarea, [data-stap="${stap}"] select`);
    veld?.focus({ preventScroll: true });
  }, [stap]);

  // Het venster krijgt de hoogte van de actieve stap (en groeit mee als er iets verschijnt).
  useIsoLayoutEffect(() => {
    const v = venster.current;
    const paneel = v?.querySelector(`[data-stap="${stap}"]`);
    if (!paneel) return;
    const zet = () => (v.style.height = `${paneel.offsetHeight}px`);
    zet();
    const ro = new ResizeObserver(zet);
    ro.observe(paneel);
    return () => ro.disconnect();
  }, [stap]);

  const check = (i) => (stappen[i].check ? stappen[i].check(form.current.elements) : '');

  const volgende = () => {
    const f = check(stap);
    setFout(f);
    if (!f) setStap((s) => Math.min(laatste, s + 1));
  };

  const verstuur = (e) => {
    for (let i = 0; i < stappen.length; i++) {
      const f = check(i);
      if (f) {
        e.preventDefault();
        setStap(i);
        setFout(f);
        return;
      }
    }
    setBezig(true);
  };

  const toets = (e) => {
    if (e.key === 'Enter' && stap < laatste && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      volgende();
    }
  };

  return (
    <form
      ref={form}
      action="/api/aanvraag.php"
      method="post"
      className={`wizard glas ${className}`}
      onSubmit={verstuur}
      onKeyDown={toets}
      noValidate
    >
      <input type="hidden" name="type" value={type} />
      <Formcheck />
      <div className="wizard-kop">
        <ol className="wizard-stappen">
          {stappen.map((s, i) => (
            <li key={s.titel}>
              <button
                type="button"
                className={`wizard-stap${i === stap ? ' actief' : ''}${i < stap ? ' klaar' : ''}`}
                onClick={() => i < stap && (setFout(''), setStap(i))}
                disabled={i > stap}
                aria-current={i === stap ? 'step' : undefined}
              >
                <span className="wizard-nr">{String(i + 1).padStart(2, '0')}</span>
                <span className="wizard-titel">{s.titel}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="wizard-balk" aria-hidden="true">
          <span style={{ transform: `scaleX(${(stap + 1) / stappen.length})` }} />
        </div>
      </div>

      {serverFout && (
        <p className="melding" role="alert">
          Er ging iets mis bij het versturen. Probeer het opnieuw, of bel of app ons op {site.telefoon}.
        </p>
      )}

      <div className="wizard-venster" ref={venster}>
        <div className="wizard-rail" style={{ transform: `translateX(-${stap * 100}%)` }}>
          {stappen.map((s, i) => (
            <fieldset className="wizard-paneel" data-stap={i} key={s.titel} inert={i !== stap} aria-hidden={i !== stap}>
              <legend className="sr-only">{s.titel}</legend>
              {s.inhoud}
            </fieldset>
          ))}
        </div>
      </div>

      <div className="honing" aria-hidden="true">
        <label>
          Laat dit veld leeg
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fout && (
        <p className="melding" role="alert">
          {fout}
        </p>
      )}

      <div className="wizard-acties">
        {stap > 0 ? (
          <button
            type="button"
            className="knop knop-glas"
            onClick={() => {
              setFout('');
              setStap((s) => s - 1);
            }}
          >
            Terug
          </button>
        ) : (
          <span />
        )}
        <Magneet>
          {stap < laatste ? (
            <button type="button" className="knop knop-rood knop-groot" onClick={volgende}>
              Volgende <IconArrow />
            </button>
          ) : (
            <button type="submit" className="knop knop-rood knop-groot" disabled={bezig}>
              {bezig ? 'Versturen…' : knopTekst} <IconArrow />
            </button>
          )}
        </Magneet>
      </div>
      <p className="privacy-noot">We gebruiken je gegevens alleen om contact met je op te nemen over je aanvraag.</p>
    </form>
  );
}

// Hulpjes voor de controles per stap
export const waarde = (el, naam) => (el.namedItem(naam)?.value || '').trim();
export const telefoonOk = (t) => t.replace(/\D/g, '').length >= 10;
export const emailOk = (e) => !e || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
