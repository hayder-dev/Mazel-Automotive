# Mazel Automotives — website

Next.js 16. De site wordt omgezet naar gewone HTML-, CSS- en JS-bestanden, zodat hij op elk Cloud86-pakket draait.

## Wat zit erin

- **Intro-animatie** met het logo (alleen bij het eerste bezoek)
- **Eigen cursor**: een rode stip met een ring die meezweeft en "Bekijk" laat zien op auto's
- **Rode gloed** die met je muis meebeweegt, en **schuine glazen blokken** die "ademen"
- **Hero-slideshow** met je auto's: 3D-kanteling, automatisch doorschuiven en swipen op mobiel
- **Kruisende banden** die sneller gaan en van richting wisselen als je scrolt
- **Autokaarten** met 3D-kanteling en een lichtvlek
- **Voorraad** met filters op merk, brandstof en prijs, en sorteren
- **Pagina per auto** met fotogalerij, vergroot-weergave, specificaties en een WhatsApp-knop met kant-en-klaar bericht
- **Inruilen**: formulier in 3 stappen met een Nederlandse kentekenplaat. Het kenteken wordt automatisch opgezocht bij de **RDW**
- **Import op maat**: aanvraagformulier in 3 stappen
- **Recent verkocht**: een strook om te slepen
- **Contact**: het telefoonnummer "rolt" als een teller, en "MAZEL" gloeit op onder je muis
- **SEO**: titels, beschrijvingen en Google-gegevens (AutoDealer en Car)
- **Rekening met bezoekers**: werkt met toetsenbord en houdt rekening met "minder beweging"

## Op je Mac starten

```bash
npm install
npm run dev
```

Open daarna http://localhost:3000.

## Auto's toevoegen of verkopen

Alles staat in **`data/autos.js`**. Daar staat bovenin uitgelegd hoe het werkt.

- Foto's zet je in **`public/images/`** (voor de huidige auto's: `car-1.jpg`, `car-2.jpg` en `car-3.jpg`).
- Is een auto verkocht? Zet `verkocht: true`. Hij verhuist dan naar "Recent verkocht".
- De auto's met `voorbeeld: true` zijn nep. Je ziet ze alleen tijdens `npm run dev`, nooit op de live site.

Bedrijfsgegevens zoals telefoon, adres, openingstijden en KvK staan in **`data/site.js`**.

## Live zetten op Cloud86

1. `npm run build`. Er komt een map **`out`**.
2. Log in bij **Mijn Cloud86** en ga naar **Plesk** › **Bestanden** › map **`httpdocs`**.
3. Maak een back-up van wat er nu staat, of verplaats het naar een map `oud`.
4. Upload de **inhoud** van `out` naar `httpdocs`. Je kunt ook de inhoud zippen, uploaden en in Plesk uitpakken. Uploaden met FTP (bijvoorbeeld FileZilla) kan ook.
5. Ga in Plesk naar **Hosting en DNS** › **Hostinginstellingen**, zet **SSL/TLS** aan (Let's Encrypt) en vink de **301-omleiding van HTTP naar HTTPS** aan.
6. Zorg dat de mailbox **info@mazelautomotive.nl** bestaat. Daar komen de formulieren binnen.

> De formulieren gebruiken `public/api/aanvraag.php`. PHP draait niet bij `npm run dev`, dus test de formulieren op de live site.


## Statische publicatie op Cloud86

De bestaande Next.js-site kan ook als zelfstandige HTML/CSS/React-publicatie worden gebouwd:

```sh
npm install
npm run build:cloud86
```

De uitvoer staat in `out-cloud86/` en gebruikt dezelfde pagina’s, gegevens, formulieren en fotogalerij als de Next.js-site. `tools/cloud86-*` levert alleen de koppeling voor gewone HTML-links, statische routes en React-hydratatie. PHP-aanvragen blijven naar `/api/aanvraag.php` gaan.

Bij een inhoudsupdate publiceer je de gegenereerde HTML en nieuwe bestanden in `assets/`. Bestaande `images/`, `fonts/`, `.htaccess` en `api/` op Cloud86 blijven behouden. Maak voor publicatie een reservekopie. De Plesk Git-koppeling volgt `fix-live` en bewaart de broncode buiten de webroot; deze koppeling voert geen build of automatische publicatie uit.

De homepage toont eerst auto’s, met beschikbaarheid op basis van `opBestelling`, en daarna motoren, boten en accessoires. Reviewcitaten in `components/Reviews.js` zijn korte openbare fragmenten met bronverwijzing en controledatum. De schuine glazen achtergrondblokken blijven behouden.
