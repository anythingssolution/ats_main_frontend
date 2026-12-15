import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {isCatalogPath} from './data/catalogRoutes';
import './index.css';

async function mount() {
  const slug = window.location.pathname.replace(/^\/|\/$/g, '');
  // Keep the prerendered page visible while its bundle loads.
  let page;
  if (isCatalogPath(slug)) {
    const {CatalogPage} = await import('./components/CatalogPage');
    page = <CatalogPage slug={slug} />;
  } else {
    const {default: App} = await import('./App');
    page = <App />;
  }
  const root = createRoot(document.getElementById('root')!);
  root.render(<StrictMode>{page}</StrictMode>);
}
void mount();
