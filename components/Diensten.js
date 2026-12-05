'use client';
import Link from 'next/link';
import Stripes from './Stripes';
import { IconArrow } from './icons';
import Blokken from './Blokken';

const DIENSTEN = [
  { href: '/voorraad/', nr: '01', titel: 'Voorraad', tekst: 'Direct leverbare occasions, eerlijk omschreven en scherp geprijsd.', knop: 'Bekijk voorraad' },
  { href: '/import/', nr: '02', titel: 'Import', tekst: 'Jouw droomauto niet op voorraad? Wij zoeken en importeren hem op maat.', knop: 'Import aanvragen' },
  { href: '/inruilen/', nr: '03', titel: 'Inruilen', tekst: 'Vul je kenteken in en ontvang een vrijblijvend bod op basis van de handelswaarde.', knop: 'Vraag een bod aan' },
];

// Drie panelen met een lichtvlek die de muis volgt.
export default function Diensten() {
  const beweeg = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <section className="met-blokken diensten wrap" aria-labelledby="diensten-kop">
      <Blokken className="zacht spiegel" />
      <div className="sectie-kop" data-reveal>
        <div>
          <p className="eyebrow">
            <Stripes className="eyebrow-stripes" />
            Alles op één plek
          </p>
          <h2 id="diensten-kop" className="kop h2">
            Voorraad, import
            <br />
            <span className="rood">en inruil.</span>
          </h2>
        </div>
      </div>
      <div className="diensten-grid">
        {DIENSTEN.map((d, i) => (
          <Link href={d.href} key={d.href} className="dienst glas" onMouseMove={beweeg} data-reveal style={{ '--d': `${i * 0.1}s` }}>
            <span className="dienst-nr" aria-hidden="true">
              {d.nr}
            </span>
            <h3 className="kop dienst-titel">{d.titel}</h3>
            <p>{d.tekst}</p>
            <span className="dienst-knop">
              {d.knop} <IconArrow />
            </span>
            <Stripes className="dienst-stripes" />
          </Link>
        ))}
      </div>
    </section>
  );
}
