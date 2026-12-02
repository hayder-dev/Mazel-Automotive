import { hydrateRoot } from 'react-dom/client';
import App from './cloud86-App';
import '../app/globals.css';
import './cloud86-fonts.css';
hydrateRoot(document.getElementById('root'), <App />, { identifierPrefix: 'mazel-' });
