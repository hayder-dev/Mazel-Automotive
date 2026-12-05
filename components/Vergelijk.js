'use client';
import { useEffect, useRef, useState } from 'react';
import Foto from './Foto';
import { teKoop } from '@/data/autos';
import { kmVan, prijs, titel } from '@/lib/format';

const sleutel = 'mazel-vergelijk-v1';
const gebeurtenis = 'mazel:vergelijk-wijzig';
const aanbod = teKoop.filter((a) => !a.soort || a.soort === 'auto');
const geldig = (lijst) => Array.isArray(lijst) ? [...new Set(lijst)].filter((slug) => aanbod.some((a) => a.slug === slug)).slice(0, 3) : [];
function lees() {
  try { return geldig(JSON.parse(sessionStorage.getItem(sleutel) || '[]')); } catch { return []; }
}
function bewaar(lijst) {
  const slugs = geldig(lijst);
  try { sessionStorage.setItem(sleutel, JSON.stringify(slugs)); } catch { /* Werkt ook zonder browseropslag. */ }
  window.dispatchEvent(new CustomEvent(gebeurtenis, { detail: slugs }));
}
function useSelectie() {
  const [slugs, setSlugs] = useState([]);
  useEffect(() => {
    setSlugs(lees());
    const wijzig = (e) => setSlugs(geldig(e.detail));
    window.addEventListener(gebeurtenis, wijzig);
    return () => window.removeEventListener(gebeurtenis, wijzig);
  }, []);
  return slugs;
}

export function VergelijkKnop({ auto }) {
  const slugs = useSelectie();
  const gekozen = slugs.includes(auto.slug);
  const vol = slugs.length >= 3 && !gekozen;
  const naam = [titel(auto), auto.kleur, auto.bouwjaar, kmVan(auto)].filter(Boolean).join(' · ');
  return <label className={`vergelijk-keuze${gekozen ? ' gekozen' : ''}${vol ? ' vol' : ''}`}>
    <input type="checkbox" checked={gekozen} disabled={vol} onChange={() => bewaar(gekozen ? slugs.filter((s) => s !== auto.slug) : [...slugs, auto.slug])} aria-label={`Vergelijk ${naam}`} />
    <span>{gekozen ? 'Toegevoegd aan vergelijking' : vol ? 'Maximaal 3 auto’s geselecteerd' : 'Vergelijk deze auto'}</span>
  </label>;
}

export default function Vergelijk() {
  const slugs = useSelectie();
  const dialog = useRef(null);
  const [verschillen, setVerschillen] = useState(false);
  const selectie = slugs.map((slug) => aanbod.find((a) => a.slug === slug)).filter(Boolean);
  const rijen = [
    ['Prijs', (a) => prijs(a.prijs)], ['Bouwjaar', (a) => a.bouwjaar || 'Niet opgegeven'],
    ['Kilometerstand', (a) => kmVan(a) || 'Niet opgegeven'], ['Kleur', (a) => a.kleur || 'Niet opgegeven'],
    ['Brandstof', (a) => a.brandstof || 'Niet opgegeven'], ['Transmissie', (a) => a.transmissie || 'Niet opgegeven'],
    ['Vermogen', (a) => a.vermogen ? `${a.vermogen} pk` : 'Niet opgegeven'],
    ['Beschikbaarheid', (a) => a.opBestelling ? 'Op bestelling' : 'Direct leverbaar'],
  ].map(([label, waarde]) => [label, selectie.map(waarde)]);
  const getoond = rijen.filter(([, waarden]) => !verschillen || new Set(waarden).size > 1);

  useEffect(() => {
    document.body.classList.toggle('met-vergelijkbalk', slugs.length > 0);
    if (slugs.length < 2 && dialog.current?.open) dialog.current.close();
    return () => document.body.classList.remove('met-vergelijkbalk');
  }, [slugs]);
  useEffect(() => () => document.documentElement.classList.remove('vergelijk-open'), []);
  const open = () => { setVerschillen(false); dialog.current.showModal(); document.documentElement.classList.add('vergelijk-open'); };
  const verwijder = (slug) => bewaar(slugs.filter((s) => s !== slug));

  return <>
    {!!selectie.length && <aside className="vergelijk-balk" aria-label="Geselecteerde auto’s">
      <div className="vergelijk-selectie" role="status"><strong>{selectie.length} van 3 geselecteerd</strong><span>{selectie.length < 2 ? 'Kies nog een auto om te vergelijken' : 'Bekijk de verschillen naast elkaar'}</span></div>
      <div className="vergelijk-miniaturen">{selectie.map((a) => <button key={a.slug} type="button" onClick={() => verwijder(a.slug)} aria-label={`Verwijder ${titel(a)} ${a.kleur || ''} ${kmVan(a)} uit vergelijking`}><Foto src={a.fotos?.[0]} alt="" /><span aria-hidden="true">×</span></button>)}</div>
      <button type="button" className="knop knop-rood" onClick={open} disabled={selectie.length < 2}>Vergelijk ({selectie.length})</button>
      <button type="button" className="vergelijk-wis" onClick={() => bewaar([])}>Wis selectie</button>
    </aside>}
    <dialog ref={dialog} className="vergelijk-dialoog" aria-labelledby="vergelijk-titel" onClose={() => document.documentElement.classList.remove('vergelijk-open')}>
      <div className="vergelijk-kop"><div><p className="eyebrow">Jouw selectie</p><h2 className="kop" id="vergelijk-titel">Auto’s vergelijken</h2></div><button autoFocus type="button" className="knop knop-glas" onClick={() => dialog.current.close()}>Sluiten ×</button></div>
      <label className="vergelijk-verschillen"><input type="checkbox" checked={verschillen} onChange={(e) => setVerschillen(e.target.checked)} /> Toon alleen verschillen in de kerngegevens</label>
      <p className="vergelijk-veeg">Veeg opzij voor alle auto’s en gegevens.</p>
      <div className="vergelijk-scroll" role="region" aria-label="Vergelijkingstabel, horizontaal te scrollen" tabIndex={0}>
        <table className="vergelijk-tabel">
          <caption className="sr-only">Prijs, specificaties en opties van de geselecteerde auto’s</caption>
          <thead><tr><th scope="col">Jouw auto’s</th>{selectie.map((a) => <th scope="col" key={a.slug}><Foto src={a.fotos?.[0]} alt={`${titel(a)} ${a.kleur || ''}`} loading="lazy" sizes="240px" /><a className="vergelijk-autonaam" href={`/voorraad/${a.slug}/`}>{titel(a)}</a><span className="vergelijk-uitvoering">{[a.kleur, a.bouwjaar, kmVan(a)].filter(Boolean).join(' · ')}</span><button type="button" className="vergelijk-verwijder" onClick={() => verwijder(a.slug)} aria-label={`Verwijder ${titel(a)} ${a.kleur || ''} ${kmVan(a)} uit vergelijking`}>Verwijderen</button></th>)}</tr></thead>
          <tbody>{getoond.map(([label, waarden]) => <tr key={label}><th scope="row">{label}</th>{waarden.map((waarde, i) => <td key={selectie[i].slug}>{waarde}</td>)}</tr>)}
            {!getoond.length && <tr><td colSpan={selectie.length + 1}>Geen verschillen in de opgegeven kerngegevens.</td></tr>}
            <tr><th scope="row">Opgegeven opties</th>{selectie.map((a) => <td key={a.slug}>{a.opties?.length ? <ul>{a.opties.map((o) => <li key={o}>{o}</li>)}</ul> : 'Geen opties opgegeven'}</td>)}</tr>
            <tr><th scope="row">Meer weten?</th>{selectie.map((a) => <td key={a.slug}><a className="knop knop-rood" href={`/voorraad/${a.slug}/`}>Bekijk auto →</a></td>)}</tr>
          </tbody>
        </table>
      </div>
    </dialog>
  </>;
}
