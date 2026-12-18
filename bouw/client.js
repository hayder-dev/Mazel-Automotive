import { hydrateRoot } from 'react-dom/client';
import '@/app/globals.css';
import { Chrome, pagina } from './tree';

const el = document.getElementById('root');
globalThis.__pad = el.dataset.pad;
pagina(el.dataset.route, el.dataset.slug).then((inhoud) => {
  hydrateRoot(el, <Chrome>{inhoud}</Chrome>);
});
