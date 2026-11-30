import PaginaKop from '@/components/PaginaKop';
import ImportForm from '@/components/ImportForm';
import ContactCTA from '@/components/ContactCTA';

export const metadata = {
  title: 'Import op maat',
  description: 'Laat je droomauto importeren door Mazel Automotives. Geef je wensen door en wij gaan voor je op zoek.',
};

const STAPPEN = [
  ['Jij vertelt wat je zoekt', 'Merk, model, budget en je wensen. Hoe specifieker, hoe beter.'],
  ['Wij gaan zoeken', 'We zoeken de auto die past en nemen contact met je op om de opties door te nemen.'],
  ['Jij rijdt weg', 'Klopt alles? Dan regelen we de rest, zonder omwegen.'],
];

export default function ImportPagina() {
  return (
    <>
      <PaginaKop
        eyebrow="Import"
        titel="Import op maat"
        rood="zonder omwegen."
        intro="Staat jouw auto niet in onze voorraad? Vertel ons wat je zoekt, dan gaan wij voor je op zoek."
      />
      <section className="wrap formulier-sectie">
        <div className="formulier-uitleg" data-reveal>
          <ol className="uitleg-stappen">
            {STAPPEN.map(([t, p], i) => (
              <li key={t}>
                <span className="uitleg-nr">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="kop">{t}</h2>
                  <p>{p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal style={{ '--d': '0.1s' }}>
          <ImportForm />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
