'use client';
import { useEffect, useMemo, useState } from 'react';
import VoorraadCard from './VoorraadCard';
import Vergelijk from './Vergelijk';
import { getal } from '@/lib/format';
import { IconChevron } from './icons';

const leeg = { zoek: '', soort: '', merk: '', brandstof: '', tot: '', jaar: '', kilometers: '', sorteer: 'standaard' };
const soorten = [['auto', 'Auto’s'], ['motor', 'Motoren'], ['boot', 'Boten'], ['set', 'Accessoires']];
const sorteringen = [['standaard', 'Uitgelicht'], ['prijs-op', 'Prijs laag – hoog'], ['prijs-af', 'Prijs hoog – laag'], ['km', 'Minste kilometers'], ['jaar', 'Nieuwste bouwjaar']];
function Keuze({ label, waarde, opties, wijzig }) {
  return <label className="filter"><span className="filter-label">{label}</span><span className="select-wrap"><select value={waarde} onChange={(e) => wijzig(e.target.value)}>{opties.map(([w, t]) => <option key={w} value={w}>{t}</option>)}</select><IconChevron /></span></label>;
}
const tekst = (v) => String(v || '').toLocaleLowerCase('nl').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function VoorraadOverzicht({ autos }) {
  const [waarden, setWaarden] = useState(leeg);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const lees = () => {
      const q = new URLSearchParams(window.location.search);
      setWaarden(Object.fromEntries(Object.entries(leeg).map(([k, v]) => [k, q.get(k) || v])));
    };
    lees(); window.addEventListener('popstate', lees);
    return () => window.removeEventListener('popstate', lees);
  }, []);
  const wijzig = (aanpassing) => {
    const nieuw = { ...waarden, ...aanpassing };
    setWaarden(nieuw);
    const q = new URLSearchParams(window.location.search);
    Object.entries(nieuw).forEach(([k, v]) => v && v !== leeg[k] ? q.set(k, v) : q.delete(k));
    window.history.replaceState(null, '', `${window.location.pathname}${q.size ? `?${q}` : ''}${window.location.hash}`);
  };
  const wis = () => wijzig(leeg);
  const merken = [...new Set(autos.map((a) => a.merk))].sort((a, b) => a.localeCompare(b, 'nl'));
  const brandstoffen = [...new Set(autos.map((a) => a.brandstof).filter(Boolean))].sort();
  const jaren = [...new Set(autos.map((a) => a.bouwjaar).filter(Boolean))].sort((a, b) => b - a);
  const actief = Object.keys(leeg).filter((k) => k !== 'sorteer' && waarden[k]);
  const lijst = useMemo(() => {
    const w = waarden;
    let l = autos.filter((a) => (!w.soort || (a.soort || 'auto') === w.soort)
      && (!w.merk || a.merk === w.merk) && (!w.brandstof || a.brandstof === w.brandstof)
      && (!w.tot || (a.prijs != null && a.prijs <= Number(w.tot)))
      && (!w.jaar || (a.bouwjaar != null && a.bouwjaar >= Number(w.jaar)))
      && (!w.kilometers || (!a.kmOpAanvraag && a.km != null && a.km <= Number(w.kilometers)))
      && tekst([a.merk, a.model, a.kleur, a.bouwjaar, a.ondertitel, ...(a.opties || [])].join(' ')).includes(tekst(w.zoek).trim()));
    const oplopend = (f) => [...l].sort((a, b) => (f(a) ?? Infinity) - (f(b) ?? Infinity));
    if (w.sorteer === 'prijs-op') l = oplopend((a) => a.prijs);
    if (w.sorteer === 'prijs-af') l = [...l].sort((a, b) => (b.prijs ?? -1) - (a.prijs ?? -1));
    if (w.sorteer === 'km') l = oplopend((a) => a.kmOpAanvraag ? null : a.km);
    if (w.sorteer === 'jaar') l = [...l].sort((a, b) => (b.bouwjaar ?? 0) - (a.bouwjaar ?? 0));
    return l;
  }, [autos, waarden]);
  const labels = { zoek: `Zoeken: ${waarden.zoek}`, soort: soorten.find(([s]) => s === waarden.soort)?.[1] || waarden.soort, merk: waarden.merk, brandstof: waarden.brandstof, tot: `Tot € ${getal(Number(waarden.tot))}`, jaar: `Vanaf ${waarden.jaar}`, kilometers: `Tot ${getal(Number(waarden.kilometers))} km` };
  return <>
    <div className="voorraad-indeling">
      <aside className={`voorraad-filters glas${open ? ' open' : ''}`} aria-label="Voorraad filteren">
        <button type="button" className="voorraad-filterknop" aria-expanded={open} aria-controls="voorraad-filtervelden" onClick={() => setOpen(!open)}>Filters {actief.length > 0 && `(${actief.length})`} <IconChevron /></button>
        <div id="voorraad-filtervelden" className="voorraad-filtervelden">
          <div className="voorraad-filterkop"><h2 className="kop">Jouw zoekopdracht</h2>{!!actief.length && <button className="filter-wis" type="button" onClick={wis}>Wis filters</button>}</div>
          <label className="filter"><span className="filter-label">Zoek in de voorraad</span><input type="search" value={waarden.zoek} onChange={(e) => wijzig({ zoek: e.target.value })} placeholder="Bijv. Tesla, wit of Autopilot" /></label>
          <Keuze label="Voertuigtype" waarde={waarden.soort} wijzig={(soort) => wijzig({ soort })} opties={[["", 'Alles bekijken'], ...soorten.filter(([s]) => autos.some((a) => (a.soort || 'auto') === s))]} />
          <Keuze label="Merk" waarde={waarden.merk} wijzig={(merk) => wijzig({ merk })} opties={[["", 'Alle merken'], ...merken.map((m) => [m, m])]} />
          <Keuze label="Brandstof" waarde={waarden.brandstof} wijzig={(brandstof) => wijzig({ brandstof })} opties={[["", 'Alle brandstoffen'], ...brandstoffen.map((b) => [b, b])]} />
          <Keuze label="Max. prijs" waarde={waarden.tot} wijzig={(tot) => wijzig({ tot })} opties={[["", 'Geen maximum'], ...[5000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 75000, 100000].map((n) => [String(n), `Tot € ${getal(n)}`])]} />
          <Keuze label="Bouwjaar vanaf" waarde={waarden.jaar} wijzig={(jaar) => wijzig({ jaar })} opties={[["", 'Alle bouwjaren'], ...jaren.map((n) => [String(n), String(n)])]} />
          <Keuze label="Max. kilometerstand" waarde={waarden.kilometers} wijzig={(kilometers) => wijzig({ kilometers })} opties={[["", 'Geen maximum'], ...[25000, 50000, 75000, 100000, 150000, 200000].map((n) => [String(n), `Tot ${getal(n)} km`])]} />
          <p className="voorraad-filterhulp">Twijfel je tussen twee auto’s? Vink ‘Vergelijk deze auto’ aan.</p>
        </div>
      </aside>
      <div className="voorraad-resultaten">
        <div className="voorraad-resultaatkop"><p role="status"><strong>{lijst.length}</strong> {lijst.length === 1 ? 'resultaat' : 'resultaten'}<span> uit onze actuele voorraad</span></p><Keuze label="Sorteren op" waarde={waarden.sorteer} wijzig={(sorteer) => wijzig({ sorteer })} opties={sorteringen} /></div>
        {!!actief.length && <div className="voorraad-filterchips" aria-label="Actieve filters">{actief.map((k) => <button type="button" key={k} onClick={() => wijzig({ [k]: leeg[k] })} aria-label={`Verwijder filter ${labels[k]}`}>{labels[k]} <span aria-hidden="true">×</span></button>)}</div>}
        {lijst.length ? <div className="voorraad-grid">{lijst.map((a) => <VoorraadCard key={a.slug} auto={a} />)}</div> : <div className="leeg klein"><h2 className="kop">Geen resultaten</h2><p>Er zijn geen voertuigen met deze combinatie van filters. Pas je zoekopdracht aan of bekijk het volledige aanbod.</p><button type="button" className="knop knop-rood" onClick={wis}>Bekijk alle voorraad</button></div>}
      </div>
    </div>
    <Vergelijk />
  </>;
}
