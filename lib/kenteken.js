// Zet invoer om naar een Nederlands kentekenformaat, bijv. "ab123c" → "AB-123-C", "1234ab" → "12-34-AB".
export function formatKenteken(invoer) {
  const s = invoer.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const groepen = s.match(/[A-Z]+|[0-9]+/g) || [];
  const delen = [];
  for (const g of groepen) {
    if (g.length === 4) delen.push(g.slice(0, 2), g.slice(2));
    else delen.push(g);
  }
  return delen.join('-');
}

export const kaal = (k) => k.replace(/[^A-Z0-9]/gi, '').toUpperCase();

// Zoekt het kenteken op in de open data van de RDW (gratis, geen sleutel nodig).
export async function zoekRdw(kenteken, signal) {
  const k = kaal(kenteken);
  if (k.length !== 6) return null;
  const res = await fetch(`https://opendata.rdw.nl/resource/m9d7-ebf2.json?kenteken=${k}`, { signal });
  if (!res.ok) return null;
  const data = await res.json();
  const v = Array.isArray(data) ? data[0] : null;
  if (!v || !v.merk) return null;
  return {
    merk: v.merk,
    model: v.handelsbenaming || '',
    kleur: v.eerste_kleur && v.eerste_kleur !== 'Niet geregistreerd' ? v.eerste_kleur : '',
    jaar: (v.datum_eerste_toelating || '').slice(0, 4),
  };
}
