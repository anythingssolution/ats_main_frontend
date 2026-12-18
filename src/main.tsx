import {CookieBanner} from './components/CookieBanner';
import {initAnalytics} from './lib/analytics';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {isCatalogPath} from './data/catalogRoutes';
import './index.css';

async function mount() {
  const slug = window.location.pathname.replace(/^\/|\/$/g, '');
  // Keep the prerendered page visible while its bundle loads.
  let page;
  if (/^(guides|tools)(\/|$)/.test(slug) && slug !== 'tools/qr') {
    const [{ResourcePage, paths}] = await Promise.all([
      import('./resources/ResourcePage'), import('./catalog.css'), import('./resources/resources.css'),
    ]);
    if (paths.includes(slug)) {
      page = <ResourcePage path={slug} />;
    }
  }
  if (isCatalogPath(slug)) {
    const [{CatalogPage}] = await Promise.all([import('./components/CatalogPage'), import('./catalog.css')]);
    page = <CatalogPage slug={slug} />;
  } else if (!page) {
    const {default: App, loadRoute} = await import('./App');
    page = <App initialPage={await loadRoute()} />;
  }
  const root = createRoot(document.getElementById('root')!);
  const publicPage = slug !== 'tools/qr' && slug !== 'qr';
  if (publicPage) initAnalytics();
  root.render(<StrictMode>{page}{publicPage && <CookieBanner />}</StrictMode>);
}
void mount();
