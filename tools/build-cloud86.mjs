import { build } from 'esbuild';
import { readFile, mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);
const out = path.join(root, 'out-cloud86');
const temporary = path.join(root, '.cloud86-build');
await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, 'assets'), { recursive: true });
await mkdir(temporary, { recursive: true });
const options = {
  bundle: true, jsx: 'automatic', loader: { '.js': 'jsx' }, define: { 'process.env.NODE_ENV': '"production"' },
  alias: { '@': root, 'next/link': path.join(root, 'tools/cloud86-Link.jsx'), 'next/navigation': path.join(root, 'tools/cloud86-navigation.js') },
  plugins: [{ name: 'synchronous-static-detail', setup(b) { b.onLoad({ filter: /app\/voorraad\/\[slug\]\/page\.js$/ }, async ({ path: file }) => ({ contents: (await readFile(file, 'utf8')).replace('export default async function AutoPagina', 'export default function AutoPagina').replaceAll('await params', 'params'), loader: 'jsx' })); } }],
};
await build({ ...options, entryPoints: ['tools/cloud86-server.jsx'], platform: 'node', format: 'cjs', outfile: path.join(temporary, 'server.cjs'), external: ['react', 'react-dom', 'react-dom/server', 'react/jsx-runtime'] });
const result = await build({ ...options, entryPoints: { app: 'tools/cloud86-client.jsx' }, platform: 'browser', format: 'esm', outdir: path.join(out, 'assets'), entryNames: '[name]-[hash]', minify: true, metafile: true, external: ['/fonts/*'] });
const outputs = Object.keys(result.metafile.outputs);
const js = '/' + path.relative(out, path.resolve(outputs.find((f) => f.endsWith('.js')))).split(path.sep).join('/');
const css = '/' + path.relative(out, path.resolve(outputs.find((f) => f.endsWith('.css')))).split(path.sep).join('/');
const require = createRequire(import.meta.url);
const server = require(path.join(temporary, 'server.cjs'));
const escape = (v) => String(v).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const base = 'https://mazelautomotive.nl';
const description = 'Mazel Automotives in Zaandam: occasions, import op maat, inruil en garantiepakketten. Bel of app 06 84 49 13 76.';
for (const route of server.routes) {
  const meta = await server.metadata(route);
  const title = meta.title ? `${typeof meta.title === 'string' ? meta.title : meta.title.absolute} | Mazel Automotives` : 'Mazel Automotives | Occasions, import en inruil in Zaandam';
  const desc = meta.description || description;
  const image = meta.openGraph?.images?.[0];
  const html = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#ffffff"><title>${escape(title)}</title><meta name="description" content="${escape(desc)}"><link rel="canonical" href="${base}${route}"><meta property="og:type" content="website"><meta property="og:locale" content="nl_NL"><meta property="og:site_name" content="Mazel Automotives"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(desc)}"><meta property="og:url" content="${base}${route}">${image ? `<meta property="og:image" content="${base}${escape(image)}">` : ''}${meta.robots?.index === false ? '<meta name="robots" content="noindex,follow">' : ''}<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/inter-var-v1.woff" as="font" type="font/woff" crossorigin><link rel="preload" href="/fonts/barlow-condensed-800-v1.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="${css}"><noscript><style>[data-reveal],.hero-in,.regel>span{opacity:1!important;translate:none!important;transform:none!important}</style></noscript></head><body><div id="root">${server.render(route)}</div><script type="module" src="${js}"></script></body></html>`;
  const file = route === '/404/' ? path.join(out, '404.html') : path.join(out, route, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}
// Shared public assets are retained on Cloud86; this copy also makes a complete local preview.
await cp(path.join(root, 'public'), out, { recursive: true });
await cp(path.join(root, 'app/icon.svg'), path.join(out, 'icon.svg'));
const htaccess = await readFile(path.join(root, 'public/.htaccess'), 'utf8');
await writeFile(path.join(out, '.htaccess'), htaccess.replace('__CSP_SCRIPT__', ''));
await writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /bedankt/\nDisallow: /api/\nSitemap: ${base}/sitemap.xml\n`);
await writeFile(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${server.routes.filter((r) => !['/404/', '/bedankt/'].includes(r)).map((r) => `<url><loc>${base}${r}</loc></url>`).join('')}</urlset>`);
await rm(temporary, { recursive: true, force: true });
console.log(`Built ${server.routes.length} routes in ${out}\n${js}\n${css}`);
