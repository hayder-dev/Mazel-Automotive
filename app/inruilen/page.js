import PaginaKop from '@/components/PaginaKop';
import InruilForm from '@/components/InruilForm';
import ContactCTA from '@/components/ContactCTA';
import { whatsappLink } from '@/data/site';

export const metadata = {
  title: 'Auto inruilen',
  description: 'Vul je kenteken in en ontvang snel een eerlijk bod op je auto van Mazel Automotives.',
};

const STAPPEN = [
  ['Kenteken invullen', 'We zoeken je auto direct op bij de RDW, dus dat scheelt typwerk.'],
  ['Wij doen een bod', 'We bekijken je gegevens en nemen zo snel mogelijk contact met je op.'],
  ['Deal is deal', 'Akkoord? Dan regelen we de rest. Inruilen tegen een auto uit onze voorraad kan ook.'],
];

export default function InruilPagina() {
  return (
    <>
      <PaginaKop
        eyebrow="Inruilen"
        titel="Auto inruilen"
        rood="zonder gedoe."
        intro="Vul in drie korte stappen je gegevens in en ontvang een eerlijk bod op je auto."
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
          <a className="link-pijl" href={whatsappLink("Hoi! Ik wil mijn auto inruilen. Hierbij wat foto's:")} target="_blank" rel="noopener">
            Liever appen? Stuur foto&apos;s via WhatsApp →
          </a>
        </div>
        <div data-reveal style={{ '--d': '0.1s' }}>
          <InruilForm />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
