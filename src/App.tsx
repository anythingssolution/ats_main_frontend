import React, { useEffect, useState } from 'react';
import { findService } from './data/services';
import { HeroSection } from './components/HeroSection';

function currentPath() {
  return window.location.pathname.replace(/\/$/, '') || '/';
}

// Resolve before mounting so a direct visit keeps its prerendered HTML
// while the browser downloads the matching page bundle.
export async function loadRoute(path = currentPath()) {
  const slug = path.slice(1);
  if (findService(slug)) {
    const [{ ServicePage }] = await Promise.all([import('./components/ServicePage'), import('./catalog.css')]);
    return <ServicePage slug={slug} />;
  }
  if (path === '/qr') {
    window.location.replace('/');
    return <div role="status">Redirecting…</div>;
  }
  if (path === '/tools/qr') {
    const { QrGeneratorPage } = await import('./components/QrGeneratorPage');
    return <QrGeneratorPage />;
  }
  if (path === '/privacy-policy' || path === '/privacy') {
    const { PrivacyPolicyPage } = await import('./components/PrivacyPolicyPage');
    return <PrivacyPolicyPage />;
  }
  const workMatch = path.match(/^\/work\/([^/]+)$/);
  if (workMatch) {
    const { ProjectDetailPage } = await import('./components/ProjectDetailPage');
    return <ProjectDetailPage slug={workMatch[1]} />;
  }
  return (
    <div className="w-full bg-white text-[#111111] antialiased relative">
      <HeroSection />
    </div>
  );
}

export default function App({ initialPage }: { initialPage: React.ReactElement }) {
  const [page, setPage] = useState(initialPage);
  useEffect(() => {
    let request = 0;
    const onPop = async () => {
      const id = ++request;
      try {
        const next = await loadRoute();
        if (id === request) setPage(next);
      } catch {
        // A deployment can invalidate the previous build's lazy chunk URLs.
        if (id === request) window.location.reload();
      }
    };
    window.addEventListener('popstate', onPop);
    return () => {
      request++;
      window.removeEventListener('popstate', onPop);
    };
  }, []);
  return page;
}
