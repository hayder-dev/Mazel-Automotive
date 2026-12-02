'use client';
import { useEffect, useMemo, useState } from 'react';
import CarCard from './CarCard';
import CarOutline from './CarOutline';
import { IconChevron } from './icons';
import { getal } from '@/lib/format';
import { whatsappLink } from '@/data/site';

function Keuzelijst({ label, waarde, onWijzig, opties }) {
  return (
    <label className="filter">
      <span className="filter-label">{label}</span>
      <span className="select-wrap">
        <select value={waarde} onChange={(e) => onWijzig(e.target.value)}>
          {opties.map(([w, t]) => (
            <option key={w} value={w}>
              {t}
            </option>
          ))}
        </select>
        <IconChevron />
      </span>
    </label>
  );
}

export function LeegAanbod() {
  return (
    <div className="leeg" data-reveal>
      <CarOutline className="leeg-auto teken" />
      <p className="kop leeg-kop">Nieuw aanbod onderweg</p>
      <p>Op zoek naar iets specifieks? Via onze import zoeken we hem voor je op.</p>
      <div className="knoppen centreer">
        <a className="knop knop-rood" href="/import/">Import aanvragen</a>
        <a className="knop knop-rand" href={whatsappLink('Hoi! Ik zoek een auto, kunnen jullie meezoeken?')} target="_blank" rel="noopener">
          App je wens
        </a>
      </div>
    </div>
  );
}

export default function Aanbod({ autos, filters = true, max, roteer = false }) {
  const [categorie, setCategorie] = useState('');
  const [merk, setMerk] = useState('');
  const [brandstof, setBrandstof] = useState('');
  const [tot, setTot] = useState('');
  const [sorteer, setSorteer] = useState('standaard');

  // Filters uit de zoekbalk op de homepage (?merk=…&brandstof=…&tot=…).
  useEffect(() => {
    if (!filters) return;
    const q = new URLSearchParams(window.location.search);
    if (['auto', 'motor', 'boot', 'set'].includes(q.get('categorie'))) setCategorie(q.get('categorie'));
    if (q.get('merk')) setMerk(q.get('merk'));
    if (q.get('brandstof')) setBrandstof(q.get('brandstof'));
    if (q.get('tot')) setTot(q.get('tot'));
  }, [filters]);

  const merken = useMemo(() => [...new Set(autos.map((a) => a.merk))].sort((a, b) => a.localeCompare(b, 'nl')), [autos]);
  const brandstoffen = useMemo(() => [...new Set(autos.map((a) => a.brandstof).filter(Boolean))].sort(), [autos]);
  const prijsGrenzen = useMemo(() => {
    const grenzen = [10000, 15000, 20000, 25000, 30000, 40000, 50000, 75000, 100000];
    return grenzen.filter((g) => autos.some((a) => a.prijs != null && a.prijs <= g));
  }, [autos]);

  const actief = !!(categorie || merk || brandstof || tot || sorteer !== 'standaard');
  const lijst = useMemo(() => {
    let l = autos.filter(
      (a) => (!categorie || (a.soort || 'auto') === categorie) && (!merk || a.merk === merk) && (!brandstof || a.brandstof === brandstof) && (!tot || (a.prijs != null && a.prijs <= Number(tot)))
    );
    const op = (f, richting = 1) => [...l].sort((a, b) => ((f(a) ?? Infinity) - (f(b) ?? Infinity)) * richting);
    if (sorteer === 'prijs-op') l = op((a) => a.prijs);
    if (sorteer === 'prijs-af') l = [...l].sort((a, b) => (b.prijs ?? -1) - (a.prijs ?? -1));
    if (sorteer === 'km') l = op((a) => a.km);
    if (sorteer === 'jaar') l = [...l].sort((a, b) => (b.bouwjaar ?? 0) - (a.bouwjaar ?? 0));
    return max ? l.slice(0, max) : l;
  }, [autos, categorie, merk, brandstof, tot, sorteer, max]);

  // Eerste auto groot; de laatste auto vult de onderste rij op, zodat er geen gaten in het raster vallen.
  const metGroot = !actief && lijst.length >= 3;
  const rest = (lijst.length - (metGroot ? 3 : 0)) % 3;
  // Op de homepage wisselt de grote kaart tussen de voertuigen die niet al klein in beeld staan.
  const spotlight = useMemo(() => {
    if (!roteer) return undefined;
    const klein = new Set(lijst.slice(1).map((a) => a.slug));
    const rest = autos.filter((a) => a.soort !== 'set' && !klein.has(a.slug));
    return rest.length > 1 ? rest : autos.filter((a) => a.soort !== 'set');
  }, [roteer, lijst, autos]);
  const breedLaatste = lijst.length > 1 && rest === 1 ? 3 : lijst.length > 1 && rest === 2 ? 2 : 0;

  const wis = () => {
    setCategorie('');
    setMerk('');
    setBrandstof('');
    setTot('');
    setSorteer('standaard');
  };

  if (!autos.length) return <LeegAanbod />;

  return (
    <>
      {filters && (
        <div className="filters" data-reveal>
          <Keuzelijst label="Categorie" waarde={categorie} onWijzig={setCategorie} opties={[['', 'Alles'], ['auto', 'Auto’s'], ['motor', 'Motoren'], ['boot', 'Boten'], ['set', 'Accessoires']]} />
          <Keuzelijst label="Merk" waarde={merk} onWijzig={setMerk} opties={[['', 'Alle merken'], ...merken.map((m) => [m, m])]} />
          <Keuzelijst label="Brandstof" waarde={brandstof} onWijzig={setBrandstof} opties={[['', 'Alle'], ...brandstoffen.map((b) => [b, b])]} />
          <Keuzelijst
            label="Max. prijs"
            waarde={tot}
            onWijzig={setTot}
            opties={[['', 'Geen maximum'], ...prijsGrenzen.map((p) => [String(p), `Tot € ${getal(p)}`])]}
          />
          <Keuzelijst
            label="Sorteren"
            waarde={sorteer}
            onWijzig={setSorteer}
            opties={[
              ['standaard', 'Uitgelicht'],
              ['prijs-op', 'Prijs laag – hoog'],
              ['prijs-af', 'Prijs hoog – laag'],
              ['km', 'Minste kilometers'],
              ['jaar', 'Nieuwste bouwjaar'],
            ]}
          />
          <div className="filter-teller" aria-live="polite">
            <span className="kop">{lijst.length}</span> {lijst.length === 1 ? 'resultaat' : 'resultaten'}
            {actief && (
              <button type="button" className="filter-wis" onClick={wis}>
                Wis filters
              </button>
            )}
          </div>
        </div>
      )}
      {lijst.length ? (
        <div className="autogrid" key={[categorie, merk, brandstof, tot, sorteer].join('|')} data-reveal>
          {lijst.map((a, i) => (
            <CarCard
              key={a.slug}
              auto={a}
              index={i}
              groot={metGroot && i === 0}
              breed={i === lijst.length - 1 ? breedLaatste : 0}
              rotatie={roteer && metGroot && i === 0 ? spotlight : undefined}
            />
          ))}
        </div>
      ) : (
        <div className="leeg klein">
          <p>Geen auto&apos;s gevonden met deze filters.</p>
          <button type="button" className="knop knop-rand" onClick={wis}>
            Wis filters
          </button>
        </div>
      )}
    </>
  );
}
