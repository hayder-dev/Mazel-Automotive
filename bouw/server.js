import { renderToString } from 'react-dom/server';
import { Chrome, pagina } from './tree';
import { metadata as voorraadMeta } from '@/app/voorraad/page';
import { generateMetadata as autoMeta } from '@/app/voorraad/[slug]/page';
import { metadata as importMeta } from '@/app/import/page';
import { metadata as inruilMeta } from '@/app/inruilen/page';
import { metadata as contactMeta } from '@/app/contact/page';
import { metadata as garantieMeta } from '@/app/garantie/page';
import { metadata as privacyMeta } from '@/app/privacy/page';
import { metadata as overMeta } from '@/app/over-ons/page';
import { metadata as bedanktMeta } from '@/app/bedankt/page';
import { teKoop } from '@/data/autos';
import { site } from '@/data/site';

import { pakketten, garantieVanaf } from '@/data/garantie';
import { algemeneVragen } from '@/data/vragen';
export { teKoop, site, pakketten, garantieVanaf, algemeneVragen };

export async function render(route, pad, slug) {
  globalThis.__pad = pad;
  const inhoud = await pagina(route, slug);
  const html = renderToString(<Chrome>{inhoud}</Chrome>);
  let meta = {};
  if (route === 'voorraad') meta = voorraadMeta;
  if (route === 'auto') meta = await autoMeta({ params: Promise.resolve({ slug }) });
  if (route === 'import') meta = importMeta;
  if (route === 'inruilen') meta = inruilMeta;
  if (route === 'contact') meta = contactMeta;
  if (route === 'garantie') meta = garantieMeta;
  if (route === 'privacy') meta = privacyMeta;
  if (route === 'over-ons') meta = overMeta;
  if (route === 'bedankt') meta = bedanktMeta;
  if (route === '404') meta = { title: 'Pagina niet gevonden', robots: { index: false } };
  return { html, meta };
}
