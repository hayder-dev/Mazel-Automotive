import { site } from '@/data/site';
// Korte, letterlijke fragmenten uit openbare Google-reviews, gecontroleerd op 2 december 2026.
const citaten = [
  { naam: 't pronk', tekst: 'Het contact verloopt laagdrempelig en direct, heel fijn!' },
  { naam: 'Ma Wa (MaWa72)', tekst: 'Zeer tevreden over de koop van een Tesla M3' },
  { naam: 'Danny Rademacher', tekst: 'Verkoper nam alle tijd' },
];
export default function Reviews() {
  const google = site.beoordelingen.find((b) => b.naam === 'Google');
  return <section className="wrap home-reviews" aria-labelledby="reviews-kop">
    <div className="sectie-kop"><div><p className="home-eyebrow">Ervaringen van klanten</p><h2 id="reviews-kop" className="kop h2">Dat zeggen onze klanten.</h2></div>
      <div className="home-review-scores">{site.beoordelingen.map((b) => <a key={b.naam} href={b.url} target="_blank" rel="noopener"><strong>{b.score}<small>/5</small></strong><span>{b.naam} · {b.aantal} reviews</span></a>)}</div>
    </div>
    <div className="home-citaten">{citaten.map((c) => <figure key={c.naam}><span aria-hidden="true" className="home-quote">“</span><blockquote>{c.tekst}{c.naam !== 't pronk' && '…'}</blockquote><figcaption><strong>{c.naam}</strong><a href={google.url} target="_blank" rel="noopener">Lees de review op Google ↗</a></figcaption></figure>)}</div>
    <p className="home-review-noot">Een selectie van korte citaten uit openbare Google-beoordelingen. Scores gecontroleerd op 2 december 2026.</p>
  </section>;
}
