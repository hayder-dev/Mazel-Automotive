'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Stripes from './Stripes';
import Magneet from './Magneet';
import { IconArrow } from './icons';
import { formatKenteken, kaal } from '@/lib/kenteken';
import { whatsappLink } from '@/data/site';
import Blokken from './Blokken';

// Rode inruil-sectie op de homepagina: kenteken invullen → door naar het inruilformulier.
export default function InruilSnel() {
  const [kenteken, setKenteken] = useState('');
  const router = useRouter();
  const verder = (e) => {
    e.preventDefault();
    const k = kaal(kenteken);
    router.push(k ? `/inruilen/?kenteken=${k}` : '/inruilen/');
  };
  return (
    <section id="inkoop" className="met-blokken inruil-snel" aria-labelledby="inruil-kop">
      <Blokken className="zacht spiegel" />
      <Stripes kleur="#0B0B0C" className="inruil-bg" />
      <div className="wrap inruil-in">
        <div className="inruil-tekst" data-reveal>
          <p className="eyebrow licht">/// Inruilen &amp; inkoop</p>
          <h2 id="inruil-kop" className="kop inruil-kop">
            Auto
            <br />
            verkopen?
          </h2>
          <p className="inruil-intro">Vul je kenteken in. We zoeken je auto direct op bij de RDW, beoordelen hem en doen je een vrijblijvend bod op basis van de handelswaarde.</p>
          <ol className="inruil-stappen">
            <li><span>01</span>Kenteken invullen</li>
            <li><span>02</span>Wij doen een bod</li>
            <li><span>03</span>Deal is deal</li>
          </ol>
        </div>
        <form className="inruil-kaart" onSubmit={verder} data-reveal style={{ '--d': '0.15s' }}>
          <label htmlFor="snel-kenteken" className="veld-label">
            <span>Jouw kenteken</span>
          </label>
          <div className="plaat groot">
            <span className="plaat-nl" aria-hidden="true">
              <span className="plaat-sterren" />
              NL
            </span>
            <input
              id="snel-kenteken"
              value={kenteken}
              onChange={(e) => setKenteken(formatKenteken(e.target.value))}
              placeholder="XX-123-X"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={8}
            />
          </div>
          <Magneet className="vol-breed">
            <button type="submit" className="knop knop-rood knop-groot knop-vol">
              Vraag een bod aan <IconArrow />
            </button>
          </Magneet>
          <a href={whatsappLink("Hoi! Ik wil mijn auto verkopen. Hierbij wat foto's:")} className="inruil-app" target="_blank" rel="noopener">
            Liever appen? Stuur foto&apos;s via WhatsApp →
          </a>
        </form>
      </div>
    </section>
  );
}
