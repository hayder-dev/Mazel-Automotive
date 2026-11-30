'use client';
import Link from 'next/link';
import Stripes from './Stripes';
import { pakketten } from '@/data/garantie';
import { whatsappLink } from '@/data/site';
import { prijs as fmtPrijs } from '@/lib/format';
import { IconArrow, IconChat } from './icons';

// Brons, zilver en goud: metalen kaarten met een lichtvlek die de muis volgt.
// auto (optioneel): dan noemt het appje ook de auto.
export default function Garantiepakketten({ auto, kop = true, compact = false }) {
  const beweeg = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const autoNaam = auto ? `${auto.merk} ${auto.model}${auto.bouwjaar ? ` (${auto.bouwjaar})` : ''}` : '';
  return (
    <section className={`pakketten-sectie${compact ? ' compact' : ' wrap'}`} aria-labelledby={kop ? 'pakketten-kop' : undefined}>
      {kop && (
        <div className="sectie-kop" data-reveal>
          <div>
            <p className="eyebrow">
              <Stripes className="eyebrow-stripes" />
              Garantiepakketten
            </p>
            <h2 id="pakketten-kop" className="kop h2">
              Zorgeloos
              <br />
              <span className="rood">wegrijden.</span>
            </h2>
          </div>
          {!compact && (
            <Link href="/garantie/" className="link-pijl">
              Alles over garantie <IconArrow />
            </Link>
          )}
        </div>
      )}
      <div className="pakketten">
        {pakketten.map((p, i) => (
          <article
            key={p.id}
            className={`pakket glas pakket-${p.id}${p.populair ? ' populair' : ''}`}
            onMouseMove={beweeg}
            data-reveal
            style={{ '--d': `${i * 0.1}s` }}
          >
            {p.populair && <span className="pakket-label">Meest compleet</span>}
            <div className="pakket-kop">
              <span className="pakket-medaille" aria-hidden="true" />
              <h3 className="kop pakket-naam">{p.naam}</h3>
            </div>
            <p className="pakket-maanden">
              <strong>{p.maanden}</strong>
              <span>maanden garantie</span>
            </p>
            <ul className="pakket-punten">
              {p.punten.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="pakket-prijs">{p.prijs ? fmtPrijs(p.prijs) : 'Prijs op aanvraag'}</p>
            <a
              href={whatsappLink(
                `Hoi! Ik heb interesse in het ${p.naam}-garantiepakket${autoNaam ? ` bij de ${autoNaam}` : ''}. Kunnen jullie me meer vertellen?`
              )}
              className="knop knop-glas knop-vol pakket-knop"
              target="_blank"
              rel="noopener"
            >
              <IconChat /> Kies {p.naam}
            </a>
            <Stripes className="pakket-stripes" />
          </article>
        ))}
      </div>
      <p className="pakket-noot" data-reveal>
        Een garantiepakket kies je bij aankoop van een auto en komt bovenop je wettelijke rechten als koper. Bij elektrische
        auto&rsquo;s geldt de garantie voor de elektromotor en de aandrijving. Vraag gerust naar de voorwaarden.
      </p>
    </section>
  );
}
