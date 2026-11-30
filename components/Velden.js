'use client';
import { useEffect, useState } from 'react';
import Stripes from './Stripes';
import { IconChevron } from './icons';
import { formatKenteken, kaal, zoekRdw } from '@/lib/kenteken';
import { getal } from '@/lib/format';

export function Veld({ label, name, verplicht = false, optioneel = false, className = '', ...rest }) {
  return (
    <label className={`veld-label ${className}`}>
      <span>
        {label}
        {verplicht && <em aria-hidden="true"> *</em>}
        {optioneel && <i> (optioneel)</i>}
      </span>
      <input className="veld" name={name} aria-required={verplicht || undefined} {...rest} />
    </label>
  );
}

export function Tekstvak({ label, name, optioneel = false, className = '', ...rest }) {
  return (
    <label className={`veld-label ${className}`}>
      <span>
        {label}
        {optioneel && <i> (optioneel)</i>}
      </span>
      <textarea className="veld tekstvak" name={name} rows={4} {...rest} />
    </label>
  );
}

export function Lijst({ label, name, opties, standaard = '', className = '' }) {
  return (
    <label className={`veld-label ${className}`}>
      <span>{label}</span>
      <span className="select-wrap">
        <select className="veld" name={name} defaultValue={standaard}>
          {opties.map((o) => {
            const [w, t] = Array.isArray(o) ? o : [o, o];
            return (
              <option key={w} value={w}>
                {t}
              </option>
            );
          })}
        </select>
        <IconChevron />
      </span>
    </label>
  );
}

// Keuzerondjes als knoppen ("chips")
export function Keuze({ label, name, opties, standaard, className = '' }) {
  return (
    <fieldset className={`keuze ${className}`}>
      <legend>{label}</legend>
      <div className="chips">
        {opties.map((o) => (
          <label className="chip" key={o}>
            <input type="radio" name={name} value={o} defaultChecked={o === standaard} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Getal met duizendtallen-puntjes, bijv. 85.000
export function GetalVeld({ label, name, voorvoegsel, achtervoegsel, verplicht, className = '', ...rest }) {
  const [waarde, setWaarde] = useState('');
  return (
    <label className={`veld-label ${className}`}>
      <span>
        {label}
        {verplicht && <em aria-hidden="true"> *</em>}
      </span>
      <span className={`veld-groep${voorvoegsel ? ' met-voor' : ''}${achtervoegsel ? ' met-na' : ''}`}>
        {voorvoegsel && <b aria-hidden="true">{voorvoegsel}</b>}
        <input
          className="veld"
          name={name}
          inputMode="numeric"
          autoComplete="off"
          value={waarde}
          aria-required={verplicht || undefined}
          onChange={(e) => {
            const cijfers = e.target.value.replace(/\D/g, '').slice(0, 9);
            setWaarde(cijfers ? getal(Number(cijfers)) : '');
          }}
          {...rest}
        />
        {achtervoegsel && <b aria-hidden="true">{achtervoegsel}</b>}
      </span>
    </label>
  );
}

// Nederlandse kentekenplaat + automatische opzoeking bij de RDW
export function KentekenVeld({ uitUrl = false }) {
  const [kenteken, setKenteken] = useState('');
  const [rdw, setRdw] = useState({ status: 'leeg' });

  useEffect(() => {
    if (!uitUrl) return;
    const k = new URLSearchParams(window.location.search).get('kenteken');
    if (k) setKenteken(formatKenteken(k));
  }, [uitUrl]);

  useEffect(() => {
    if (kaal(kenteken).length !== 6) {
      setRdw({ status: 'leeg' });
      return;
    }
    const ac = new AbortController();
    setRdw({ status: 'laden' });
    const t = setTimeout(() => {
      zoekRdw(kenteken, ac.signal)
        .then((r) => setRdw(r ? { status: 'ok', ...r } : { status: 'onbekend' }))
        .catch((e) => e.name !== 'AbortError' && setRdw({ status: 'onbekend' }));
    }, 300);
    return () => {
      clearTimeout(t);
      ac.abort();
    };
  }, [kenteken]);

  const gevonden = rdw.status === 'ok' ? [rdw.merk, rdw.model, rdw.jaar, rdw.kleur].filter(Boolean).join(' · ') : '';

  return (
    <div className="kenteken-blok">
      <label className="veld-label" htmlFor="kenteken">
        <span>
          Kenteken<em aria-hidden="true"> *</em>
        </span>
      </label>
      <div className="plaat">
        <span className="plaat-nl" aria-hidden="true">
          <span className="plaat-sterren" />
          NL
        </span>
        <input
          id="kenteken"
          name="kenteken"
          value={kenteken}
          onChange={(e) => setKenteken(formatKenteken(e.target.value))}
          placeholder="XX-123-X"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={8}
          aria-required="true"
          aria-describedby="rdw-status"
        />
      </div>
      <p className="rdw" id="rdw-status" aria-live="polite">
        {rdw.status === 'laden' && <span className="rdw-laden">Auto opzoeken bij de RDW…</span>}
        {rdw.status === 'ok' && (
          <span className="rdw-ok">
            <Stripes className="rdw-stripes" />
            {gevonden}
          </span>
        )}
        {rdw.status === 'onbekend' && <span className="rdw-niets">Niet automatisch gevonden. Geen probleem, wij kijken hem zelf na.</span>}
        {rdw.status === 'leeg' && <span className="rdw-tip">We zoeken merk, model en bouwjaar automatisch op.</span>}
      </p>
      <input type="hidden" name="rdw" value={gevonden} />
    </div>
  );
}
