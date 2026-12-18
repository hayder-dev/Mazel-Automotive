'use client';
import { useEffect, useState } from 'react';
import Magneet from './Magneet';
import { Veld, Tekstvak } from './Velden';
import { IconArrow } from './icons';
import { site } from '@/data/site';
import Formcheck from './Formcheck';

export default function ContactForm() {
  const [fout, setFout] = useState('');
  const [bezig, setBezig] = useState(false);
  const [serverFout, setServerFout] = useState(false);
  useEffect(() => setServerFout(new URLSearchParams(window.location.search).has('fout')), []);

  const verstuur = (e) => {
    const el = e.currentTarget.elements;
    const v = (n) => (el.namedItem(n)?.value || '').trim();
    let f = '';
    if (!v('naam')) f = 'Vul je naam in.';
    else if (v('telefoon').replace(/\D/g, '').length < 10 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')))
      f = 'Vul een telefoonnummer of e-mailadres in, zodat we je kunnen bereiken.';
    else if (!v('bericht')) f = 'Schrijf even waar we je mee kunnen helpen.';
    if (f) {
      e.preventDefault();
      setFout(f);
      return;
    }
    setBezig(true);
  };

  return (
    <form action="/api/aanvraag.php" method="post" className="contact-form glas" onSubmit={verstuur} noValidate>
      <input type="hidden" name="type" value="contact" />
      <Formcheck />
      {serverFout && (
        <p className="melding" role="alert">
          Er ging iets mis bij het versturen. Probeer het opnieuw, of bel of app ons op {site.telefoon}.
        </p>
      )}
      <div className="raster">
        <Veld className="vol" label="Naam" name="naam" autoComplete="name" verplicht />
        <Veld label="Telefoonnummer" name="telefoon" type="tel" autoComplete="tel" />
        <Veld label="E-mailadres" name="email" type="email" autoComplete="email" />
        <Tekstvak className="vol" label="Bericht" name="bericht" placeholder="Waar kunnen we je mee helpen?" />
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
        <span className="privacy-noot">We reageren zo snel mogelijk.</span>
        <Magneet>
          <button type="submit" className="knop knop-rood knop-groot" disabled={bezig}>
            {bezig ? 'Versturen…' : 'Verstuur bericht'} <IconArrow />
          </button>
        </Magneet>
      </div>
    </form>
  );
}
