'use client';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { IconChevron, IconZoek } from './icons';
import { getal } from '@/lib/format';

function Lijst({ id, label, waarde, zet, opties }) {
  return (
  <label className="zoek-veld" htmlFor={id}>
    <span>{label}</span>
    <span className="select-wrap">
      <select id={id} value={waarde} onChange={(e) => zet(e.target.value)}>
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

// Zoeken in de voorraad vanaf de homepage. Stuurt door naar /voorraad/ met de gekozen filters.
export default function ZoekBalk({ autos }) {
  const router = useRouter();
  const lijst = useMemo(() => autos.filter((a) => a.soort !== 'set'), [autos]);
  const [merk, setMerk] = useState('');
  const [brandstof, setBrandstof] = useState('');
  const [tot, setTot] = useState('');

  const merken = useMemo(() => [...new Set(lijst.map((a) => a.merk))].sort((a, b) => a.localeCompare(b, 'nl')), [lijst]);
  const brandstoffen = useMemo(() => [...new Set(lijst.map((a) => a.brandstof).filter(Boolean))].sort(), [lijst]);
  const grenzen = [10000, 15000, 20000, 25000, 30000, 40000, 50000].filter((g) => lijst.some((a) => a.prijs != null && a.prijs <= g));
  const aantal = lijst.filter(
    (a) => (!merk || a.merk === merk) && (!brandstof || a.brandstof === brandstof) && (!tot || (a.prijs != null && a.prijs <= Number(tot)))
  ).length;

  const zoek = (e) => {
    e.preventDefault();
    const q = new URLSearchParams({ categorie: 'auto' });
    if (merk) q.set('merk', merk);
    if (brandstof) q.set('brandstof', brandstof);
    if (tot) q.set('tot', tot);
    const s = q.toString();
    router.push(`/voorraad/${s ? `?${s}` : ''}`);
  };

  return (
    <section className="wrap zoekbalk-sectie" aria-label="Zoeken in de voorraad">
      <form className="zoekbalk" onSubmit={zoek}>
        <p className="zoek-titel">Zoek in onze voorraad</p>
        <Lijst id="zoek-merk" label="Merk" waarde={merk} zet={setMerk} opties={[['', 'Alle merken'], ...merken.map((m) => [m, m])]} />
        <Lijst id="zoek-brandstof" label="Brandstof" waarde={brandstof} zet={setBrandstof} opties={[['', 'Alle'], ...brandstoffen.map((b) => [b, b])]} />
        <Lijst
          id="zoek-prijs"
          label="Max. prijs"
          waarde={tot}
          zet={setTot}
          opties={[['', 'Geen maximum'], ...grenzen.map((p) => [String(p), `Tot € ${getal(p)}`])]}
        />
        <button type="submit" className="knop knop-rood zoek-knop">
          <IconZoek /> Toon {aantal} {aantal === 1 ? 'resultaat' : 'resultaten'}
        </button>
      </form>
    </section>
  );
}
