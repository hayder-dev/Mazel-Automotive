'use client';
import Wizard, { waarde, telefoonOk, emailOk } from './Wizard';
import { KentekenVeld, GetalVeld, Keuze, Tekstvak, Veld } from './Velden';
import { kaal } from '@/lib/kenteken';

export default function InruilForm() {
  const stappen = [
    {
      titel: 'Jouw auto',
      inhoud: (
        <div className="raster">
          <div className="vol">
            <KentekenVeld uitUrl />
          </div>
          <GetalVeld className="vol" label="Kilometerstand" name="km" achtervoegsel="km" placeholder="bijv. 85.000" verplicht />
        </div>
      ),
      check: (el) => {
        if (kaal(waarde(el, 'kenteken')).length < 6) return 'Vul je volledige kenteken in.';
        if (!waarde(el, 'km')) return 'Vul de kilometerstand in.';
        return '';
      },
    },
    {
      titel: 'Staat',
      inhoud: (
        <div className="raster">
          <Keuze className="vol" label="Schade aanwezig?" name="schade" opties={['Nee', 'Kleine schade', 'Flinke schade']} standaard="Nee" />
          <Keuze className="vol" label="Onderhoudshistorie aanwezig?" name="onderhoud" opties={['Ja, volledig', 'Gedeeltelijk', 'Nee']} standaard="Ja, volledig" />
          <Keuze label="Aantal sleutels" name="sleutels" opties={['1', '2', '3+']} standaard="2" />
          <Keuze label="Technische gebreken?" name="gebreken" opties={['Nee', 'Ja']} standaard="Nee" />
          <Tekstvak className="vol" label="Extra opmerkingen" name="opmerking" optioneel placeholder="Bijv. opties, recente reparaties, banden…" />
        </div>
      ),
    },
    {
      titel: 'Contact',
      inhoud: (
        <div className="raster">
          <Veld className="vol" label="Naam" name="naam" autoComplete="name" verplicht />
          <Veld label="Telefoonnummer" name="telefoon" type="tel" autoComplete="tel" verplicht />
          <Veld label="E-mailadres" name="email" type="email" autoComplete="email" optioneel />
        </div>
      ),
      check: (el) => {
        if (!waarde(el, 'naam')) return 'Vul je naam in.';
        if (!telefoonOk(waarde(el, 'telefoon'))) return 'Vul een geldig telefoonnummer in (10 cijfers).';
        if (!emailOk(waarde(el, 'email'))) return 'Dit e-mailadres klopt niet helemaal.';
        return '';
      },
    },
  ];
  return <Wizard type="inruil" stappen={stappen} knopTekst="Vraag een bod aan" />;
}
