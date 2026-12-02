import { createElement } from 'react';
import SiteShell from '../components/SiteShell';
import * as Home from '../app/page';
import * as Voorraad from '../app/voorraad/page';
import * as Import from '../app/import/page';
import * as Inruilen from '../app/inruilen/page';
import * as Garantie from '../app/garantie/page';
import * as OverOns from '../app/over-ons/page';
import * as Contact from '../app/contact/page';
import * as Privacy from '../app/privacy/page';
import * as Bedankt from '../app/bedankt/page';
import * as Detail from '../app/voorraad/[slug]/page';
import NotFound from '../app/not-found';
import { teKoop } from '../data/autos';
import { setPath } from './cloud86-navigation';
const paginas = { '/': Home, '/voorraad/': Voorraad, '/import/': Import, '/inruilen/': Inruilen, '/garantie/': Garantie, '/over-ons/': OverOns, '/contact/': Contact, '/privacy/': Privacy, '/bedankt/': Bedankt };
export const routes = [...Object.keys(paginas), ...teKoop.map((a) => `/voorraad/${a.slug}/`), '/404/'];
function route(path) {
  const normal = `${path.replace(/\/+$/, '')}/`;
  const slug = normal.match(/^\/voorraad\/([^/]+)\/$/)?.[1];
  const detail = slug && teKoop.some((a) => a.slug === slug);
  return { page: paginas[normal] || (detail ? Detail : { default: NotFound, metadata: { title: 'Pagina niet gevonden', robots: { index: false } } }), params: { slug } };
}
export async function metadata(path) { const r = route(path); return r.page.generateMetadata ? await r.page.generateMetadata({ params: r.params }) : r.page.metadata || {}; }
export default function App({ path = typeof window !== 'undefined' ? window.location.pathname : '/' }) {
  setPath(path);
  const r = route(path);
  return <SiteShell>{createElement(r.page.default, { params: r.params })}</SiteShell>;
}
