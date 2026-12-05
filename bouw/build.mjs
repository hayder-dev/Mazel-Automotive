// Bouwt de statische site: node bouw/build.mjs  →  map out/
// Benodigd: Node 20+, Python 3 met Pillow, en `npm ci` in de map bouw/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HIER, '..');
const OUT = process.env.OUT || path.join(SRC, 'out');
const MODULES = process.env.MODULES || path.join(HIER, 'node_modules');
const esbuild = await import(path.join(MODULES, 'esbuild/lib/main.js'));
process.chdir(HIER);
fs.rmSync(OUT, { recursive: true, force: true });
// WebP-versies van nieuwe foto's maken (in de repo, zodat ze worden meegecommit)
{
  const { execSync } = await import('node:child_process');
  console.log(execSync(`python3 ${SRC}/tools/webp.py`).toString().trim());
}
fs.mkdirSync(OUT, { recursive: true });

const gemeen = {
  bundle: true,
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  nodePaths: [MODULES],
  tsconfig: `${SRC}/jsconfig.json`,
  alias: { 'next/link': './link.js', 'next/navigation': './navigation.js' },
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
  absWorkingDir: HIER,
};

// 1. Browserbundel (JS + CSS), met hash in de naam voor caching
const client = await esbuild.build({
  ...gemeen,
  entryPoints: { app: 'client.js' },
  outdir: `${OUT}/assets`,
  entryNames: '[name]-[hash]',
  format: 'esm',
  minify: true,
  target: ['es2020', 'safari15'],
  metafile: true,
});
const bestanden = Object.keys(client.metafile.outputs).map((f) => path.basename(f));
const js = bestanden.find((f) => f.endsWith('.js'));
const css = bestanden.find((f) => f.endsWith('.css'));

// 2. Serverbundel om HTML vooraf te renderen
await esbuild.build({
  ...gemeen,
  entryPoints: ['server.js'],
  outfile: path.join(HIER, '.server.mjs'),
  platform: 'node',
  format: 'esm',
  loader: { '.js': 'jsx', '.css': 'empty' },
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" },
});
const { render, teKoop, site, pakketten, garantieVanaf, algemeneVragen } = await import(path.join(HIER, '.server.mjs') + '?' + Date.now());

const routes = [
  ['home', '/'],
  ['voorraad', '/voorraad/'],
  ...teKoop.map((a) => ['auto', `/voorraad/${a.slug}/`, a.slug]),
  ['import', '/import/'],
  ['inruilen', '/inruilen/'],
  ['garantie', '/garantie/'],
  ['privacy', '/privacy/'],
  ['over-ons', '/over-ons/'],
  ['contact', '/contact/'],
  ['bedankt', '/bedankt/'],
  ['404', '/404/'],
];

// Lettertypes staan op onze eigen server (geen Google Fonts meer)
const fontFaces = [
  ['Barlow Condensed', 600, 'barlow-condensed-600-v1'],
  ['Barlow Condensed', 700, 'barlow-condensed-700-v1'],
  ['Barlow Condensed', 800, 'barlow-condensed-800-v1'],
  ['Inter', '400 700', 'inter-var-v1'],
  ['Jost', '300 500', 'jost-var-v1'],
]
  .map(([f, w, b]) => `@font-face{font-family:'${f}';font-style:normal;font-weight:${w};font-display:swap;src:url(/fonts/${b}.woff) format('woff')}`)
  .join('');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const standaardTitel = 'Mazel Automotives | Occasions, import en inruil in Zaandam';
const standaardOmschrijving =
  'Mazel Automotives in Zaandam: goede occasions met een eerlijk verhaal en een duidelijke prijs, import op maat, inruil en garantiepakketten. Bel of app 06 84 49 13 76.';
const bedrijf = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AutoDealer',
      '@id': `${site.url}/#bedrijf`,
      name: site.naam,
      legalName: site.bedrijf,
      url: `${site.url}/`,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/og.jpg`,
      description: standaardOmschrijving,
      telephone: '+31684491376',
      email: site.email,
      priceRange: '€€',
      currenciesAccepted: 'EUR',
      areaServed: [
        { '@type': 'City', name: 'Zaandam' },
        { '@type': 'AdministrativeArea', name: 'Zaanstad' },
        { '@type': 'AdministrativeArea', name: 'Noord-Holland' },
        { '@type': 'Country', name: 'Nederland' },
      ],
      address: { '@type': 'PostalAddress', streetAddress: site.adres.straat, postalCode: site.adres.postcodePlaats.slice(0, 7), addressLocality: site.adres.postcodePlaats.slice(8), addressRegion: 'Noord-Holland', addressCountry: 'NL' },
      ...(site.geo && { geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng }, hasMap: site.kaartUrl }),
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
      ],
      identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: site.kvk },
      sameAs: (site.beoordelingen || []).map((b) => b.url),
      knowsAbout: ['occasions', 'auto import', 'auto inruilen', 'elektrische auto\'s', 'Tesla', 'garantie op occasions'],
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.naam,
      inLanguage: 'nl-NL',
      publisher: { '@id': `${site.url}/#bedrijf` },
    },
  ],
};

for (const [route, pad, slug] of routes) {
  const { html, meta } = await render(route, pad, slug);
  const titel = meta.title ? `${meta.title} | Mazel Automotives` : standaardTitel;
  const omschrijving = meta.description || standaardOmschrijving;
  const noindex = meta.robots && meta.robots.index === false;
  const ogBeeld = meta.openGraph?.images?.[0];
  const pagina = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(omschrijving)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site.url}${route === '404' ? '/' : pad}">`}
<meta name="theme-color" content="#050505">
${noindex ? '' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
<link rel="alternate" hreflang="nl-NL" href="${site.url}${pad}">
<meta property="og:type" content="${meta.openGraph?.type || 'website'}">
<meta property="og:locale" content="nl_NL">
<meta property="og:site_name" content="Mazel Automotives">
<meta property="og:title" content="${esc(titel)}">
<meta property="og:description" content="${esc(omschrijving)}">
<meta property="og:url" content="${site.url}${pad}">
<meta property="og:image" content="${site.url}${ogBeeld || '/og.jpg'}">
${ogBeeld ? '' : '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">'}
<meta property="og:image:alt" content="${esc(titel)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(titel)}">
<meta name="twitter:description" content="${esc(omschrijving)}">
<meta name="twitter:image" content="${site.url}${ogBeeld || '/og.jpg'}">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/inter-var-v1.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/fonts/barlow-condensed-800-v1.woff" as="font" type="font/woff" crossorigin>
<style>${fontFaces}</style>
<style>:root{--font-kop:'Barlow Condensed';--font-tekst:'Inter';--font-logo:'Jost'}</style>
<link rel="stylesheet" href="/assets/${css}">
<script>try{if(sessionStorage.getItem('mazel-intro'))document.documentElement.dataset.gezien='1'}catch(e){}</script>
<noscript><style>.loader{display:none!important}[data-reveal],.hero-in,.regel>span,.autogrid .kaart{opacity:1!important;translate:none!important;transform:none!important}</style></noscript>
<script type="module" src="/assets/${js}"></script>
<script type="application/ld+json">${JSON.stringify(bedrijf)}</script>
</head>
<body>
<div id="root" data-route="${route}" data-pad="${pad}"${slug ? ` data-slug="${slug}"` : ''}>${html}</div>
</body>
</html>
`;
  const doel = route === '404' ? `${OUT}/404.html` : `${OUT}${pad}index.html`;
  fs.mkdirSync(path.dirname(doel), { recursive: true });
  fs.writeFileSync(doel, pagina);
  console.log('✓', pad, (pagina.length / 1024).toFixed(1) + ' KB');
}

// 3. Publieke bestanden (PHP-formulier, .htaccess, icoon, foto's)
fs.cpSync(`${SRC}/public`, OUT, { recursive: true });
fs.copyFileSync(`${SRC}/app/icon.svg`, `${OUT}/icon.svg`);
// CSP: hash van elk inline-script in de HTML berekenen en in .htaccess zetten
{
  const crypto = await import('node:crypto');
  const html = fs.readFileSync(`${OUT}/index.html`, 'utf8');
  const hashes = [...new Set([...html.matchAll(/<script>([^<]*)<\/script>/g)].map((m) => `'sha256-${crypto.createHash('sha256').update(m[1]).digest('base64')}'`))];
  const ht = `${OUT}/.htaccess`;
  fs.writeFileSync(ht, fs.readFileSync(ht, 'utf8').replace('__CSP_SCRIPT__', hashes.join(' ')));
  console.log('csp:', hashes.join(' '));
}
fs.rmSync(`${OUT}/images/.gitkeep`, { force: true });
fs.rmSync(`${OUT}/mazel-nextjs`, { recursive: true, force: true });
console.log('assets:', js, css);

// 4. Sitemap en robots.txt voor Google
const vandaag = new Date().toISOString().slice(0, 10);
const inSitemap = routes.filter(([r]) => !['bedankt', '404'].includes(r));
const prio = (r, p) => (p === '/' ? '1.0' : r === 'voorraad' || r === 'auto' ? '0.9' : r === 'privacy' ? '0.3' : '0.7');
const autoVan = (slug) => teKoop.find((a) => a.slug === slug);
const xmlEsc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
fs.writeFileSync(
  `${OUT}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${inSitemap
  .map(([r, p, slug]) => {
    const a = slug && autoVan(slug);
    const beelden = a ? a.fotos.slice(0, 10).map((f) => `<image:image><image:loc>${site.url}${f}</image:loc></image:image>`).join('') : '';
    return `  <url><loc>${site.url}${p}</loc><lastmod>${vandaag}</lastmod><priority>${prio(r, p)}</priority>${beelden}</url>`;
  })
  .join('\n')}
</urlset>
`
);
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
fs.writeFileSync(
  `${OUT}/robots.txt`,
  `User-agent: *\nAllow: /\nDisallow: /bedankt/\nDisallow: /api/\nDisallow: /beheer/\n\n${aiBots.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /bedankt/\nDisallow: /api/\nDisallow: /beheer/`).join('\n\n')}\n\nSitemap: ${site.url}/sitemap.xml\n`
);
// llms.txt: korte, feitelijke samenvatting voor AI-zoekmachines
const prijsTekst = (p) => (p == null ? 'prijs op aanvraag' : `€ ${p.toLocaleString('nl-NL')}`);
fs.writeFileSync(
  `${OUT}/llms.txt`,
  `# ${site.naam}

> ${site.naam} (handelsnaam van ${site.bedrijf}) is een autobedrijf in Zaandam (Noord-Holland) voor occasions, auto-import op maat en inruil. Adres: ${site.adres.straat}, ${site.adres.postcodePlaats}. Telefoon en WhatsApp: ${site.telefoon}. E-mail: ${site.email}. KvK: ${site.kvk}.

## Bedrijfsgegevens
- Openingstijden: maandag t/m vrijdag 09:00–17:00, zaterdag en zondag op afspraak
- Diensten: verkoop van occasions (auto's, elektrische auto's, motoren en boten), auto-import op maat, inruil en inkoop tegen handelswaarde, aflevering aan huis, tenaamstelling
- Importauto's: wij regelen transport, keuring en tenaamstelling op naam van de koper, die daarmee de eerste eigenaar in Nederland is
- Beoordelingen: ${(site.beoordelingen || []).map((b) => `${b.naam} ${b.score} uit 5 (${b.aantal} reviews)`).join(', ')}; klanten noemen het bedrijf vooral snel, vriendelijk en attent
- Bezichtiging of proefrit: op afspraak, aan te vragen via de pagina van elke auto

## Garantiepakketten (bij auto's vanaf € ${garantieVanaf.toLocaleString('nl-NL')})
${pakketten.map((p) => `- ${p.naam}: ${prijsTekst(p.prijs)}, ${p.maanden} maanden garantie op motor en versnellingsbak. ${p.punten.slice(1).join('; ')}${p.keuze ? `; plus naar keuze: ${p.keuze.opties.map(([t, o]) => `${t.toLowerCase()} (${o.toLowerCase()})`).join(' of ')}` : ''}`).join('\n')}

## Actuele voorraad
${teKoop.map((a) => `- [${a.merk} ${a.model}${a.bouwjaar ? ` ${a.bouwjaar}` : ''}](${site.url}/voorraad/${a.slug}/): ${prijsTekst(a.prijs)}${a.ondertitel ? `. ${a.ondertitel}` : ''}`).join('\n')}

## Pagina's
- [Voorraad](${site.url}/voorraad/): alle occasions te koop
- [Import op maat](${site.url}/import/): auto laten importeren
- [Inruilen](${site.url}/inruilen/): vrijblijvend bod op je auto
- [Garantie](${site.url}/garantie/): garantiepakketten Brons, Zilver en Goud
- [Contact](${site.url}/contact/): adres, route en contactgegevens
- [Over ons](${site.url}/over-ons/): wie wij zijn en waar je op kunt rekenen

## Veelgestelde vragen
${algemeneVragen.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}
`
);
console.log('sitemap:', inSitemap.length, 'pagina\'s');
