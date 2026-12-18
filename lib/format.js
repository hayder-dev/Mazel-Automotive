const nl = new Intl.NumberFormat('nl-NL');

export const getal = (n) => nl.format(n);

export const prijs = (p) => (p == null ? 'Prijs op aanvraag' : `€ ${nl.format(p)},-`);

export const km = (k) => (k == null ? '' : `${nl.format(k)} km`);

// Kilometerstand van een auto. kmOpAanvraag: true → "Km-stand op aanvraag"
export const kmVan = (a) => (a.kmOpAanvraag ? 'Km-stand op aanvraag' : a.km == null ? '' : `${a.kmCa ? 'ca. ' : ''}${km(a.km)}`);

export const titel = (a) => `${a.merk} ${a.model}`;

export function specs(a, max = 99) {
  return [a.bouwjaar, kmVan(a), a.brandstof, a.transmissie, a.vermogen && `${a.vermogen} pk`]
    .filter(Boolean)
    .slice(0, max)
    .join(' · ');
}

export const nr = (i) => String(i + 1).padStart(2, '0');
