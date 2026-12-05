// ─────────────────────────────────────────────────────────────
//  JE AUTO'S
//
//  De auto's staan in autos.json. Die wordt bijgewerkt via de beheerpagina
//  (mazelautomotive.nl/beheer/). Foto's staan in public/images/<slug>/.
//
//  verkocht: true   → de auto verhuist naar "Recent verkocht"
//  uitgelicht: true → de auto staat groot bovenaan het aanbod
//
//  prijs: null → "Prijs op aanvraag"
//  soort: 'motor' of 'boot' → teksten zeggen "deze motor" / "deze boot" i.p.v. "deze auto"
//  Ontbreekt een foto, dan toont de site automatisch een getekende auto.
//
//  voorbeeld: true → alleen zichtbaar tijdens "npm run dev", nooit op de live site.
// ─────────────────────────────────────────────────────────────

import lijst from './autos.json';

const toonVoorbeelden = process.env.NODE_ENV !== 'production';

export const autos = lijst.filter((a) => toonVoorbeelden || !a.voorbeeld);
export const teKoop = sorteerUitgelicht(autos.filter((a) => !a.verkocht));
export const verkocht = autos.filter((a) => a.verkocht);

function sorteerUitgelicht(l) {
  return [...l].sort((a, b) => Number(!!b.uitgelicht) - Number(!!a.uitgelicht));
}
