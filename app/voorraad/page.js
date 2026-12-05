import PaginaKop from '@/components/PaginaKop';
import Aanbod from '@/components/Aanbod';
import Verkocht from '@/components/Verkocht';
import ContactCTA from '@/components/ContactCTA';
import { teKoop, verkocht } from '@/data/autos';
import Blokken from '@/components/Blokken';

export const metadata = {
  title: 'Occasions te koop in Zaandam',
  description: 'Bekijk de actuele voorraad occasions van Mazel Automotives in Zaandam: auto\'s, Tesla\'s, motoren en meer. Eerlijk omschreven, duidelijke prijzen en garantie mogelijk.',
};

export default function VoorraadPagina() {
  return (
    <>
      <PaginaKop
        eyebrow="Voorraad"
        titel="Voorraad"
        rood="occasions te koop"
        intro="Ontdek onze actuele voorraad. Zoek op merk, uitvoering of kleur, verfijn je selectie en vergelijk je favoriete auto’s naast elkaar."
      />
      <section className="met-blokken wrap aanbod pagina" aria-label="Alle auto's">
        <Blokken className="zacht spiegel" />
        <Aanbod autos={teKoop} />
      </section>
      {verkocht.length > 0 && <Verkocht autos={verkocht} />}
      <ContactCTA />
    </>
  );
}
