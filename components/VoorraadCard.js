'use client';
import Link from 'next/link';
import Foto from './Foto';
import { IconArrow } from './icons';
import { VergelijkKnop } from './Vergelijk';
import { kmVan, prijs, titel } from '@/lib/format';

export default function VoorraadCard({ auto }) {
  const naam = [titel(auto), auto.kleur, auto.bouwjaar, kmVan(auto)].filter(Boolean).join(' · ');
  const gegevens = [
    ['Bouwjaar', auto.bouwjaar], ['Kilometerstand', kmVan(auto)],
    ['Brandstof', auto.brandstof], ['Transmissie', auto.transmissie],
  ].filter(([, waarde]) => waarde);
  return (
    <article className="voorraad-kaart glas">
      <Link href={`/voorraad/${auto.slug}/`} className="voorraad-foto" aria-label={`Bekijk ${naam}`}>
        <Foto src={auto.fotos?.[0]} alt={naam} loading="lazy" sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 40vw" />
        <span className={`voorraad-status${auto.opBestelling ? ' op-bestelling' : ''}`}>{auto.opBestelling ? 'Op bestelling' : 'Direct leverbaar'}</span>
        {!!auto.fotos?.length && <span className="voorraad-fototeller">{auto.fotos.length} foto’s</span>}
      </Link>
      <div className="voorraad-kaart-inhoud">
        <p className="voorraad-merk">{auto.merk}{auto.uitgelicht && <span>Uitgelicht</span>}</p>
        <h3 className="kop"><Link href={`/voorraad/${auto.slug}/`}>{auto.model}</Link></h3>
        {auto.kleur && <p className="voorraad-kleur">{auto.kleur}</p>}
        {!!gegevens.length && <dl className="voorraad-gegevens">{gegevens.map(([label, waarde]) => <div key={label}><dt>{label}</dt><dd>{waarde}</dd></div>)}</dl>}
        {!!auto.opties?.length && <ul className="voorraad-highlights" aria-label="Uitgelichte opties">{auto.opties.slice(0, 3).map((optie) => <li key={optie}>{optie}</li>)}</ul>}
        <div className="voorraad-kaart-onder">
          <strong className="kop voorraad-prijs">{prijs(auto.prijs)}</strong>
          <Link className="voorraad-bekijk" href={`/voorraad/${auto.slug}/`} aria-label={`Bekijk ${naam}`}>Bekijk <IconArrow /></Link>
        </div>
        {(!auto.soort || auto.soort === 'auto') && <VergelijkKnop auto={auto} />}
      </div>
    </article>
  );
}
