// ─────────────────────────────────────────────────────────────
//  JE AUTO'S
//
//  Auto toevoegen: kopieer een blok { ... } hieronder en pas het aan.
//  Foto's: zet ze in public/images/ (liggend, ± 2000 px breed, .jpg of .webp)
//  bijv. public/images/golf-1.jpg, golf-2.jpg, ...
//  en zet de paden in "fotos": ['/images/golf-1.jpg', '/images/golf-2.jpg']
//
//  verkocht: true   → de auto verhuist naar "Recent verkocht"
//  uitgelicht: true → de auto staat groot bovenaan het aanbod
//
//  prijs: null → "Prijs op aanvraag"
//  soort: 'motor' of 'boot' → teksten zeggen "deze motor" / "deze boot" i.p.v. "deze auto"
//  Ontbreekt een foto, dan toont de site automatisch een getekende auto.
//
//  voorbeeld: true → alleen zichtbaar tijdens "npm run dev", nooit op de live site.
// ─────────────────────────────────────────────────────────────

const lijst = [
  {
    slug: 'volkswagen-golf-7-gti-2016',
    merk: 'Volkswagen',
    model: 'Golf 7 GTI 2.0 TSI',
    bouwjaar: 2016,
    km: 225343,
    brandstof: 'Benzine',
    transmissie: 'Handgeschakeld (6)',
    vermogen: 220,
    kleur: 'Lichtbruin / beige',
    apk: '1 februari 2027',
    prijs: 10745,
    fotos: ['/images/volkswagen-golf-7-gti-2016/01.jpg', '/images/volkswagen-golf-7-gti-2016/02.jpg', '/images/volkswagen-golf-7-gti-2016/03.jpg', '/images/volkswagen-golf-7-gti-2016/04.jpg', '/images/volkswagen-golf-7-gti-2016/05.jpg', '/images/volkswagen-golf-7-gti-2016/06.jpg', '/images/volkswagen-golf-7-gti-2016/07.jpg', '/images/volkswagen-golf-7-gti-2016/08.jpg', '/images/volkswagen-golf-7-gti-2016/09.jpg', '/images/volkswagen-golf-7-gti-2016/10.jpg', '/images/volkswagen-golf-7-gti-2016/11.jpg', '/images/volkswagen-golf-7-gti-2016/12.jpg', '/images/volkswagen-golf-7-gti-2016/13.jpg', '/images/volkswagen-golf-7-gti-2016/14.jpg'],
    ondertitel: '220 pk · 19-inch R-velgen · dealer onderhouden',
    omschrijving:
      'Deze Volkswagen Golf 7 GTI 2.0 TSI uit 2016 combineert 220 pk met een handgeschakelde zesversnellingsbak, vijf deuren en een opvallende lichtbruin/beige kleurstelling. Een GTI voor wie graag zelf schakelt en tegelijk een auto zoekt die ook voor dagelijks gebruik praktisch is. De 19-inch originele R-velgen met vier nieuwe banden maken de sportieve uitstraling compleet.\n\n## Een GTI met een eigen uitstraling\nDe kleur geeft deze Golf een ander karakter dan de gebruikelijke zwarte, witte of grijze uitvoering. De lichtbruin/beige tint laat de lijnen van de carrosserie mooi uitkomen en vormt een combinatie met de herkenbare GTI-details en de grote R-velgen. Het resultaat is een sportieve vijfdeurs met een verzorgde, eigen uitstraling.\n\nDie combinatie past bij de aantrekkingskracht van de GTI: je kunt er een ontspannen dagelijkse rit mee maken, maar hebt ook het vermogen en de directe betrokkenheid van een handgeschakelde sportieve auto tot je beschikking. De 2.0 TSI levert 162 kW, oftewel 220 pk. Met de zesversnellingsbak bepaal je zelf wanneer je opschakelt en hoe je de motor gebruikt.\n\n## Comfort dat je iedere dag gebruikt\nDe uitrusting maakt deze GTI ook aantrekkelijk wanneer de rit vooral uit woon-werkverkeer bestaat. Adaptive Cruise Control helpt bij het aanhouden van snelheid en afstand tot je voorligger. Stoelverwarming biedt extra comfort op koude ochtenden en met climate control stel je de gewenste temperatuur in het interieur in.\n\nApple CarPlay en Android Auto maken het mogelijk om ondersteunde functies van je telefoon via het infotainmentsysteem te gebruiken. Zo heb je je eigen navigatie, muziek en bereikbare contacten binnen handbereik. De vijf deuren zorgen daarnaast voor een gemakkelijke instap, ook voor passagiers achterin.\n\n## Onderhoud en documentatie\nDeze Golf is volledig dealer onderhouden en de originele onderhoudsboekjes zijn aanwezig. De kilometerstand bedraagt 225.343 km. Bij een occasion vinden wij het belangrijk dat je zowel de uitvoering als de beschikbare historie kunt beoordelen. Tijdens een bezichtiging kun je daarom de onderhoudsdocumentatie bekijken en je vragen over de auto met ons doornemen.\n\nDe auto staat op vier nieuwe banden. De huidige APK is geldig tot 1 februari 2027. Bij aflevering krijgt de Golf een nieuwe APK.\n\n## Aflevering met aandacht voor de auto\nBij aflevering horen een volle tank, een complete detailing- en poetsbeurt en de aanwezige onderhoudsdocumentatie. Daarmee krijgt ook de presentatie van de auto de aandacht die bij deze GTI past. Een aanvullend garantiepakket is bespreekbaar; de mogelijkheden en voorwaarden nemen we vooraf met je door.\n\nInruil en export zijn mogelijk. Wil je jouw huidige auto meenemen in de aankoop, stuur ons dan alvast het kenteken, de kilometerstand en enkele foto\'s.\n\n## Bekijk deze Golf in Zaandam\nWil je de kleur in het echt zien, de onderhoudsboekjes bekijken en ervaren hoe deze handgeschakelde GTI rijdt? Bel of app Mazel Automotives voor een bezichtiging of proefrit op afspraak aan de Zijtocht 1 in Zaandam.',
    opties: [
      '19-inch originele R-velgen met 4 nieuwe banden',
      'Apple CarPlay & Android Auto',
      'Adaptive Cruise Control (ACC)',
      'Stoelverwarming',
      'Climate control',
      'GTI-styling interieur en exterieur',
      'Volledig dealer onderhouden',
    ],
    uitgelicht: true,
  },
  {
    slug: 'tesla-model-y-performance-2024',
    merk: 'Tesla',
    model: 'Model Y Performance',
    bouwjaar: 2024,
    kmOpAanvraag: true,
    brandstof: 'Elektrisch',
    transmissie: 'Automaat',
    kleur: 'Zwart',
    prijs: 39745,
    fotos: ['/images/tesla-model-y-2024/01.jpg', '/images/tesla-model-y-2024/02.jpg', '/images/tesla-model-y-2024/03.jpg', '/images/tesla-model-y-2024/04.jpg', '/images/tesla-model-y-2024/05.jpg', '/images/tesla-model-y-2024/06.jpg', '/images/tesla-model-y-2024/07.jpg', '/images/tesla-model-y-2024/08.jpg', '/images/tesla-model-y-2024/09.jpg', '/images/tesla-model-y-2024/11.jpg', '/images/tesla-model-y-2024/12.jpg', '/images/tesla-model-y-2024/13.jpg', '/images/tesla-model-y-2024/14.jpg', '/images/tesla-model-y-2024/15.jpg', '/images/tesla-model-y-2024/16.jpg', '/images/tesla-model-y-2024/17.jpg', '/images/tesla-model-y-2024/18.jpg', '/images/tesla-model-y-2024/19.jpg', '/images/tesla-model-y-2024/20.jpg', '/images/tesla-model-y-2024/23.jpg'],
    ondertitel: 'Dual Motor AWD · Enhanced Autopilot · 21-inch Überturbine',
    omschrijving:
      'Deze Tesla Model Y Performance uit 2024 in Solid Black combineert Dual Motor vierwielaandrijving met 21-inch Überturbine-velgen, rode Performance-remklauwen en het Enhanced Autopilot-pakket. De sportieve uitvoering spreekt aan door zijn prestaties en onderstel, terwijl de ruime carrosserie, het glazen panoramadak en de praktische bagageruimte hem ook geschikt maken als dagelijkse gezinsauto.\n\n## Performance in uitstraling en rijbeleving\nDe zwarte carrosserie, grote Überturbine-velgen en rode remklauwen geven deze Model Y een krachtige uitstraling. Het verlaagde Performance-onderstel sluit daarbij aan en maakt deze uitvoering herkenbaar voor liefhebbers van de sportieve Tesla-modellen.\n\nDe elektrische aandrijving gebruikt een motor op de vooras en een motor op de achteras. Daardoor beschik je over vierwielaandrijving en een directe reactie op het stroompedaal. De voor deze uitvoering opgegeven acceleratie van 0 naar 100 km/u bedraagt 3,7 seconden. Dat maakt invoegen en versnellen een duidelijk onderdeel van de rijbeleving, terwijl de automatische aandrijving zich ook ontspannen laat gebruiken tijdens gewone dagelijkse ritten.\n\n## Ruimte voor gezin, werk en vrije tijd\nDe Model Y biedt een hoge instap en een interieur met een rustige, overzichtelijke inrichting. Het panoramische glazen dak zorgt voor een ruimtelijk gevoel en laat ook de passagiers achterin van de open uitstraling van het interieur genieten.\n\nDe achterbak biedt ruimte voor dagelijkse boodschappen, reistassen en spullen voor een weekend weg. Onder de laadvloer bevindt zich extra bergruimte en voorin is er een afzonderlijke frunk. Die verdeling maakt het handig om bijvoorbeeld laadaccessoires los van de overige bagage op te bergen.\n\nDe elektrische achterklep vergemakkelijkt het in- en uitladen. Voorstoelen en achterbank zijn verwarmbaar en ook stuurverwarming is aanwezig. Het premium audiosysteem maakt je eigen muziek en podcasts onderdeel van iedere rit.\n\n## Laden en langere afstanden\nDe opgegeven WLTP-actieradius voor deze uitvoering bedraagt 514 km. Het werkelijke bereik hangt onder andere af van snelheid, temperatuur, belading en het gebruik van verwarming of airconditioning.\n\nDe auto ondersteunt snelladen tot 250 kW en laden met wisselstroom tot 11 kW. Het werkelijk behaalde laadvermogen is afhankelijk van de laadpaal, de accutemperatuur en het laadniveau. De aanwezige laadkabels worden meegeleverd. Via de navigatie en laadplanner kun je laadstops in een langere route opnemen.\n\n## Enhanced Autopilot en bediening\nHet Enhanced Autopilot-pakket vormt een van de bijzonderheden van deze auto. Tijdens de bezichtiging nemen we de aanwezige software en beschikbare rijhulpfuncties met je door. Welke functies gebruikt kunnen worden, hangt mede af van de configuratie, softwareversie en regio. Je blijft als bestuurder verantwoordelijk voor het rijden.\n\nHet centrale touchscreen brengt navigatie, media, klimaatregeling en voertuiginstellingen samen. Verder beschikt deze uitvoering over een warmtepomp, camera\'s rondom en ondersteuning voor de Sentry- en dashcamfuncties. Draadloze software-updates kunnen functies en bediening bijwerken.\n\n## Garantie, aflevering en persoonlijk contact\nDe resterende Tesla-garantiedekking beoordelen we aan de hand van de eerste registratie, kilometerstand en voertuigvoorwaarden. Daarnaast kun je de Brons-, Zilver- en Goud-pakketten van Mazel Automotives bespreken. We leggen je graag uit welke dekking en aflevering bij de gekozen afspraken horen.\n\nInruil is bespreekbaar en na bezichtiging en betaling kan aflevering aan huis worden afgestemd. Zoek je ook een winterwielset, vraag dan naar de afzonderlijk aangeboden set en de geschiktheid voor deze uitvoering.\n\nDe actuele kilometerstand en verdere voertuigdetails zijn op aanvraag. Bel of app voor meer informatie of een bezichtiging en proefrit in Zaandam.',
    opties: [
      'Enhanced Autopilot',
      'Dual Motor vierwielaandrijving',
      '21-inch Überturbine-velgen',
      'Performance-remsysteem en verlaagd onderstel',
      'Panoramisch glazen dak',
      'Stoelverwarming voor en achter, stuurverwarming',
      'Warmtepomp',
      'Premium audiosysteem',
      'Elektrisch bedienbare achterklep',
      'Laadkabels aanwezig',
    ],
  },
  {
    slug: 'tesla-model-y-long-range-2023-a',
    merk: 'Tesla',
    model: 'Model Y Long Range',
    bouwjaar: 2023,
    kmOpAanvraag: true,
    brandstof: 'Elektrisch',
    transmissie: 'Automaat',
    kleur: 'Zwart',
    prijs: null,
    opBestelling: true,
    fotos: ['/images/tesla-model-y-long-range-2023-a/01.jpg', '/images/tesla-model-y-long-range-2023-a/02.jpg', '/images/tesla-model-y-long-range-2023-a/03.jpg', '/images/tesla-model-y-long-range-2023-a/04.jpg', '/images/tesla-model-y-long-range-2023-a/05.jpg', '/images/tesla-model-y-long-range-2023-a/06.jpg', '/images/tesla-model-y-long-range-2023-a/07.jpg', '/images/tesla-model-y-long-range-2023-a/08.jpg', '/images/tesla-model-y-long-range-2023-a/09.jpg', '/images/tesla-model-y-long-range-2023-a/10.jpg', '/images/tesla-model-y-long-range-2023-a/11.jpg', '/images/tesla-model-y-long-range-2023-a/12.jpg', '/images/tesla-model-y-long-range-2023-a/13.jpg', '/images/tesla-model-y-long-range-2023-a/14.jpg', '/images/tesla-model-y-long-range-2023-a/15.jpg', '/images/tesla-model-y-long-range-2023-a/16.jpg', '/images/tesla-model-y-long-range-2023-a/17.jpg', '/images/tesla-model-y-long-range-2023-a/18.jpg', '/images/tesla-model-y-long-range-2023-a/19.jpg', '/images/tesla-model-y-long-range-2023-a/20.jpg', '/images/tesla-model-y-long-range-2023-a/21.jpg', '/images/tesla-model-y-long-range-2023-a/22.jpg'],
    ondertitel: 'Long Range · Dual Motor AWD · Panoramadak',
    omschrijving:
      'Deze Tesla Model Y Long Range Dual Motor uit 2023 wordt aangeboden als import op bestelling, in Solid Black met een zwart interieur en 19-inch lichtmetalen velgen. De combinatie van vierwielaandrijving, een ruime carrosserie, verwarmde stoelen voor en achter en een panoramisch glazen dak maakt deze uitvoering interessant voor wie dagelijks elektrisch wil rijden en ook langere reizen comfortabel wil kunnen plannen.\n\n## Long Range voor dagelijks gebruik en langere ritten\nDe Long Range-uitvoering brengt een ruime elektrische SUV en een krachtige Dual Motor-aandrijving samen. Met een elektromotor voor en achter beschikt de auto over vierwielaandrijving. De directe vermogensafgifte past bij vlot invoegen en versnellen, terwijl de automatische aandrijving ook in druk stadsverkeer gemakkelijk te gebruiken is.\n\nDe opgegeven WLTP-actieradius voor deze uitvoering bedraagt 533 km. Dat is een waarde volgens een gestandaardiseerde meetmethode. Het bereik tijdens jouw rit hangt af van onder meer de weersomstandigheden, snelheid, belading en het energiegebruik in de auto.\n\n## Opladen als onderdeel van je routine\nWie thuis of op het werk kan laden, kan het opladen laten aansluiten op de momenten waarop de auto stilstaat. Deze uitvoering ondersteunt laden met wisselstroom tot 11 kW. Voor onderweg is snelladen tot 250 kW mogelijk; het beschikbare laadvermogen hangt af van de laadlocatie en de toestand van de accu.\n\nDe laadkabel is inbegrepen. De navigatie met laadplanner helpt je om ook een langere route met laadstops voor te bereiden. Tijdens het aankoopgesprek kun je je vragen over laden en het gebruik van de auto met ons doornemen.\n\n## Een interieur dat ruimte geeft\nHet zwarte interieur heeft de herkenbare, rustige inrichting van de Model Y. Het panoramische glazen dak versterkt het ruimtelijke gevoel. De vlakke vloer achterin en de in delen neerklapbare achterbank maken de auto bruikbaar voor uiteenlopende ritten: van het dagelijkse gezinsvervoer tot een reis met extra bagage.\n\nNaast de achterbak zijn er een bergvak onder de laadvloer en een frunk voorin. De elektrische achterklep maakt de bagageruimte gemakkelijk toegankelijk. Voorstoelen en achterbank zijn verwarmbaar; de voorstoelen zijn elektrisch verstelbaar en beschikken over een geheugenfunctie.\n\nOok aan dagelijks gebruik van je telefoon is gedacht. Er is een mogelijkheid om twee telefoons draadloos op te laden en er zijn USB-C-aansluitingen voor en achter.\n\n## Scherm, camera\'s en rijhulpsystemen\nHet 15-inch touchscreen brengt navigatie, media, klimaatregeling en voertuiginstellingen bij elkaar. De auto beschikt over Autopilot met adaptieve cruise control en rijstrookassistentie. Camera\'s rondom ondersteunen het zicht en de aanwezige Sentry- en dashcamfuncties.\n\nDeze uitvoering is uitgerust met HW3-hardware. De aanwezige softwarepakketten en beschikbare functies nemen we afzonderlijk met je door, zodat duidelijk is welke uitrusting bij deze specifieke auto hoort.\n\n## Import op bestelling via Mazel Automotives\nDeze advertentie betreft een importaanbod op bestelling. We stemmen de actuele beschikbaarheid, kilometerstand, onderhoudshistorie, levertijd en het aanbod vooraf met je af. De prijs is op aanvraag.\n\nMazel Automotives begeleidt het transport naar Nederland, de keuring en de tenaamstelling. Vooraf bespreken we het verloop van het traject, de totale prijs en de aflevering. Zo kun je de aankoop beoordelen met een duidelijk beeld van de auto en de bijbehorende afspraken.\n\n## Garantie, inruil en aflevering\nEventueel resterende Tesla-garantie hangt af van de eerste registratie, kilometerstand en de toepasselijke voertuigvoorwaarden. Aanvullende garantie- en afleverpakketten zijn bespreekbaar. Ook kun je je huidige auto voor inruil aanbieden en aflevering aan huis na bezichtiging en betaling afstemmen.\n\nInteresse in deze zwarte Model Y Long Range? Bel of app Mazel Automotives in Zaandam voor de actuele voertuiggegevens en een persoonlijk importvoorstel.',
    opties: [
      'Long Range Dual Motor (AWD)',
      'Autopilot',
      'Full Self-Driving computer 3 (HW3)',
      'Panoramisch glazen dak',
      'Verwarmde voor- en achterstoelen',
      'Elektrisch verstelbare voorstoelen',
      '15-inch touchscreen',
      'Achteruitrijcamera',
      'Draadloos laden telefoon',
      'Elektrische achterklep',
      '19-inch lichtmetalen velgen',
      'Laadkabel',
    ],
  },
  {
    slug: 'tesla-model-y-long-range-2023-b',
    merk: 'Tesla',
    model: 'Model Y Long Range',
    bouwjaar: 2023,
    kmOpAanvraag: true,
    brandstof: 'Elektrisch',
    transmissie: 'Automaat',
    kleur: 'Zwart',
    prijs: 37945,
    opBestelling: true,
    fotos: ['/images/tesla-model-y-long-range-2023-b/01.jpg', '/images/tesla-model-y-long-range-2023-b/02.jpg', '/images/tesla-model-y-long-range-2023-b/03.jpg', '/images/tesla-model-y-long-range-2023-b/04.jpg', '/images/tesla-model-y-long-range-2023-b/05.jpg', '/images/tesla-model-y-long-range-2023-b/06.jpg', '/images/tesla-model-y-long-range-2023-b/07.jpg', '/images/tesla-model-y-long-range-2023-b/08.jpg', '/images/tesla-model-y-long-range-2023-b/09.jpg', '/images/tesla-model-y-long-range-2023-b/10.jpg', '/images/tesla-model-y-long-range-2023-b/12.jpg', '/images/tesla-model-y-long-range-2023-b/13.jpg', '/images/tesla-model-y-long-range-2023-b/14.jpg', '/images/tesla-model-y-long-range-2023-b/15.jpg', '/images/tesla-model-y-long-range-2023-b/16.jpg', '/images/tesla-model-y-long-range-2023-b/17.jpg', '/images/tesla-model-y-long-range-2023-b/18.jpg', '/images/tesla-model-y-long-range-2023-b/19.jpg', '/images/tesla-model-y-long-range-2023-b/20.jpg', '/images/tesla-model-y-long-range-2023-b/21.jpg', '/images/tesla-model-y-long-range-2023-b/22.jpg'],
    ondertitel: 'Long Range · Dual Motor AWD · Panoramadak',
    omschrijving:
      'Deze Tesla Model Y Long Range Dual Motor uit 2023 wordt aangeboden voor € 37.945 als import op bestelling. De auto is uitgevoerd in Solid Black met een zwart interieur, 19-inch velgen met aerocaps en een panoramisch glazen dak. Een combinatie voor wie de ruimte van een gezinsauto wil verbinden met elektrisch rijden, vierwielaandrijving en een comfortabele uitrusting voor dagelijkse en langere ritten.\n\n## Zwarte uitvoering met 19-inch aerowielen\nDe zwarte carrosserie en het zwarte interieur geven deze Model Y een rustige, samenhangende uitstraling. De 19-inch velgen zijn voorzien van aerocaps. Daarmee blijft de aankleding dicht bij het functionele karakter van de Long Range-uitvoering: een ruime elektrische auto die zich laat inzetten voor woon-werkverkeer, gezinsritten en reizen.\n\nHet glazen panoramadak is vanuit zowel de voor- als de achterstoelen zichtbaar en draagt bij aan het open gevoel in het interieur. Door de hoge instap en overzichtelijke inrichting laat de Model Y zich ook gemakkelijk in het dagelijks leven gebruiken.\n\n## Dual Motor en elektrisch rijcomfort\nDe aandrijving bestaat uit een elektromotor op de vooras en een elektromotor op de achteras. Deze Dual Motor-opstelling zorgt voor vierwielaandrijving en een directe reactie op het stroompedaal. De automatische aandrijving maakt veelvuldig schakelen overbodig, wat prettig is in stadsverkeer en tijdens woon-werkritten.\n\nDe opgegeven WLTP-actieradius voor deze uitvoering bedraagt 533 km. In de praktijk wordt het bereik mede bepaald door snelheid, temperatuur, belading en het gebruik van klimaatregeling. Wij nemen graag met je door hoe de uitvoering en de bekende voertuiggegevens aansluiten op jouw gebruik.\n\n## Ruimte die op verschillende manieren bruikbaar is\nDe achterbank is in delen neerklapbaar, zodat je de verhouding tussen zitplaatsen en bagageruimte kunt aanpassen. Er is een grote achterbak, aanvullende bergruimte onder de laadvloer en een frunk aan de voorzijde. Zo kun je reisbagage, dagelijkse spullen en laadaccessoires over meerdere ruimtes verdelen.\n\nDe elektrische achterklep maakt de bagageruimte gemakkelijk toegankelijk. Voor en achter is stoelverwarming aanwezig. De elektrisch verstelbare voorstoelen met geheugenfunctie helpen je om een passende zitpositie in te stellen. Verder zijn er USB-C-aansluitingen en een mogelijkheid om twee telefoons draadloos op te laden.\n\n## Navigatie, rijhulpfuncties en opladen\nVia het 15-inch touchscreen bedien je onder meer navigatie, media, klimaatregeling en de voertuiginstellingen. De laadplanner helpt bij het voorbereiden van langere routes. Deze uitvoering ondersteunt snelladen tot 250 kW en laden met wisselstroom tot 11 kW. De laadkabel wordt meegeleverd; het werkelijke laadvermogen hangt af van de laadvoorziening en de accuomstandigheden.\n\nDe uitrusting omvat Autopilot, adaptieve cruise control, rijstrookassistentie en camera\'s rondom met Sentry- en dashcamfuncties. Ook HW3-hardware is aanwezig. De aanwezige software en de functies die op deze auto beschikbaar zijn, bespreken we bij het doornemen van het aanbod.\n\n## Op bestelling importeren met duidelijke afspraken\nDeze Model Y staat als import op bestelling aangeboden. Vraag ons naar de actuele beschikbaarheid, kilometerstand, onderhoudshistorie en levertijd. Voor de aankoop nemen we het aanbod en de totale prijs met je door.\n\nWij begeleiden het transport naar Nederland, de keuring en de tenaamstelling. Ook de wijze van aflevering stemmen we vooraf af. Wil je jouw huidige auto inruilen, dan kun je het kenteken, de kilometerstand en foto\'s alvast toesturen.\n\n## Garantie en kennismaking\nDe resterende Tesla-garantiedekking is afhankelijk van de eerste registratie, kilometerstand en voertuigvoorwaarden. Daarnaast zijn aanvullende garantie- en afleverpakketten bespreekbaar. Aflevering aan huis kan na bezichtiging en betaling worden afgestemd.\n\nBel of app Mazel Automotives in Zaandam voor de actuele gegevens van dit exemplaar en een persoonlijk voorstel voor de aankoop en import.',
    opties: [
      'Long Range Dual Motor (AWD)',
      'Autopilot',
      'Full Self-Driving computer 3 (HW3)',
      'Panoramisch glazen dak',
      'Verwarmde voor- en achterstoelen',
      'Elektrisch verstelbare voorstoelen',
      '15-inch touchscreen',
      'Achteruitrijcamera',
      'Draadloos laden telefoon',
      'Elektrische achterklep',
      '19-inch velgen met aerocaps',
      'Laadkabel',
    ],
  },
  {
    slug: 'tesla-model-y-winterwielset-19-inch',
    soort: 'set',
    merk: 'Tesla Model Y',
    model: 'Winterwielset 19 inch',
    prijs: 1450,
    fotos: ['/images/tesla-model-y-winterwielset/01.jpg', '/images/tesla-model-y-winterwielset/02.jpg', '/images/tesla-model-y-winterwielset/03.jpg'],
    ondertitel: '19-inch velgen met Continental WinterContact 255/45 R19',
    omschrijving:
      'Deze complete winterwielset voor de Tesla Model Y bestaat uit vier zwarte 19-inch velgen met Continental WinterContact-winterbanden in de maat 255/45 R19 XL. Een afzonderlijke set wielen maakt het mogelijk om zomer- en wintergebruik van elkaar te scheiden en beide sets als complete combinatie van velg en band te bewaren.\n\n## Vier velgen met Continental-winterbanden\nHet aanbod betreft een set van vier wielen. De banden zijn gemonteerd op zwarte 19-inch velgen en voorzien van de 3PMSF-markering, herkenbaar aan het bergsymbool met sneeuwvlok. De exacte uitvoering van de Continental WinterContact-banden, de DOT-codes en de actuele profieldieptes nemen we op aanvraag met je door.\n\nDe zwarte afwerking van de velgen sluit aan bij de uitstraling van de Model Y. De bandenmaat is 255/45 R19 XL. Controleer bij aankoop ook de overige wiel- en bandspecificaties die voor jouw uitvoering van belang zijn.\n\n## Laat de set aansluiten op jouw Model Y\nBinnen de Model Y-reeks bestaan verschillende uitvoeringen. Geef daarom bij je aanvraag door om welke uitvoering en welk bouwjaar het gaat. Voor montage moet onder meer worden vastgesteld of de velgspecificaties, remruimte en aanwezige bandenspanningssensoren bij jouw auto passen.\n\nWij bespreken graag wat er over deze set bekend is en welke gegevens je nog nodig hebt om de geschiktheid te beoordelen. De aanwezigheid en uitvoering van TPMS-sensoren zijn op aanvraag; montage wordt vooraf afzonderlijk afgestemd.\n\n## Bekijk de staat en maak een afspraak\nBij een gebruikte wielset zijn de staat van de velgen, de ouderdom van de banden en de resterende profieldiepte belangrijke onderdelen van je keuze. Vraag ons naar die gegevens en eventuele aanvullende foto\'s. Je kunt de set op afspraak in Zaandam bekijken en ophalen.\n\nDe vraagprijs bedraagt € 1.450 voor de complete set van vier wielen met banden. Bel of app Mazel Automotives voor de actuele beschikbaarheid, aanvullende informatie en een ophaalafspraak.',
    opties: [
      '4 velgen met banden',
      '19-inch velgen, zwart',
      'Continental WinterContact winterbanden',
      'Maat 255/45 R19 XL',
      'Sneeuwvlok-keurmerk (3PMSF)',
      'Geschikt voor Tesla Model Y',
    ],
  },
  {
    slug: 'ktm-790-duke-2019',
    soort: 'motor',
    merk: 'KTM',
    model: '790 Duke',
    bouwjaar: 2019,
    km: 2123,
    brandstof: 'Benzine',
    transmissie: 'Handgeschakeld + Quickshifter+',
    vermogen: 105,
    kleur: 'Zwart / grijs / oranje',
    prijs: 8745,
    fotos: ['/images/ktm-790-duke-2019/01.jpg', '/images/ktm-790-duke-2019/02.jpg', '/images/ktm-790-duke-2019/03.jpg', '/images/ktm-790-duke-2019/04.jpg', '/images/ktm-790-duke-2019/05.jpg', '/images/ktm-790-duke-2019/06.jpg', '/images/ktm-790-duke-2019/07.jpg', '/images/ktm-790-duke-2019/08.jpg', '/images/ktm-790-duke-2019/09.jpg', '/images/ktm-790-duke-2019/10.jpg', '/images/ktm-790-duke-2019/11.jpg'],
    ondertitel: '1e eigenaar · 2.123 km · Akrapovič',
    omschrijving:
      'Deze KTM 790 Duke uit 2019 komt van de eerste eigenaar en heeft een aantoonbare kilometerstand van slechts 2.123 km. De motor is uitgevoerd in zwart, grijs en oranje met een MotoProWorks-stickerset in Diamond Gloss. Met een Akrapovič-uitlaat, KTM Powerparts, Quickshifter+ en Track Pack is dit een uitgebreid aangekleed exemplaar voor de liefhebber van een sportieve naked bike.\n\n## Een herkenbare Duke met een eigen afwerking\nDe hoekige vormgeving, zichtbare techniek en zwart/grijs/oranje kleurstelling passen bij het karakter van de 790 Duke. De MotoProWorks-stickerset geeft deze motor daarbij een eigen afwerking. De Akrapovič-uitlaat en de aanwezige Powerparts maken de uitrusting compleet.\n\nHet vermogen bedraagt 105 pk. De open zitpositie en de directe betrokkenheid bij het rijden vormen een belangrijk deel van de aantrekkingskracht van dit type motor. Deze Duke is daarmee interessant voor wie plezier beleeft aan een actieve rit en aandacht heeft voor de uitvoering en aankleding van zijn motor.\n\n## Quickshifter+ en verschillende rijmodi\nQuickshifter+ is een van de aanwezige opties. Het systeem ondersteunt het op- en terugschakelen onder de daarvoor geschikte rijomstandigheden. Daarnaast beschikt deze motor over de rijmodi Street, Sport, Rain en Track, waarmee het karakter van de bediening op de gekozen instelling kan worden afgestemd.\n\nHet Track Pack omvat onder meer Track-modus, Launch Control en Anti-Wheelie. Ook ABS en Motorcycle Traction Control zijn aanwezig. Verder is de motor uitgerust met WP-vering en een stuurdemper. Tijdens een bezichtiging kun je de aanwezige onderdelen en instellingen rustig bekijken.\n\n## Lage kilometerstand met aanwezige documentatie\nDeze KTM is eind 2019 door de eerste eigenaar aangeschaft en heeft 2.123 km gereden. De eerste onderhoudsbeurt is bij 1.000 km uitgevoerd door een officiële KTM-dealer. De originele aankoopfactuur en onderhoudshistorie zijn aanwezig, zodat je de beschikbare documentatie naast de motor zelf kunt beoordelen.\n\nDe motor is steeds verwarmd binnen gestald en heeft uitsluitend op Euro 98 gereden. Dat zijn relevante bijzonderheden bij een exemplaar dat relatief weinig is gebruikt. We nemen de bekende historie graag met je door en laten je de bijbehorende stukken zien.\n\n## Compleet aangeboden\nBij de motor horen de originele KTM-map, de aanwezige boekjes, twee sleutels, de KTM Key Card en de mobiliteitskaart. Ook de duopassagiersvoorziening met voetsteunen is aanwezig. Daarmee kun je bij de bezichtiging zowel de uitrusting als de meegeleverde documenten en accessoires bekijken.\n\nDe motor staat op Nederlands kenteken. Aflevering vindt plaats met een volle tank Euro 98 en een complete detailing- en poetsbeurt. Vraag ons gerust naar de afleverafspraken en de mogelijkheden voor een aanvullend garantiepakket.\n\n## Bezichtiging op afspraak\nDe vraagprijs van deze KTM 790 Duke bedraagt € 8.745. Wil je de kleurstelling, Akrapovič-uitlaat en Powerparts van dichtbij bekijken en de documentatie doornemen? Bel of app Mazel Automotives voor meer informatie en een bezichtiging op afspraak in Zaandam.',
    opties: [
      'Akrapovič-uitlaat',
      'Volledig KTM Powerparts-pakket',
      'WP-vering en stuurdemper',
      'Track Pack: Track-modus, Launch Control, Anti-Wheelie',
      'Quickshifter+',
      'ABS en Motorcycle Traction Control',
      'Rijmodi: Track, Sport, Street en Rain',
      'Duopassagier met voetsteunen',
    ],
  },
  {
    slug: 'lago-amore-595-tender-2021',
    soort: 'boot',
    merk: 'Lago Amore',
    model: '595 Tender',
    bouwjaar: 2021,
    brandstof: 'Benzine',
    vermogen: 30,
    prijs: 21945,
    fotos: ['/images/lago-amore-595-tender-2021/01.jpg', '/images/lago-amore-595-tender-2021/02.jpg', '/images/lago-amore-595-tender-2021/03.jpg', '/images/lago-amore-595-tender-2021/04.jpg', '/images/lago-amore-595-tender-2021/05.jpg', '/images/lago-amore-595-tender-2021/06.jpg', '/images/lago-amore-595-tender-2021/07.jpg', '/images/lago-amore-595-tender-2021/08.jpg', '/images/lago-amore-595-tender-2021/09.jpg', '/images/lago-amore-595-tender-2021/10.jpg', '/images/lago-amore-595-tender-2021/11.jpg', '/images/lago-amore-595-tender-2021/12.jpg'],
    ondertitel: 'Suzuki 30 pk · vaarbewijsvrij · tot 8 personen',
    omschrijving:
      'Deze Lago Amore 595 Tender uit 2021 combineert een Suzuki 30 pk buitenboordmotor met een ruime zitindeling, een zonnedek en een zwemplateau met zwemtrap. Een stijlvolle tender voor wie graag met familie of vrienden het water op gaat: een rustige tocht door de grachten, een middag op een meer of een dag waarop varen, zwemmen en ontspannen elkaar afwisselen.\n\n## Een tender om samen van te genieten\nDe indeling biedt plaats aan maximaal acht personen. Rond de zitgedeelten is ruimte om samen te varen en bij te praten. De comfortabele zitkussens en het ruime zonnedek maken de boot geschikt voor verschillende manieren om een dag op het water door te brengen.\n\nDe combinatie van de moderne vormgeving en de open indeling geeft de 595 Tender een sportieve, toegankelijke uitstraling. Je kunt de boot gebruiken voor een korte avondtocht, maar ook voor een langere dag met gezelschap en een aantal stops onderweg.\n\n## Suzuki 30 pk en aanwezige onderhoudsstukken\nDe buitenboordmotor is een Suzuki met een vermogen van 30 pk. De motor is recent onderhouden en van nieuwe olie voorzien. De onderhouds- en aankoopfacturen zijn aanwezig en tijdens een bezichtiging in te zien.\n\nOok zijn er onderdelen van de boot vernieuwd, waaronder het cabrio-/afdekzeil. Zo gaat het aanbod verder dan de basisuitvoering: de aanwezige documentatie en de uitgevoerde werkzaamheden geven aanvullende informatie bij je beoordeling van deze tender.\n\n## Zittend of staand varen\nDe moderne stuurconsole is voorzien van een digitaal display. De indeling maakt zowel zittend als staand sturen mogelijk. Tijdens een bezichtiging kun je zelf ervaren hoe de positie achter de console en het overzicht over de boot bij je passen.\n\nDat praktische gebruik is belangrijk wanneer je een tender uitzoekt. Je wilt voldoende ruimte hebben voor je gezelschap en tegelijkertijd prettig kunnen sturen en bewegen in de boot. We laten je daarom graag de complete indeling zien.\n\n## Muziek, zonnedek en gemakkelijk het water in\nHet Bluetooth-multimediasysteem met geïntegreerde luidsprekers maakt het mogelijk om tijdens de vaartocht je eigen muziek af te spelen. Daarnaast is een USB-aansluiting aanwezig en kun je muziek via een geschikte Apple- of Android-telefoon gebruiken.\n\nHet zonnedek biedt ruimte om te ontspannen. Aan de achterzijde vind je een zwemplateau en zwemtrap, zodat zwemmen onderdeel kan zijn van je dag op het water. Juist de combinatie van zitruimte, een zonnedek en toegang tot het water maakt deze tender aantrekkelijk voor recreatief gebruik.\n\n## Verzorging en bescherming\nDe boot is voorzien van een beschermende coating. Die helpt het behandelde oppervlak te beschermen en maakt het onderhoud ervan gemakkelijker. Het recent vernieuwde zeil biedt daarnaast een praktische voorziening voor het afdekken van de boot.\n\nTijdens de bezichtiging nemen we de staat van de boot, het zeil, de kussens, de motor en de aanwezige uitrusting met je door. Je kunt daarbij ook de beschikbare facturen bekijken en je vragen over onderhoud en gebruik stellen.\n\n## Persoonlijk bekijken in Zaandam\nDe vraagprijs van deze Lago Amore 595 Tender bedraagt € 21.945. Inruil en financiering zijn bespreekbaar en export is mogelijk. De precieze mogelijkheden en voorwaarden stemmen we vooraf met je af.\n\nWil je de tender, de zitindeling en de Suzuki-motor van dichtbij bekijken? Bel of app Mazel Automotives voor aanvullende informatie of een bezichtiging op afspraak in Zaandam.',
    opties: [
      'Suzuki 30 pk buitenboordmotor, recent onderhouden',
      'Vaarbewijsvrij bij een maximumsnelheid van 20 km/u',
      'Geschikt voor maximaal 8 personen',
      'Luxe stuurconsole met digitaal display',
      'Staand én zittend varen',
      'Bluetooth-multimediasysteem met geïntegreerde luidsprekers',
      'USB-aansluiting, muziek via Apple en Android',
      'Comfortabele zitkussens',
      'Ruim zonnedek',
      'Zwemplateau met zwemtrap',
      'Recent vernieuwd cabrio-/afdekzeil',
      'Beschermende coating',
      'Onderhouds- en aankoopfacturen aanwezig',
    ],
  },

  // ── Verkocht ──
  { slug: 'verkocht-volvo-xc90-2016', merk: 'Volvo', model: 'XC90', bouwjaar: 2016, verkocht: true, fotos: ['/images/verkocht-volvo-xc90-2016/01.jpg'] },
  { slug: 'verkocht-ford-transit-custom-2015', merk: 'Ford', model: 'Transit Custom', bouwjaar: 2015, verkocht: true, fotos: ['/images/verkocht-ford-transit-custom-2015/02.jpg'] },
  { slug: 'verkocht-peugeot-308-sw-2017', merk: 'Peugeot', model: '308 SW', bouwjaar: 2017, verkocht: true, fotos: ['/images/verkocht-peugeot-308-sw-2017/01.jpg'] },
  { slug: 'verkocht-honda-civic-2013', merk: 'Honda', model: 'Civic', bouwjaar: 2013, verkocht: true, fotos: ['/images/verkocht-honda-civic-2013/01.jpg'] },
  { slug: 'verkocht-hyundai-i10-2011-zwart', merk: 'Hyundai', model: 'i10', bouwjaar: 2011, verkocht: true, fotos: ['/images/verkocht-hyundai-i10-2011-zwart/01.jpg'] },
  { slug: 'verkocht-hyundai-i10-2011', merk: 'Hyundai', model: 'i10', bouwjaar: 2011, verkocht: true, fotos: ['/images/verkocht-hyundai-i10-2011/01.jpg'] },
];

const toonVoorbeelden = process.env.NODE_ENV !== 'production';

export const autos = lijst.filter((a) => toonVoorbeelden || !a.voorbeeld);
export const teKoop = sorteerUitgelicht(autos.filter((a) => !a.verkocht));
export const verkocht = autos.filter((a) => a.verkocht);

function sorteerUitgelicht(l) {
  return [...l].sort((a, b) => Number(!!b.uitgelicht) - Number(!!a.uitgelicht));
}
