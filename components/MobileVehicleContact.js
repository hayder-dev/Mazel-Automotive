'use client';
import { useEffect } from 'react';
import { site } from '@/data/site';

export default function MobileVehicleContact({ auto, titel, appUrl, afspraak = true }) {
  useEffect(() => {
    document.body.classList.add('met-voertuig-contact');
    return () => document.body.classList.remove('met-voertuig-contact');
  }, []);

  const planBezoek = () => window.dispatchEvent(new CustomEvent('mazel:afspraak-openen', { detail: { auto } }));

  return (
    <nav className={`mobiel-voertuig-contact${afspraak ? '' : ' zonder-afspraak'}`} aria-label={`Contact over de ${titel}`}>
      <a href={site.telefoonLink} className="knop knop-glas" aria-label={`Bel Mazel Automotives over de ${titel}`}>Bel</a>
      <a href={appUrl} target="_blank" rel="noopener" className={`knop ${afspraak ? 'knop-glas' : 'knop-rood'}`} aria-label={`WhatsApp over de ${titel}`}>WhatsApp</a>
      {afspraak && <button type="button" className="knop knop-rood" onClick={planBezoek} aria-label={`Plan een bezichtiging voor de ${titel}`}>Bezichtiging</button>}
    </nav>
  );
}
