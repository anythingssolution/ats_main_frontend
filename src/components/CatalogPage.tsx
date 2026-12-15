import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Plus, Check, Maximize2, X } from 'lucide-react';
import { catalog, clinicPlans, clinicSite, shopSite, type Detail } from '../data/catalog';
import { customPaths, productPaths, type CatalogPath, type DetailPath } from '../data/catalogRoutes';
import { applyPageSeo, type PageSeo } from '../lib/seo';

const origin = 'https://anythingssolution.com';
const phone = '916261870100';
const clinic = 'clinic-management-software';
const shop = 'krishi-udhar';
const pad = (n: number) => String(n).padStart(2, '0');
const chat = (message: string) => 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
const email = (subject: string) => 'mailto:anythingssolution@gmail.com?subject=' + encodeURIComponent(subject);

export function catalogSeo(slug: CatalogPath): PageSeo {
  const url = origin + '/' + slug;
  const page = slug === 'products' ? null : catalog[slug];
  const title = (page?.title ?? 'Our Products | Clinic Software & Krishi Udhar') + ' | ATS';
  const description = page?.summary ?? 'Explore ready-to-use software from Any Things Solution for clinics and agricultural shops. Compare plans, see a demo or discuss custom development.';
  const provider = { '@id': origin + '/#organization' };
  const entity = !page ? {
    '@type': 'ItemList', itemListElement: productPaths.map((key, i) => ({
      '@type': 'ListItem', position: i + 1, name: catalog[key].name, url: origin + '/' + key,
    })),
  } : page.brief ? { '@type': 'Service', name: page.name, provider, areaServed: 'India' } : {
    '@type': 'SoftwareApplication', name: page.name, publisher: provider,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
    ...(slug === clinic ? { offers: clinicPlans.map(plan => ({
      '@type': 'Offer', name: plan.name + ' monthly', priceCurrency: 'INR', price: plan.price, url: clinicSite + '/pricing',
    })) } : { inLanguage: 'hi' }),
  };
  const preview = page?.steps[0];
  return {
    url, title, description,
    ...(preview?.[2].startsWith('/') ? { image: origin + preview[2], imageAlt: preview[3] } : {}),
    jsonLd: {
      '@context': 'https://schema.org', '@type': page ? 'WebPage' : 'CollectionPage',
      url, name: title, description, publisher: provider,
      isPartOf: { '@id': origin + '/#website' }, mainEntity: { ...entity, description, url },
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
        ['ATS', '/'], ...(page ? [['Products', '/products']] : []), [page?.name ?? 'Products', '/' + slug],
      ].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: origin + path })) },
    },
  };
}

const samples: Record<string, [string, string, string, string]> = {
  receipt: ['Delivery received', 'Opening stock · 0 bags', 'Received · +40 bags', '40 bags'],
  movement: ['Stock movement', 'Sold · −12 bags', 'Sent back · −3 bags', '25 bags'],
  reorder: ['Reorder check', 'Minimum · 30 bags', 'Available · 25 bags', '5 bags short'],
  sale: ['Counter sale', '2 items × ₹600', 'Payment pending', '₹1,200'],
  paid: ['Payment received', 'Bill · ₹1,200', 'Paid · −₹800', '₹400 due'],
  credit: ['Goods returned', 'Balance · ₹400', 'Credit · −₹150', '₹250 due'],
};

function Visual({ step, eager = false }: { step: Detail['steps'][number]; eager?: boolean }) {
  const [, , src, alt] = step;
  if (src.startsWith('/')) return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  const [title, a, b, amount] = samples[src];
  return <div className="cat-slip">
    <small>Illustration · Sample figures</small><h3>{title}</h3>
    <p>{a}</p><p>{b}</p><strong>{amount}</strong>
  </div>;
}

function Directory() {
  return <section className="cat-dark" id="custom">
    <div className="cat-wrap cat-section">
      <small>Custom development / ATS</small>
      <h2>Built for your business.</h2>
      <p>Have a different process? Explore a custom build and request a quotation.</p>
      <div className="cat-list">{customPaths.map((key, i) =>
        <a key={key} href={'/' + key}><small>{pad(i + 1)}</small>{catalog[key].name}<ArrowUpRight /></a>
      )}</div>
    </div>
  </section>;
}

function Products() {
  return <>
    <div className="cat-wrap cat-section">
      <small>Any Things Solution / Our products</small>
      <h1>Ready to use<span>.</span></h1>
      <p>Choose your workspace. See a sample or get started with your own account.</p>
      <div className="cat-products">
        {productPaths.map((key, i) => {
          const page = catalog[key];
          return <article key={key} data-theme={page.theme}>
            <a href={'/' + key} className="cat-stage" aria-label={'Explore ' + page.name}>
              <div className="cat-frame"><Visual step={page.steps[0]} eager /></div>
            </a>
            <small>{pad(i + 1)} / {page.audience}</small>
            <h2>{page.name}</h2>
            <p lang={key === shop ? 'hi' : 'en'}>{key === clinic ? 'From the first token to the final receipt. Plans from ₹1,000 a month.' : 'बिल बनाएं, उधारी देखें और माल का हिसाब रखें। अभी बीटा मुफ्त है।'}</p>
            <div className="cat-actions">
              <a className="cat-btn" href={'/' + key}>Explore product <ArrowRight /></a>
              <a href={key === clinic ? clinicSite + '/demo' : shopSite + '/?demo=1#app'}>{key === clinic ? 'Request demo' : 'Try sample shop'} ↗</a>
            </div>
          </article>;
        })}
      </div>
    </div>
    <Directory />
  </>;
}

function Showcase({ page, hindi }: { page: Detail; hindi: boolean }) {
  const [index, setIndex] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const steps = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<[number, number] | null>(null);
  const current = page.steps[index];
  const move = (direction: number) => setIndex(n => (n + direction + page.steps.length) % page.steps.length);
  useEffect(() => {
    setEnhanced(true);
    if (!('IntersectionObserver' in window)) return;
    const items = Array.from(steps.current!.children);
    // Use a narrow band around the viewport centre, including on short screens.
    let observer: IntersectionObserver | undefined;
    function observeSteps() {
      observer?.disconnect();
      if (!window.matchMedia('(min-width: 900px)').matches) return;
      const inset = Math.round(window.innerHeight * 0.46);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) setIndex(items.indexOf(entry.target));
      }, { rootMargin: '-' + inset + 'px 0px' });
      items.forEach(item => observer!.observe(item));
    }
    observeSteps();
    window.addEventListener('resize', observeSteps);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observeSteps);
    };
  }, []);
  return <section id="tour" className="cat-wrap cat-section">
    <small>{page.brief ? 'Development scope' : 'Product tour'}</small>
    <h2>{hindi ? 'दुकान का एक दिन' : page.brief ? 'What we can build.' : 'A day at the clinic.'}</h2>
    <div className="cat-show">
      <div className="cat-sticky">
        <div className="cat-stage" onTouchStart={e => {
          const touch = e.touches[0]; start.current = [touch.clientX, touch.clientY];
        }} onTouchEnd={e => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current[0];
          const dy = e.changedTouches[0].clientY - start.current[1];
          start.current = null;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
        }}>
          <div className="cat-frame" key={index}><Visual step={current} eager /></div>
          {current[2].startsWith('/') && <button className="cat-zoom" aria-label="Enlarge screenshot" onClick={() => dialog.current?.showModal()}><Maximize2 /></button>}
        </div>
        <div className="cat-controls">
          <button aria-label="Previous step" onClick={() => move(-1)}><ArrowLeft /></button>
          <small aria-live="polite">{pad(index + 1)} / {pad(page.steps.length)} · {current[0]}</small>
          <button aria-label="Next step" onClick={() => move(1)}><ArrowRight /></button>
        </div>
        <dialog ref={dialog} aria-label={current[3]} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
          <button aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X /></button>
          {current[2].startsWith('/') && <img src={current[2]} alt={current[3]} loading="lazy" />}
        </dialog>
      </div>
      <div className="cat-steps" ref={steps} data-enhanced={enhanced}>
        {page.steps.map(([name, copy], i) => <article key={name} data-active={index === i}>
          <button onClick={() => setIndex(i)} aria-pressed={index === i}><small>{pad(i + 1)}</small>{name}</button>
          <p>{copy}</p>
        </article>)}
      </div>
    </div>
    <div className="cat-features">{page.features.map(([key, text]) =>
      <details key={key}><summary>{key}<Plus /></summary><p>{text}</p></details>)}</div>
  </section>;
}

function BillExample() {
  const [paid, setPaid] = useState(1000);
  const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
  return <section className="cat-dark"><div className="cat-wrap cat-section cat-split">
    <div>
      <small>Krishi Udhar / उदाहरण</small>
      <h2>रमेश ने कितने दिए?</h2>
      <p>पुराना बाकी ₹3,000 है। आज का बिल ₹3,200 का है। नीचे रकम बदलकर देखें।</p>
    </div>
    <div className="cat-calculator">
      <label htmlFor="received">आज मिले <strong>{rupees(paid)}</strong></label>
      <input id="received" type="range" min="0" max="3200" step="100" value={paid}
        aria-valuetext={rupees(paid)} onChange={e => setPaid(Number(e.target.value))} />
      <output htmlFor="received">
        <span>इस बिल पर बाकी <strong>{rupees(3200 - paid)}</strong></span>
        <span>खाते का कुल बाकी <strong>{rupees(6200 - paid)}</strong></span>
      </output>
    </div>
  </div></section>;
}

function Pricing({ isShop }: { isShop: boolean }) {
  return <section className="cat-price" id="pricing"><div className="cat-wrap cat-section">
    <small>{isShop ? 'Krishi Udhar / Pricing' : 'Monthly plans'}</small>
    {isShop ? <>
      <h2>अभी बीटा मुफ्त है।</h2>
      <p>बीटा के बाद की कीमत अभी तय नहीं है। पहले नमूना दुकान में बिल बनाकर देखें या हिन्दी वीडियो से सीखें।</p>
      <div className="cat-actions"><a className="cat-btn" href={shopSite + '/#register'}>अपनी दुकान जोड़ें <ArrowUpRight /></a>
        <a href={shopSite + '/videos/'}>हिन्दी वीडियो ↗</a><a href={shopSite + '/#login'}>लॉगिन ↗</a></div>
    </> : <>
      <h2>Choose a clinic plan.</h2>
      <div className="cat-plans">{clinicPlans.map(plan => <article key={plan.id}>
        <h3>{plan.name}</h3><strong>₹{plan.price.toLocaleString('en-IN')}</strong> / month
        <p>{plan.detail}</p><a className="cat-btn" href={clinicSite + '/clinic-signup?plan=' + plan.id + '&cycle=MONTHLY'}>Start with {plan.name} <ArrowUpRight /></a>
      </article>)}</div>
      <a href={clinicSite + '/pricing'}>Compare all plan details ↗</a>
    </>}
  </div></section>;
}

function DetailPage({ slug }: { slug: DetailPath }) {
  const page = catalog[slug];
  const hindi = slug === shop;
  const custom = !!page.brief;
  const request = custom ? 'a quotation for ' + page.name : 'a demo of ' + page.name;
  const message = 'Hello ATS, I would like ' + request + '.';
  const example = page.steps[0];
  return <>
    <header className="cat-wrap cat-hero">
      <div>
        <small>{custom ? 'Custom development' : 'ATS product'} / {page.audience}</small>
        <h1>{page.name}<span>.</span></h1>
        <p lang={hindi ? 'hi' : 'en'}>{page.summary}</p>
        <div className="cat-actions">
          <a className="cat-btn" href={custom ? '#enquiry' : hindi ? shopSite + '/#register' : clinicSite + '/clinic-signup'}>
            {custom ? 'Get a quotation' : hindi ? 'अपनी दुकान जोड़ें' : 'Register clinic'} <ArrowUpRight />
          </a>
          <a href={custom ? '#tour' : hindi ? shopSite + '/?demo=1#app' : clinicSite + '/demo'}>
            {custom ? 'Explore the scope ↓' : hindi ? 'नमूना दुकान देखें ↗' : 'Request demo ↗'}
          </a>
          {!custom && <a href="#pricing">{hindi ? 'कीमत' : 'Pricing'} ↓</a>}
        </div>
      </div>
      <div className="cat-stage">
        {slug === clinic ? <img className="cat-art" src="/products/clinic-signup-hero.png" alt="Clinic workspace illustration with a stethoscope" /> :
          <div className="cat-frame"><Visual step={example} eager /></div>}
        <small className="cat-caption"><Check /> {custom ? example[2].startsWith('/') ? page.project?.[1] : 'Example calculation' : hindi ? 'हिन्दी · मुफ्त बीटा' : 'Basic & Pro'}</small>
      </div>
    </header>
    <div lang={hindi ? 'hi' : 'en'}>
      <section className="cat-dark"><div className="cat-wrap cat-split cat-section">
        <h2>{page.question}</h2><p>{page.story}</p>
      </div></section>
      <Showcase page={page} hindi={hindi} />
      {hindi && <BillExample />}
      {!custom && <Pricing isShop={hindi} />}
      <section className="cat-wrap cat-section cat-split">
        <h2>{hindi ? 'अक्सर पूछे गए सवाल' : 'Questions, answered.'}</h2>
        <div>{page.faq.map(([q,a]) => <details key={q}><summary>{q}<Plus /></summary><p>{a}</p></details>)}</div>
      </section>
    </div>
    <section id="enquiry" className="cat-dark"><div className="cat-wrap cat-section">
      <small>Any Things Solution · Raipur</small>
      <h2>{custom ? 'Discuss your project.' : hindi ? 'डेमो चाहिए?' : 'See it in practice.'}</h2>
      <p>{page.brief ?? (hindi ? 'हमें बताएं कि आप बिल, उधारी या स्टॉक में क्या समझना चाहते हैं।' : 'Walk through a typical visit with the ATS team. Please do not include patient information.')}</p>
      <div className="cat-actions">
        <a className="cat-btn" href={slug === clinic ? clinicSite + '/demo' : email(custom ? 'Quotation · ' + page.name : 'Krishi Udhar demo')}>{custom ? 'Request quotation' : 'Request demo'} <ArrowUpRight /></a>
        <a href={chat(message)}>WhatsApp ↗</a><a href={'tel:+' + phone}>Call ATS ↗</a>
      </div>
      {page.project && <a className="cat-project" href={'/work/' + page.project[0]}>Case study · {page.project[1]} <ArrowUpRight /></a>}
      {slug === 'homeopathy-software' && <a className="cat-project" href={'/' + clinic}>Explore ready-to-use clinic software <ArrowRight /></a>}
      {['inventory-management-software', 'billing-software-development'].includes(slug) && <a className="cat-project" href={'/' + shop}>Explore Krishi Udhar for agricultural shops <ArrowRight /></a>}
    </div></section>
  </>;
}

export function CatalogPage({ slug }: { slug: CatalogPath }) {
  const theme = slug === 'products' ? 'default' : catalog[slug].theme;
  useEffect(() => {
    applyPageSeo(catalogSeo(slug));
    const target = window.location.hash.slice(1);
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [slug]);
  return <div className="ats-catalog" data-theme={theme}>
    <nav className="cat-wrap cat-nav" aria-label="ATS navigation">
      <a href="/" aria-label="Any Things Solution home"><img src="/nav-logo.png" alt="Any Things Solution" /></a>
      <a href="/products">Products</a><a href="/products#custom">Custom work</a>
      <a href="/#portfolio">Portfolio</a>
      <a className="cat-btn" href={slug === 'products' ? email('ATS product enquiry') : '#enquiry'}>Contact <ArrowUpRight /></a>
    </nav>
    <main>{slug === 'products' ? <Products /> : <DetailPage slug={slug} />}</main>
    <footer className="cat-dark site-footer-grid"><div className="cat-wrap">
      <nav aria-label="More from ATS"><a href="/">Home</a><a href="/products">Products</a><a href="/#services">Services</a>
        <a href="/#portfolio">Our work</a><a href="/privacy-policy">Privacy policy</a></nav>
      <a href="/" className="cat-mark">Any Things Solution</a>
      <small>© 2026 Any Things Solution · Raipur, India</small>
    </div></footer>
  </div>;
}
