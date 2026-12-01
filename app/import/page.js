import PaginaKop from '@/components/PaginaKop';
import ImportForm from '@/components/ImportForm';
import ContactCTA from '@/components/ContactCTA';
import Blokken from '@/components/Blokken';

export const metadata = {
  title: 'Auto importeren op maat',
  description: 'Laat je droomauto importeren door Mazel Automotives uit Zaandam. Wij zoeken, regelen transport, keuring en tenaamstelling op jouw naam: jij bent de eerste eigenaar in Nederland.',
};

const STAPPEN = [
  ['Jij vertelt wat je zoekt', 'Merk, model, budget en je wensen. Hoe specifieker, hoe beter.'],
  ['Wij gaan zoeken', 'We zoeken de auto die past en nemen contact met je op om de opties door te nemen.'],
  ['Wij regelen de rest', 'Transport, keuring en de tenaamstelling op jouw naam. Zo ben jij de eerste eigenaar in Nederland.'],
  ['Jij rijdt weg', 'Na bezichtiging en betaling kunnen we de auto bij je thuis afleveren. Wil je extra zekerheid? Kies er een garantiepakket bij.'],
];

export default function ImportPagina() {
  return (
    <>
      <PaginaKop
        eyebrow="Import"
        titel="Import op maat"
        rood="zonder omwegen."
        intro="Staat jouw auto niet in onze voorraad? Vertel ons wat je zoekt, dan gaan wij voor je op zoek. De meeste auto’s die wij importeren zijn jong gebruikt, komen meestal van de eerste eigenaar en zijn volledig dealeronderhouden."
      />
      <section className="met-blokken wrap formulier-sectie">
        <Blokken className="zacht spiegel" />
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
