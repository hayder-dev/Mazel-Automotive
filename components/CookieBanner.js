'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const SLEUTEL = 'mazel-cookies';
const VERSIE = 1;
const GELDIG = 365 * 24 * 60 * 60 * 1000; // na een jaar vragen we opnieuw

function lees() {
  try {
    const k = JSON.parse(localStorage.getItem(SLEUTEL) || 'null');
    if (k && k.v === VERSIE && Date.now() - k.datum < GELDIG) return k;
  } catch {}
  return null;
}

// Andere scripts (bijv. statistieken) kunnen luisteren naar 'mazel:toestemming'
// en window.mazelCookies lezen voordat ze iets laden.
function deel(k) {
  window.mazelCookies = k;
  window.dispatchEvent(new CustomEvent('mazel:toestemming', { detail: k }));
}

export function openCookieInstellingen() {
  window.dispatchEvent(new Event('mazel:cookies-openen'));
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [statistiek, setStatistiek] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const k = lees();
    let t;
    if (k) {
      deel(k);
      setStatistiek(k.statistiek);
      setMarketing(k.marketing);
    } else {
      t = setTimeout(() => setOpen(true), 1400);
    }
    const heropen = () => {
      const h = lees();
      setStatistiek(!!h?.statistiek);
      setMarketing(!!h?.marketing);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener('mazel:cookies-openen', heropen);
    return () => {
      clearTimeout(t);
      window.removeEventListener('mazel:cookies-openen', heropen);
    };
  }, []);

  const bewaar = (s, m) => {
    const k = { v: VERSIE, datum: Date.now(), noodzakelijk: true, statistiek: s, marketing: m };
    try {
      localStorage.setItem(SLEUTEL, JSON.stringify(k));
    } catch {}
    deel(k);
    setOpen(false);
    setDetails(false);
  };

  if (!open) return null;

  return (
    <div className="cookie glas" role="dialog" aria-modal="false" aria-labelledby="cookie-kop" aria-describedby="cookie-tekst">
      <div className="cookie-kop">
        <span className="cookie-icoon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a3 3 0 0 0 3.8 3.8 3 3 0 0 0 4.2 4.2c.6.6 1.2 1.2 1.8 1.8Z" />
            <circle cx="8.5" cy="10.5" r="1" fill="currentColor" />
            <circle cx="12" cy="15.5" r="1" fill="currentColor" />
            <circle cx="16" cy="13" r="0.8" fill="currentColor" />
          </svg>
        </span>
        <h2 id="cookie-kop" className="kop">Cookies</h2>
      </div>
      <p id="cookie-tekst">
        We gebruiken alleen functionele cookies om de site goed te laten werken. Statistiek- of marketingcookies plaatsen we
        alleen als je daar toestemming voor geeft. Lees meer in onze <Link href="/privacy/">privacy- en cookieverklaring</Link>.
      </p>

      {details && (
        <div className="cookie-keuzes">
          <Keuze titel="Noodzakelijk" tekst="Nodig om de site te laten werken en je keuze te onthouden." aan vast />
          <Keuze titel="Statistieken" tekst="Anoniem meten hoe de site wordt gebruikt, zodat we hem kunnen verbeteren." aan={statistiek} wissel={() => setStatistiek((x) => !x)} />
          <Keuze titel="Marketing" tekst="Advertenties afstemmen op jouw interesses, ook buiten deze site." aan={marketing} wissel={() => setMarketing((x) => !x)} />
        </div>
      )}

      <div className="cookie-knoppen">
        {details ? (
          <button type="button" className="knop knop-glas knop-klein" onClick={() => bewaar(statistiek, marketing)}>
            Keuze opslaan
          </button>
        ) : (
          <button type="button" className="knop knop-glas knop-klein" onClick={() => setDetails(true)}>
            Instellingen
          </button>
        )}
        <button type="button" className="knop knop-glas knop-klein" onClick={() => bewaar(false, false)}>
          Alleen noodzakelijk
        </button>
        <button type="button" className="knop knop-rood knop-klein" onClick={() => bewaar(true, true)}>
          Alles accepteren
        </button>
      </div>
    </div>
  );
}

function Keuze({ titel, tekst, aan, vast, wissel }) {
  return (
    <label className={`cookie-keuze${vast ? ' vast' : ''}`}>
      <span>
        <strong>{titel}</strong>
        <small>{tekst}</small>
      </span>
      <input type="checkbox" checked={aan} disabled={vast} onChange={wissel} />
      <span className="schakel" aria-hidden="true" />
    </label>
  );
}
