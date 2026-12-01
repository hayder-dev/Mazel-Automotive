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
        titel="Direct"
        rood="leverbaar."
        intro="Al onze auto's op een rij. Filter op merk, brandstof en prijs, en klik door voor alle details."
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
