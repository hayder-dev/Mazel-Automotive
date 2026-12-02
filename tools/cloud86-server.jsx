import { renderToString } from 'react-dom/server';
import App, { routes, metadata } from './cloud86-App';
export { routes, metadata };
export function render(path) { return renderToString(<App path={path} />, { identifierPrefix: 'mazel-' }); }
