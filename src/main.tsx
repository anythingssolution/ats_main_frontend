import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {isCatalogPath} from './data/catalogRoutes';
import './index.css';
import './resources/resources.css';

async function mount() {
  const slug = window.location.pathname.replace(/^\/|\/$/g, '');
  // Keep the prerendered page visible while its bundle loads.
  let page;
  if (/^(guides|tools)(\/|$)/.test(slug) && slug !== 'tools/qr') {
    const {ResourcePage, paths} = await import('./resources/ResourcePage');
    if (paths.includes(slug)) {
      page = <ResourcePage path={slug} />;
    }
  }
  if (isCatalogPath(slug)) {
    const {CatalogPage} = await import('./components/CatalogPage');
    page = <CatalogPage slug={slug} />;
  } else if (!page) {
    const {default: App} = await import('./App');
    page = <App />;
  }
  const root = createRoot(document.getElementById('root')!);
  root.render(<StrictMode>{page}</StrictMode>);
}
void mount();
