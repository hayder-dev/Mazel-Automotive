// Mazel Automotives — beheerpagina. Auto's toevoegen en bewerken; opslaan gaat via api.php.
'use strict';

const app = document.getElementById('app');
const staat = { csrf: null, gebruiker: '', autos: [], kop: null, gewijzigd: false };

// ── Hulpjes ────────────────────────────────────────────────

/** Element maken: h('div', { class: 'x', onclick: fn }, kind, 'tekst', ...) */
function h(tag, attrs, ...kinderen) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'value') el.value = v;
    else if (k === 'checked') el.checked = !!v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kinderen.flat()) {
    if (k == null || k === false) continue;
    el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
  return el;
}

function toon(...inhoud) {
  app.replaceChildren(...inhoud);
  window.scrollTo(0, 0);
}

let meldingTimer;
function melding(tekst) {
  const m = document.getElementById('melding');
  m.textContent = tekst;
  m.classList.add('zien');
  clearTimeout(meldingTimer);
  meldingTimer = setTimeout(() => m.classList.remove('zien'), 3200);
}

async function api(actie, { body, formulier, params } = {}) {
  const url = 'api.php?actie=' + actie + (params ? '&' + new URLSearchParams(params) : '');
  const opties = { method: body || formulier ? 'POST' : 'GET', headers: {}, credentials: 'same-origin' };
  if (staat.csrf) opties.headers['X-CSRF'] = staat.csrf;
  if (formulier) opties.body = formulier;
  else if (body) {
    opties.headers['Content-Type'] = 'application/json';
    opties.body = JSON.stringify(body);
  }
  let r;
  try {
    r = await fetch(url, opties);
  } catch {
    throw new Error('Geen verbinding. Controleer je internet en probeer het opnieuw.');
  }
  let d = {};
  try {
    d = await r.json();
  } catch {
    throw new Error('Onverwacht antwoord van de server (' + r.status + ').');
  }
  if (r.status === 401) {
    staat.csrf = null;
    inloggen('Je sessie is verlopen. Log opnieuw in.');
    throw new Error('Niet ingelogd');
  }
  if (!r.ok || d.fout) throw new Error(d.fout || 'Er ging iets mis (' + r.status + ').');
  return d;
}

const euro = (n) => (n == null ? 'Prijs op aanvraag' : '€ ' + Number(n).toLocaleString('nl-NL') + ',-');
const titel = (a) => [a.merk, a.model, a.bouwjaar].filter(Boolean).join(' ');

function foutBlok() {
  return h('p', { class: 'fout', hidden: true, role: 'alert' });
}
function zetFout(el, tekst) {
  el.textContent = tekst;
  el.hidden = !tekst;
  if (tekst) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
}

// ── Start ──────────────────────────────────────────────────

async function start() {
  try {
    const s = await api('staat');
    staat.gebruiker = s.gebruiker;
    if (!s.ingesteld) return instellen();
    if (!s.ingelogd) return inloggen();
    staat.csrf = s.csrf;
    document.getElementById('menu').hidden = false;
    lijst();
  } catch (e) {
    toon(h('p', { class: 'fout' }, e.message));
  }
}

document.getElementById('menu').addEventListener('click', async (e) => {
  const actie = e.target.closest('[data-actie]')?.dataset.actie;
  if (actie === 'uitloggen') {
    if (staat.gewijzigd && !confirm('Je hebt niet-opgeslagen wijzigingen. Toch uitloggen?')) return;
    await api('uitloggen', { body: {} }).catch(() => {});
    staat.csrf = null;
    staat.gewijzigd = false;
    document.getElementById('menu').hidden = true;
    inloggen();
  }
  if (actie === 'instellingen') {
    if (staat.gewijzigd && !confirm('Je hebt niet-opgeslagen wijzigingen. Toch weggaan?')) return;
    instellingen();
  }
});

window.addEventListener('beforeunload', (e) => {
  if (staat.gewijzigd) e.preventDefault();
});

// ── Eerste keer instellen ──────────────────────────────────

function instellen() {
  const fout = foutBlok();
  const code = h('input', { autocomplete: 'off', required: true, placeholder: 'XXXXXX-XXXXXX-XXXXXX-XXXXXX' });
  const ww1 = h('input', { type: 'password', autocomplete: 'new-password', required: true, minlength: 10 });
  const ww2 = h('input', { type: 'password', autocomplete: 'new-password', required: true, minlength: 10 });
  const token = h('input', { type: 'password', autocomplete: 'off', required: true, placeholder: 'github_pat_…' });
  const knop = h('button', { class: 'knop rood', type: 'submit' }, 'Opslaan en inloggen');
  const form = h(
    'form',
    { class: 'kaart smal' },
    h('h1', {}, 'Beheerpagina instellen'),
    h('p', { class: 'sub' }, 'Dit doe je één keer. Daarna log je in met ', h('strong', {}, staat.gebruiker), ' en je wachtwoord.'),
    fout,
    h('label', { class: 'veld' }, h('span', {}, 'Instelcode'), code, h('small', {}, 'De code die je van Claude hebt gekregen.')),
    h('label', { class: 'veld' }, h('span', {}, 'Kies een wachtwoord'), ww1, h('small', {}, 'Minstens 10 tekens.')),
    h('label', { class: 'veld' }, h('span', {}, 'Wachtwoord nog een keer'), ww2),
    h('label', { class: 'veld' }, h('span', {}, 'GitHub-sleutel'), token, h('small', {}, 'Hiermee slaat de beheerpagina je wijzigingen op. De sleutel blijft op de server en wordt nooit getoond.')),
    knop
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (ww1.value !== ww2.value) return zetFout(fout, 'De twee wachtwoorden zijn niet gelijk.');
    knop.disabled = true;
    try {
      const d = await api('instellen', { body: { code: code.value, wachtwoord: ww1.value, token: token.value } });
      staat.csrf = d.csrf;
      document.getElementById('menu').hidden = false;
      melding('Ingesteld. Welkom!');
      lijst();
    } catch (err) {
      zetFout(fout, err.message);
      knop.disabled = false;
    }
  });
  toon(form);
}

// ── Inloggen ───────────────────────────────────────────────

function inloggen(bericht) {
  document.getElementById('menu').hidden = true;
  const fout = foutBlok();
  const naam = h('input', { type: 'email', autocomplete: 'username', required: true, value: staat.gebruiker });
  const ww = h('input', { type: 'password', autocomplete: 'current-password', required: true });
  const knop = h('button', { class: 'knop rood', type: 'submit' }, 'Inloggen');
  const form = h(
    'form',
    { class: 'kaart smal' },
    h('h1', {}, 'Inloggen'),
    h('p', { class: 'sub' }, 'Beheer van de voorraad op mazelautomotive.nl'),
    fout,
    h('label', { class: 'veld' }, h('span', {}, 'Gebruikersnaam'), naam),
    h('label', { class: 'veld' }, h('span', {}, 'Wachtwoord'), ww),
    knop
  );
  if (bericht) zetFout(fout, bericht);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    knop.disabled = true;
    try {
      const d = await api('inloggen', { body: { gebruiker: naam.value, wachtwoord: ww.value } });
      staat.csrf = d.csrf;
      document.getElementById('menu').hidden = false;
      lijst();
    } catch (err) {
      zetFout(fout, err.message);
      knop.disabled = false;
    }
  });
  toon(form);
  (naam.value ? ww : naam).focus();
}

// ── Overzicht ──────────────────────────────────────────────

async function lijst() {
  staat.gewijzigd = false;
  toon(h('p', { class: 'laden' }, 'Auto’s ophalen…'));
  try {
    const d = await api('autos');
    staat.autos = d.autos;
    staat.kop = d.kop;
  } catch (e) {
    if (e.message !== 'Niet ingelogd') toon(h('p', { class: 'fout' }, e.message), h('button', { class: 'knop', onclick: lijst }, 'Opnieuw proberen'));
    return;
  }
  const rij = (a) =>
    h(
      'button',
      { class: 'rij' + (a.verkocht ? ' verkocht-rij' : ''), type: 'button', onclick: () => bewerken(a) },
      a.fotos?.[0] ? h('img', { src: a.fotos[0], alt: '', loading: 'lazy' }) : h('span', { class: 'geen' }),
      h(
        'span',
        {},
        h('strong', {}, titel(a)),
        h(
          'span',
          { class: 'meta' },
          a.uitgelicht && h('span', { class: 'label rood' }, 'Uitgelicht'),
          a.opBestelling && h('span', { class: 'label' }, 'Op bestelling'),
          a.soort === 'set' && h('span', { class: 'label' }, 'Set'),
          [a.km != null ? a.km.toLocaleString('nl-NL') + ' km' : a.kmOpAanvraag ? 'km op aanvraag' : null, a.brandstof, (a.fotos || []).length + ' foto’s']
            .filter(Boolean)
            .join(' · ')
        )
      ),
      h('span', { class: 'prijs' }, a.verkocht ? 'Verkocht' : euro(a.prijs))
    );
  const teKoop = staat.autos.filter((a) => !a.verkocht);
  const verkocht = staat.autos.filter((a) => a.verkocht);
  toon(
    h(
      'div',
      { class: 'kop-rij' },
      h('div', {}, h('h1', {}, 'Voorraad'), h('p', { class: 'sub' }, teKoop.length + ' te koop · ' + verkocht.length + ' verkocht. Klik op een auto om hem te bewerken.')),
      h('button', { class: 'knop rood', type: 'button', onclick: () => bewerken(null) }, '+ Nieuwe auto')
    ),
    h('h2', {}, 'Te koop'),
    h('div', { class: 'lijst' }, teKoop.map(rij)),
    verkocht.length > 0 && h('h2', {}, 'Verkocht (niet zichtbaar op de website)'),
    h('div', { class: 'lijst' }, verkocht.map(rij))
  );
}

// ── Bewerken ───────────────────────────────────────────────

function bewerken(auto) {
  const nieuw = !auto;
  const a = auto ? structuredClone(auto) : { fotos: [] };
  const fout = foutBlok();
  const markeer = () => (staat.gewijzigd = true);

  const invoer = (naam, attrs = {}) => h('input', { name: naam, value: a[naam] ?? '', oninput: markeer, ...attrs });
  const veld = (label, el, hint) => h('label', { class: 'veld' }, h('span', {}, label), el, hint && h('small', {}, hint));
  const lijstje = (id, opties) => h('datalist', { id }, opties.map((o) => h('option', { value: o })));

  const soort = h(
    'select',
    { name: 'soort', onchange: markeer },
    [['', 'Auto'], ['motor', 'Motor'], ['boot', 'Boot'], ['set', 'Onderdeel of set (bijv. wielen)']].map(([w, t]) => h('option', { value: w, selected: (a.soort || '') === w }, t))
  );
  const kmOpAanvraag = h('input', { type: 'checkbox', name: 'kmOpAanvraag', checked: a.kmOpAanvraag, onchange: () => { km.disabled = kmOpAanvraag.checked; markeer(); } });
  const km = invoer('km', { type: 'number', min: 0, step: 1, inputmode: 'numeric', disabled: a.kmOpAanvraag, placeholder: 'bijv. 86467' });
  const vink = (naam, tekst, uitleg) => h('label', { class: 'vinkje' }, h('input', { type: 'checkbox', name: naam, checked: a[naam], onchange: markeer }), h('span', {}, tekst, uitleg && h('small', {}, uitleg)));

  const omschrijving = h('textarea', { name: 'omschrijving', class: 'groot', oninput: markeer });
  omschrijving.value = a.omschrijving || '';
  const opties = h('textarea', { name: 'opties', oninput: markeer, placeholder: 'Apple CarPlay\nStoelverwarming\n…' });
  opties.value = (a.opties || []).join('\n');

  // Foto's
  const fotos = (a.fotos || []).map((pad) => ({ type: 'bestaand', pad, url: pad }));
  const fotoRaster = h('div', { class: 'fotos' });
  const kiezer = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
  kiezer.addEventListener('change', async () => {
    const bestanden = [...kiezer.files];
    kiezer.value = '';
    for (const f of bestanden) await fotoToevoegen(f);
  });

  async function fotoToevoegen(bestand, vervang) {
    const item = { type: 'nieuw', id: null, url: null, bezig: 'Verkleinen…' };
    if (vervang) fotos.splice(fotos.indexOf(vervang), 1, item);
    else fotos.push(item);
    markeer();
    tekenFotos();
    try {
      const blob = bestand instanceof Blob && bestand.type === 'image/jpeg' && vervang ? bestand : await verkleinen(bestand);
      item.url = URL.createObjectURL(blob);
      item.blob = blob;
      item.bezig = 'Uploaden…';
      tekenFotos();
      const fd = new FormData();
      fd.append('foto', blob, 'foto.jpg');
      const d = await api('foto', { formulier: fd });
      item.id = d.id;
      item.bezig = null;
    } catch (e) {
      fotos.splice(fotos.indexOf(item), 1);
      melding('Foto mislukt: ' + e.message);
    }
    tekenFotos();
  }

  let sleepItem = null;
  function tekenFotos() {
    fotoRaster.replaceChildren(
      ...fotos.map((f, i) => {
        const kaart = h(
          'div',
          { class: 'foto', draggable: !f.bezig },
          f.url ? h('img', { src: f.url, alt: 'Foto ' + (i + 1) }) : h('div', { style: 'aspect-ratio:4/3' }),
          h('span', { class: 'nr' }, i === 0 ? 'Hoofdfoto' : String(i + 1)),
          f.bezig && h('div', { class: 'bezig' }, f.bezig),
          h(
            'div',
            { class: 'knoppen' },
            h('button', { type: 'button', title: 'Naar links', 'aria-label': 'Naar links', disabled: i === 0, onclick: () => verplaats(i, i - 1) }, '←'),
            h('button', { type: 'button', title: 'Vervagen (kenteken, VIN, kilometerstand)', disabled: !!f.bezig, onclick: () => vervagen(f) }, 'Vervaag'),
            h('button', { type: 'button', title: 'Naar rechts', 'aria-label': 'Naar rechts', disabled: i === fotos.length - 1, onclick: () => verplaats(i, i + 1) }, '→'),
            h('button', { type: 'button', class: 'weg', title: 'Verwijderen', 'aria-label': 'Foto verwijderen', onclick: () => { fotos.splice(i, 1); markeer(); tekenFotos(); } }, '✕')
          )
        );
        kaart.addEventListener('dragstart', () => { sleepItem = f; kaart.classList.add('slepen'); });
        kaart.addEventListener('dragend', () => { sleepItem = null; tekenFotos(); });
        kaart.addEventListener('dragover', (e) => { e.preventDefault(); kaart.classList.add('erover'); });
        kaart.addEventListener('dragleave', () => kaart.classList.remove('erover'));
        kaart.addEventListener('drop', (e) => {
          e.preventDefault();
          if (sleepItem && sleepItem !== f) verplaats(fotos.indexOf(sleepItem), i);
        });
        return kaart;
      }),
      h('label', { class: 'toevoegen' }, h('strong', {}, '+'), 'Foto’s toevoegen', h('small', {}, 'Je kunt er meerdere tegelijk kiezen'), kiezer)
    );
  }
  function verplaats(van, naar) {
    if (naar < 0 || naar >= fotos.length) return;
    const [f] = fotos.splice(van, 1);
    fotos.splice(naar, 0, f);
    markeer();
    tekenFotos();
  }
  function vervagen(f) {
    vervaagVenster(f.blob || f.url, (blob) => fotoToevoegen(blob, f));
  }
  tekenFotos();

  const form = h(
    'form',
    { novalidate: true },
    h(
      'div',
      { class: 'kop-rij' },
      h('div', {}, h('h1', {}, nieuw ? 'Nieuwe auto' : titel(a)), !nieuw && h('p', { class: 'sub' }, h('a', { href: '/voorraad/' + a.slug + '/', target: '_blank', rel: 'noopener' }, 'Bekijk op de website ↗')))
    ),
    fout,
    h(
      'section',
      { class: 'kaart' },
      h('h2', { style: 'margin-top:0' }, 'Gegevens'),
      h(
        'div',
        { class: 'raster' },
        veld('Soort', soort),
        veld('Merk *', invoer('merk', { required: true, placeholder: 'bijv. Tesla' })),
        veld('Model *', invoer('model', { required: true, placeholder: 'bijv. Model Y Long Range' })),
        veld('Bouwjaar', invoer('bouwjaar', { type: 'number', min: 1900, max: 2100, inputmode: 'numeric' })),
        h('div', { class: 'veld' }, h('span', {}, 'Kilometerstand'), km, h('label', { class: 'vinkje', style: 'margin:2px 0 0' }, kmOpAanvraag, h('span', {}, 'Km op aanvraag'))),
        veld('Prijs (€)', invoer('prijs', { type: 'number', min: 1, step: 1, inputmode: 'numeric' }), 'Leeg laten = prijs op aanvraag'),
        veld('Brandstof', invoer('brandstof', { list: 'lijst-brandstof' })),
        veld('Transmissie', invoer('transmissie', { list: 'lijst-transmissie' })),
        veld('Vermogen (pk)', invoer('vermogen', { type: 'number', min: 1, inputmode: 'numeric' })),
        veld('Kleur', invoer('kleur')),
        veld('APK geldig tot', invoer('apk', { placeholder: 'bijv. 1 februari 2027' }))
      ),
      lijstje('lijst-brandstof', ['Benzine', 'Diesel', 'Elektrisch', 'Hybride', 'Plug-in hybride', 'LPG']),
      lijstje('lijst-transmissie', ['Automaat', 'Handgeschakeld (5)', 'Handgeschakeld (6)'])
    ),
    h(
      'section',
      { class: 'kaart', style: 'margin-top:16px' },
      h('h2', { style: 'margin-top:0' }, 'Foto’s'),
      h('p', { class: 'sub' }, 'De eerste foto is de hoofdfoto. Sleep de foto’s of gebruik de pijltjes om de volgorde te veranderen. Met “Vervaag” maak je een kenteken, VIN of kilometerstand onleesbaar.'),
      fotoRaster
    ),
    h(
      'section',
      { class: 'kaart', style: 'margin-top:16px' },
      h('h2', { style: 'margin-top:0' }, 'Tekst'),
      veld('Korte regel onder de titel', invoer('ondertitel', { placeholder: 'bijv. Long Range · Dual Motor AWD · dealeronderhouden' })),
      veld('Omschrijving', omschrijving, 'Tip: begin een regel met ## voor een tussenkop en met - voor een opsommingsteken. Laat een lege regel tussen alinea’s.'),
      veld('Opties en uitrusting', opties, 'Eén optie per regel.')
    ),
    h(
      'section',
      { class: 'kaart', style: 'margin-top:16px' },
      h('h2', { style: 'margin-top:0' }, 'Weergave'),
      vink('uitgelicht', 'Uitgelicht', 'Groot bovenaan de voorraad. Kan maar bij één auto tegelijk.'),
      vink('opBestelling', 'Op bestelling (import)', 'Laat zien dat de auto nog geïmporteerd moet worden.'),
      vink('verkocht', 'Verkocht', 'De auto verdwijnt van de website, maar blijft hier bewaard.')
    )
  );

  const opslaanKnop = h('button', { class: 'knop rood', type: 'button' }, 'Opslaan en live zetten');
  const acties = h(
    'div',
    { class: 'acties' },
    !nieuw && h('button', { class: 'knop gevaar links', type: 'button', onclick: verwijderen }, 'Verwijderen'),
    h('button', { class: 'knop licht', type: 'button', onclick: () => { if (!staat.gewijzigd || confirm('Wijzigingen niet opslaan?')) lijst(); } }, 'Annuleren'),
    opslaanKnop
  );

  opslaanKnop.addEventListener('click', async () => {
    zetFout(fout, '');
    const v = (n) => form.elements[n];
    if (!v('merk').value.trim() || !v('model').value.trim()) return zetFout(fout, 'Vul in elk geval het merk en het model in.');
    if (fotos.some((f) => f.bezig)) return zetFout(fout, 'Wacht even tot alle foto’s zijn geüpload.');
    if (!fotos.length && !confirm('Er zijn geen foto’s. Toch opslaan?')) return;
    const gegevens = {
      soort: v('soort').value,
      merk: v('merk').value,
      model: v('model').value,
      bouwjaar: v('bouwjaar').value,
      km: v('km').value,
      kmOpAanvraag: v('kmOpAanvraag').checked,
      prijs: v('prijs').value,
      brandstof: v('brandstof').value,
      transmissie: v('transmissie').value,
      vermogen: v('vermogen').value,
      kleur: v('kleur').value,
      apk: v('apk').value,
      ondertitel: v('ondertitel').value,
      omschrijving: v('omschrijving').value,
      opties: v('opties').value.split('\n'),
      uitgelicht: v('uitgelicht').checked,
      opBestelling: v('opBestelling').checked,
      verkocht: v('verkocht').checked,
    };
    opslaanKnop.disabled = true;
    opslaanKnop.textContent = 'Opslaan…';
    try {
      const d = await api('opslaan', {
        body: { slug: nieuw ? null : a.slug, auto: gegevens, fotos: fotos.map((f) => (f.type === 'bestaand' ? { type: 'bestaand', pad: f.pad } : { type: 'nieuw', id: f.id })) },
      });
      staat.gewijzigd = false;
      voortgang(d.sha, titel(gegevens) + ' is opgeslagen');
    } catch (e) {
      zetFout(fout, e.message);
      opslaanKnop.disabled = false;
      opslaanKnop.textContent = 'Opslaan en live zetten';
    }
  });

  async function verwijderen() {
    if (!confirm('Weet je zeker dat je ' + titel(a) + ' helemaal wilt verwijderen, met alle foto’s?\n\nTip: zet een verkochte auto liever op “Verkocht”, dan verdwijnt hij van de website maar blijft hij hier bewaard.')) return;
    try {
      const d = await api('verwijderen', { body: { slug: a.slug } });
      staat.gewijzigd = false;
      voortgang(d.sha, titel(a) + ' is verwijderd');
    } catch (e) {
      zetFout(fout, e.message);
    }
  }

  staat.gewijzigd = false;
  toon(form, acties);
}

// ── Foto verkleinen (max. 1800 px) en zonder metadata opslaan ─────

async function verkleinen(bestand) {
  const bron = await createImageBitmap(bestand, { imageOrientation: 'from-image' }).catch(() => null);
  if (!bron) throw new Error('Dit bestand kan niet als foto gelezen worden.');
  const max = 1800;
  const schaal = Math.min(1, max / Math.max(bron.width, bron.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bron.width * schaal);
  c.height = Math.round(bron.height * schaal);
  c.getContext('2d').drawImage(bron, 0, 0, c.width, c.height);
  return new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.88));
}

// ── Vervagen: sleep rechthoeken over kenteken, VIN of kilometerstand ─────

async function vervaagVenster(bron, klaar) {
  const beeld = await createImageBitmap(bron instanceof Blob ? bron : await (await fetch(bron)).blob());
  const c = h('canvas');
  c.width = beeld.width;
  c.height = beeld.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(beeld, 0, 0);
  const vlakken = [];
  let start = null;
  let huidig = null;

  const teken = () => {
    ctx.drawImage(beeld, 0, 0);
    for (const v of vlakken) vervaag(v);
    if (huidig) {
      ctx.strokeStyle = '#e30613';
      ctx.lineWidth = Math.max(3, c.width / 400);
      ctx.strokeRect(huidig.x, huidig.y, huidig.w, huidig.h);
    }
  };
  const vervaag = ({ x, y, w, h: hoogte }) => {
    if (w < 4 || hoogte < 4) return;
    const t = document.createElement('canvas');
    t.width = w;
    t.height = hoogte;
    const tc = t.getContext('2d');
    // Eerst sterk verkleinen en weer vergroten (blokjes), daarna vervagen: niet terug te halen.
    const k = document.createElement('canvas');
    k.width = Math.max(1, Math.round(w / 18));
    k.height = Math.max(1, Math.round(hoogte / 18));
    k.getContext('2d').drawImage(c, x, y, w, hoogte, 0, 0, k.width, k.height);
    tc.imageSmoothingEnabled = true;
    tc.filter = 'blur(6px)';
    tc.drawImage(k, -6, -6, w + 12, hoogte + 12);
    ctx.drawImage(t, x, y);
  };
  const punt = (e) => {
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };
  c.addEventListener('pointerdown', (e) => {
    c.setPointerCapture(e.pointerId);
    start = punt(e);
  });
  c.addEventListener('pointermove', (e) => {
    if (!start) return;
    const p = punt(e);
    huidig = { x: Math.round(Math.min(p.x, start.x)), y: Math.round(Math.min(p.y, start.y)), w: Math.round(Math.abs(p.x - start.x)), h: Math.round(Math.abs(p.y - start.y)) };
    teken();
  });
  c.addEventListener('pointerup', () => {
    if (huidig && huidig.w > 4 && huidig.h > 4) vlakken.push(huidig);
    start = huidig = null;
    teken();
  });

  const sluit = () => venster.remove();
  const venster = h(
    'div',
    { class: 'venster', role: 'dialog', 'aria-modal': 'true' },
    h(
      'div',
      { class: 'venster-in' },
      h('h2', { style: 'margin:0' }, 'Vervagen'),
      h('p', { class: 'sub', style: 'margin:4px 0 0' }, 'Sleep met je muis of vinger een vak over het kenteken, het VIN of de kilometerstand. Je kunt meerdere vakken maken.'),
      c,
      h(
        'div',
        { class: 'acties', style: 'position:static;margin:0;padding:0;border:0;background:none' },
        h('button', { class: 'knop licht links', type: 'button', onclick: () => { vlakken.pop(); teken(); } }, 'Laatste ongedaan maken'),
        h('button', { class: 'knop licht', type: 'button', onclick: sluit }, 'Annuleren'),
        h(
          'button',
          {
            class: 'knop rood',
            type: 'button',
            onclick: () => {
              if (!vlakken.length) return sluit();
              teken();
              c.toBlob((b) => { sluit(); klaar(b); }, 'image/jpeg', 0.9);
            },
          },
          'Klaar'
        )
      )
    )
  );
  document.body.append(venster);
}

// ── Voortgang: bouwen en live zetten ──────────────────────

function voortgang(sha, kop) {
  const stappen = ['Opgeslagen', 'Website bouwen (duurt 1 à 3 minuten)', 'Live zetten'].map((t) => h('li', {}, t));
  const tekst = h('p', { class: 'sub' }, 'Je kunt dit venster openlaten. Sluit je het, dan wordt de wijziging alsnog live gezet zodra de bouw klaar is.');
  const knop = h('button', { class: 'knop', type: 'button', onclick: lijst }, 'Terug naar de voorraad');
  toon(h('div', { class: 'kaart smal' }, h('h1', {}, kop), h('ul', { class: 'stappen' }, stappen), tekst, knop));
  stappen[0].className = 'klaar';
  stappen[1].className = 'bezig';
  let pogingen = 0;
  const volgende = async () => {
    if (!document.body.contains(knop)) return; // gebruiker is weggenavigeerd
    pogingen++;
    try {
      const d = await api('voortgang', { params: { sha } });
      if (d.fase === 'mislukt') {
        stappen[1].className = '';
        tekst.replaceChildren('Het bouwen is mislukt. Je wijziging is wel opgeslagen. Laat het Claude weten, dan zoeken we uit wat er mis ging.');
        return;
      }
      if (d.fase === 'gebouwd' || d.fase === 'nieuwer') {
        stappen[1].className = 'klaar';
        stappen[2].className = 'bezig';
        const r = await api('livezetten', { body: { live: d.live } });
        if (r.status === 'live' || r.status === 'al-live') {
          stappen[2].className = 'klaar';
          tekst.replaceChildren('Klaar! De wijziging staat op mazelautomotive.nl. Ververs de website als je hem al open had.');
          melding('Staat live');
          return;
        }
      }
    } catch (e) {
      if (pogingen > 3) tekst.replaceChildren(e.message);
    }
    if (pogingen < 120) setTimeout(volgende, 6000);
    else tekst.replaceChildren('Dit duurt langer dan normaal. Je wijziging is opgeslagen; kijk over een paar minuten op de website.');
  };
  setTimeout(volgende, 8000);
}

// ── Instellingen ───────────────────────────────────────────

function instellingen() {
  staat.gewijzigd = false;
  const fout = foutBlok();
  const huidig = h('input', { type: 'password', autocomplete: 'current-password', required: true });
  const nieuw1 = h('input', { type: 'password', autocomplete: 'new-password', minlength: 10 });
  const token = h('input', { type: 'password', autocomplete: 'off', placeholder: 'github_pat_…' });
  const knop = h('button', { class: 'knop rood', type: 'submit' }, 'Opslaan');
  const form = h(
    'form',
    { class: 'kaart smal' },
    h('h1', {}, 'Instellingen'),
    h('p', { class: 'sub' }, 'Vul alleen in wat je wilt veranderen.'),
    fout,
    h('label', { class: 'veld' }, h('span', {}, 'Huidig wachtwoord'), huidig),
    h('label', { class: 'veld' }, h('span', {}, 'Nieuw wachtwoord'), nieuw1, h('small', {}, 'Minstens 10 tekens. Leeg laten = niet veranderen.')),
    h('label', { class: 'veld' }, h('span', {}, 'Nieuwe GitHub-sleutel'), token, h('small', {}, 'Alleen nodig als de oude is verlopen.')),
    h('div', { style: 'display:flex;gap:8px' }, h('button', { class: 'knop licht', type: 'button', onclick: lijst }, 'Terug'), knop)
  );
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    knop.disabled = true;
    try {
      await api('sleutel', { body: { wachtwoord: huidig.value, nieuwWachtwoord: nieuw1.value, token: token.value } });
      melding('Opgeslagen');
      lijst();
    } catch (err) {
      zetFout(fout, err.message);
      knop.disabled = false;
    }
  });
  toon(form);
}

start();
