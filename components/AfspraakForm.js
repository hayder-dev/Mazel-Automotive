'use client';
import { useEffect, useRef, useState } from 'react';
import { Veld, Tekstvak, Lijst, Keuze } from './Velden';
import Formcheck from './Formcheck';
import { IconArrow } from './icons';
import { site } from '@/data/site';

const TIJDEN = [
  ['Ochtend (09:00–12:00)', 'Ochtend (9–12 uur)'],
  ['Middag (12:00–17:00)', 'Middag (12–17 uur)'],
  ['Maakt niet uit', 'Maakt niet uit'],
];

// "Plan een bezichtiging of proefrit" op de pagina van een auto.
export default function AfspraakForm({ auto, titel, soort = 'auto' }) {
  const [open, setOpen] = useState(false);
  const [fout, setFout] = useState('');
  const [bezig, setBezig] = useState(false);
  const [serverFout, setServerFout] = useState(false);
  const [min, setMin] = useState('');
  const [weekend, setWeekend] = useState(false);
  const formRef = useRef(null);
  const bezoekGevraagd = useRef(false);

  useEffect(() => {
    const morgen = new Date(Date.now() + 864e5);
    setMin(morgen.toISOString().slice(0, 10));
    if (new URLSearchParams(window.location.search).has('fout')) {
      setServerFout(true);
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    const openVanafContactbalk = (event) => {
      if (event.detail?.auto !== auto) return;
      bezoekGevraagd.current = true;
      setOpen(true);
      // Ook een reeds geopend formulier moet vanaf de contactbalk weer bereikbaar zijn.
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        formRef.current.focus({ preventScroll: true });
        bezoekGevraagd.current = false;
      }
    };
    window.addEventListener('mazel:afspraak-openen', openVanafContactbalk);
    return () => window.removeEventListener('mazel:afspraak-openen', openVanafContactbalk);
  }, [auto]);

  useEffect(() => {
    if (!open || !bezoekGevraagd.current || !formRef.current) return;
    bezoekGevraagd.current = false;
    formRef.current.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    formRef.current.focus({ preventScroll: true });
  }, [open]);

  const verstuur = (e) => {
    const el = e.currentTarget.elements;
    const v = (n) => (el.namedItem(n)?.value || '').trim();
    let f = '';
    if (!v('datum')) f = 'Kies een voorkeursdatum.';
    else if (!v('naam')) f = 'Vul je naam in.';
    else if (v('telefoon').replace(/\D/g, '').length < 10) f = 'Vul je telefoonnummer in, zodat we de afspraak kunnen bevestigen.';
    if (f) {
      e.preventDefault();
      setFout(f);
      return;
    }
    setBezig(true);
  };

  if (!open) {
    return (
      <button type="button" className="knop knop-glas knop-groot knop-vol afspraak-open" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
        Plan bezichtiging of proefrit
      </button>
    );
  }

  return (
    <form ref={formRef} action="/api/aanvraag.php" method="post" className="afspraak-form" aria-label={`Bezichtiging aanvragen voor ${titel}`} tabIndex={-1} onSubmit={verstuur} noValidate>
      <input type="hidden" name="type" value="afspraak" />
      <input type="hidden" name="auto" value={titel} />
      <input type="hidden" name="pagina" value={`/voorraad/${auto}/`} />
      <Formcheck />
      <p className="afspraak-kop kop">Plan je bezoek</p>
      {serverFout && (
        <p className="melding" role="alert">
          Er ging iets mis bij het versturen. Probeer het opnieuw, of bel of app ons op {site.telefoon}.
        </p>
      )}
      <Keuze label="Wat wil je doen?" name="soort" opties={['Bezichtiging', 'Proefrit']} standaard="Bezichtiging" />
      <div className="raster">
        <Veld
          label="Voorkeursdatum"
          name="datum"
          type="date"
          min={min || undefined}
          verplicht
          onChange={(e) => {
            const d = new Date(e.target.value).getDay();
            setWeekend(d === 0 || d === 6);
          }}
        />
        <Lijst label="Voorkeurstijd" name="tijd" opties={TIJDEN} />
      </div>
      {weekend && <p className="afspraak-noot">In het weekend werken we op afspraak. We bellen je om een tijd af te stemmen.</p>}
      <div className="raster">
        <Veld className="vol" label="Naam" name="naam" autoComplete="name" verplicht />
        <Veld label="Telefoonnummer" name="telefoon" type="tel" autoComplete="tel" verplicht />
        <Veld label="E-mailadres" name="email" type="email" autoComplete="email" optioneel />
        <Tekstvak className="vol" label="Opmerking" name="opmerking" optioneel rows={3} placeholder={`Bijvoorbeeld: ik wil mijn huidige ${soort} meenemen voor inruil.`} />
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
      <button type="submit" className="knop knop-rood knop-groot knop-vol" disabled={bezig}>
        {bezig ? 'Versturen…' : 'Verstuur afspraakverzoek'} <IconArrow />
      </button>
      <p className="afspraak-noot">We bevestigen de afspraak telefonisch of via WhatsApp.</p>
    </form>
  );
}

