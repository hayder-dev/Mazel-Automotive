import PaginaKop from '@/components/PaginaKop';
import Garantiepakketten from '@/components/Garantiepakketten';
import ContactCTA from '@/components/ContactCTA';
import Stripes from '@/components/Stripes';
import { extraDiensten } from '@/data/garantie';

export const metadata = {
  title: 'Garantie en aflevering',
  description:
    'Kies bij je auto een Brons-, Zilver- of Goud-garantiepakket met tot 12 maanden garantie op motor en versnellingsbak. Aflevering aan huis mogelijk.',
};

export default function GarantiePagina() {
  return (
    <>
      <PaginaKop
        eyebrow="Garantie"
        titel="Garantie en aflevering"
        rood="zoals het hoort."
        intro="Kies bij je auto een garantiepakket dat bij je past. Van een frisse auto met drie maanden garantie tot een volledig gedetailleerde auto met een jaar garantie."
      />
      <Garantiepakketten kop={false} />
      <section className="wrap extra-diensten" aria-labelledby="extra-kop">
        <div className="sectie-kop" data-reveal>
          <div>
            <p className="eyebrow">
              <Stripes className="eyebrow-stripes" />
              Service
            </p>
            <h2 id="extra-kop" className="kop h2">
              Wij regelen
              <br />
              <span className="rood">de rest.</span>
            </h2>
          </div>
        </div>
        <ol className="uitleg-stappen extra-lijst">
          {extraDiensten.map((d, i) => (
            <li key={d.titel} data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <span className="uitleg-nr">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="kop">{d.titel}</h3>
                <p>{d.tekst}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <ContactCTA />
    </>
  );
}
