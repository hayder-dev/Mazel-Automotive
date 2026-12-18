import { teKoop } from '@/data/autos';
import { site } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const vast = ['/', '/voorraad/', '/import/', '/inruilen/', '/garantie/', '/contact/', '/privacy/'];
  return [...vast, ...teKoop.map((a) => `/voorraad/${a.slug}/`)].map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
