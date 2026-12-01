import PaginaKop from '@/components/PaginaKop';
import InruilForm from '@/components/InruilForm';
import ContactCTA from '@/components/ContactCTA';
import { whatsappLink } from '@/data/site';
import Blokken from '@/components/Blokken';

export const metadata = {
  title: 'Auto inruilen of verkopen in Zaandam',
  description: 'Vul je kenteken in en ontvang snel een vrijblijvend bod op basis van de handelswaarde van je auto. Mazel Automotives koopt in en neemt in.',
};

const STAPPEN = [
  ['Kenteken invullen', 'We zoeken je auto direct op bij de RDW, dus dat scheelt typwerk.'],
  ['Wij beoordelen je auto', 'We bekijken je gegevens en foto\u2019s en beoordelen de auto bij voorkeur ook zelf: staat, onderhoud, kilometerstand en schade.'],
  ['Wij doen een bod', 'Je ontvangt een bod op basis van de handelswaarde. Akkoord? Dan regelen we de rest. Inruilen tegen een auto uit onze voorraad kan ook.'],
];

export default function InruilPagina() {
  return (
    <>
      <PaginaKop
        eyebrow="Inruilen"
        titel="Auto inruilen"
        rood="zonder gedoe."
        intro="Vul in drie korte stappen je gegevens in. Wij beoordelen je auto en doen je een vrijblijvend bod op basis van de handelswaarde."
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
          <div className="inruil-noot">
            <h2 className="kop">Goed om te weten</h2>
            <p>
              Wij kopen in tegen handelsprijzen. Dat is de prijs die een autobedrijf voor een auto betaalt, en die ligt lager dan
              de verkoopprijs die je op advertentiesites ziet. Daarin zitten namelijk ook de kosten voor herstel, onderhoud,
              garantie en de verkoop zelf.
            </p>
            <p>
              Ons bod hangt af van de staat van de auto, de onderhoudshistorie en de vraag in de markt. Daardoor kan het bod lager
              uitvallen dan je had verwacht. Na onze beoordeling bepaalt Mazel Automotives welk bedrag wij voor de auto bieden. Je
              zit nergens aan vast: ons bod is vrijblijvend.
            </p>
          </div>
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
