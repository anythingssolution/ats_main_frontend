import { BuyingGuide } from './BuyingGuide';
import { BuyerQuestions } from './BuyerQuestions';
import { ShopTutorial } from './ShopTutorial';
import { reading } from '../data/reading';
import { topicFor } from '../resources/topics';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Plus, Maximize2, X } from 'lucide-react';
import { catalog, clinicPlans, clinicSite, shopSite, type Detail } from '../data/catalog';
import { customPaths, productPaths, type CatalogPath, type DetailPath } from '../data/catalogRoutes';
import { applyPageSeo, type PageSeo } from '../lib/seo';

import { CatalogExample, ProductFlow, symbols } from './CatalogExamples';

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
    ...(slug === clinic ? { offers: clinicPlans.flatMap(plan => [
      { '@type': 'Offer', name: plan.name + ' monthly', priceCurrency: 'INR', price: plan.price, url: clinicSite + '/pricing' },
      { '@type': 'Offer', name: plan.name + ' annual', priceCurrency: 'INR', price: plan.annualPrice, url: clinicSite + '/pricing' },
    ]) } : { inLanguage: 'hi' }),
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
  shopBill: ['आज का बिल', '4 बोरी × ₹800', 'आज मिले · −₹1,000', 'बाकी ₹2,200'],
  shopDue: ['रमेश का खाता', 'पुराना बाकी · ₹3,000', 'नया उधार · +₹2,200', 'कुल बाकी ₹5,200'],
  shopStart: ['पहली खरीद', 'डीलर से मिलीं · 10 बोरी', 'बिक्री · −4 बोरी', 'स्टॉक · 6 बोरी'],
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
    <small>{src.startsWith('shop') ? 'उदाहरण · कृषि उधार' : 'Illustration · Sample figures'}</small><h3>{title}</h3>
    <p>{a}</p><p>{b}</p><strong>{amount}</strong>
  </div>;
}

function Directory() {
  return <section className="cat-dark" id="custom">
    <div className="cat-wrap cat-section">
      <small>Custom development / ATS</small>
      <h2>Built for your business.</h2>
      <p>Have a different process? Explore a custom build and request a quotation.</p>
      <div className="cat-list">{customPaths.map(key => {
        const Icon = symbols[key];
        return <a key={key} href={'/' + key}><Icon aria-hidden />{catalog[key].name}<ArrowUpRight /></a>;
      })}</div>
    </div>
  </section>;
}

function ClinicPreview({ listing = false }: { listing?: boolean }) {
  const [, , src, alt] = catalog[clinic].steps[0];
  return <a className="cat-clinic-preview" href={listing ? '/' + clinic + '#tour' : '#tour'}>
    <img src={src} alt={alt} width={1280} height={720} />
    <span>OPD queue · See all four screens <ArrowRight aria-hidden /></span>
  </a>;
}

function Products() {
  return <>
    <div className="cat-wrap cat-section cat-directory">
      <small>Any Things Solution / Ready to use</small>
      <h1>Our products<span>.</span></h1>
      <div className="cat-products">
        {productPaths.map(key => {
          const page = catalog[key];
          return <article key={key} data-theme={page.theme}>
            <small>{page.audience}</small>
            <h2><a href={'/' + key}>{page.name}</a></h2>
            <strong>{key === clinic ? 'From ₹' + clinicPlans[0].price.toLocaleString('en-IN') + ' / month' : 'मुफ्त बीटा · Free during beta'}</strong>
            <ProductFlow slug={key} />
            {key === clinic && <ClinicPreview listing />}
            <div className="cat-actions">
              <a className="cat-btn" href={'/' + key}>{key === clinic ? 'Explore clinic' : 'Krishi Udhar देखें'} <ArrowRight /></a>
              <a href={key === clinic ? clinicSite + '/demo' : shopSite + '/?demo=1#app'}>{key === clinic ? 'Request demo' : 'नमूना दुकान'} ↗</a>
            </div>
          </article>;
        })}
      </div>
    </div>
    <Directory />
  </>;
}

const clinicHindi = [
  ['मरीज़ की बारी देखें', 'ब्रांच और सत्र चुनें। फीस देखकर बुकिंग मंज़ूर करें। मरीज़ आ जाए तो चेक-इन करें। अब डॉक्टर की सूची में उसकी बारी देखें।'],
  ['सही मरीज़ का रिकॉर्ड खोलें', 'एक नंबर पर परिवार के कई सदस्य हो सकते हैं। पहले नाम मिलाएँ, फिर पिछली मुलाकात देखें और आज की शिकायत लिखें।'],
  ['पर्चा तैयार करें', 'आज की मुलाकात में डॉक्टर दवा और निर्देश दर्ज करें। पर्चा देने से पहले मरीज़ का नाम और तारीख मिलाएँ।'],
  ['दवा काउंटर पर जाँचें · Pro', 'अलग दवा काउंटर वाली क्लिनिक में कर्मचारी अपनी सूची में देखें कि किस मरीज़ की दवा देना बाकी है। यह सुविधा Pro प्लान में है।'],
];

function Showcase({ page, hindi }: { page: Detail; hindi: boolean }) {
  const [index, setIndex] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<[number, number] | null>(null);
  const isClinic = page === catalog[clinic];
  const [translate, setTranslate] = useState(false);
  const current = page.steps[index];
  const move = (direction: number) => setIndex(n => (n + direction + page.steps.length) % page.steps.length);
  useEffect(() => setEnhanced(true), []);
  return <section id="tour" className="cat-wrap cat-section">
    <small>{page.brief ? 'Development scope' : hindi ? 'खाद बीज दुकान · हिन्दी डेमो' : 'Product tour'}</small>
    {isClinic && <div className="ats-options" role="group" aria-label="Tour language">
      <button aria-pressed={!translate} onClick={() => setTranslate(false)}>English</button>
      <button lang="hi" aria-pressed={translate} onClick={() => setTranslate(true)}>हिन्दी में देखें</button>
    </div>}
    <h2 lang={hindi || translate ? 'hi' : 'en'}>{translate ? 'क्लिनिक में एक दिन' : hindi ? 'दुकान का एक दिन' : page.brief ? 'What we can build.' : 'A day at the clinic.'}</h2>
    {!page.brief && <div className="ats-track" lang={translate || hindi ? 'hi' : 'en'}>
      {page.steps.map(([name], i) => <button key={name} aria-pressed={i === index} onClick={() => setIndex(i)}>
        <span>{pad(i + 1)}</span>{translate ? clinicHindi[i][0] : name}
      </button>)}
    </div>}
    <div className="cat-show" lang={translate || hindi ? 'hi' : 'en'}>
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
          <div className="cat-frame"><Visual step={current} eager /></div>
          {current[2].startsWith('/') && <button className="cat-zoom" aria-label="Enlarge screenshot" onClick={() => dialog.current?.showModal()}><Maximize2 /></button>}
        </div>
        <div className="cat-controls">
          <button aria-label={translate || hindi ? 'पिछला कदम' : 'Previous step'} onClick={() => move(-1)}><ArrowLeft /></button>
          <small aria-live="polite">{pad(index + 1)} / {pad(page.steps.length)}<span className="sr-only"> {current[0]}</span></small>
          <button aria-label={translate || hindi ? 'अगला कदम' : 'Next step'} onClick={() => move(1)}><ArrowRight /></button>
        </div>
        <dialog ref={dialog} aria-label={current[3]} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
          <button aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X /></button>
          {current[2].startsWith('/') && <img src={current[2]} alt={current[3]} loading="lazy" />}
        </dialog>
      </div>
      <div className="cat-steps" data-enhanced={enhanced}>
        {page.steps.map(([name, copy], i) => <article key={name} data-active={index === i}>
          <button onClick={() => setIndex(i)} aria-pressed={index === i}><small>{pad(i + 1)}</small>{translate ? clinicHindi[i][0] : name}</button>
          <p>{translate ? clinicHindi[i][1] : copy}</p>
        </article>)}
      </div>
    </div>
    <div className="cat-features">{page.features.map(([key, text]) =>
      <details key={key}><summary>{key}<Plus /></summary><p>{text}</p></details>)}</div>
  </section>;
}

function Pricing({ isShop }: { isShop: boolean }) {
  const [months, setMonths] = useState(12);
  return <section className="cat-price" id="pricing"><div className="cat-wrap cat-section">
    <small>{isShop ? 'Krishi Udhar / Pricing' : 'Monthly and annual plans'}</small>
    {isShop ? <>
      <h2>अभी बीटा मुफ्त है।</h2>
      <p>बीटा के बाद की कीमत अभी तय नहीं है। पहले नमूना दुकान में बिल बनाकर देखें या हिन्दी वीडियो से सीखें।</p>
      <div className="cat-actions"><a className="cat-btn" href={shopSite + '/#register'}>अपनी दुकान जोड़ें <ArrowUpRight /></a>
        <a href={shopSite + '/videos/'}>हिन्दी वीडियो ↗</a><a href={shopSite + '/#login'}>लॉगिन ↗</a></div>
    </> : <>
      <h2>Choose a clinic plan.</h2>
      <p>For a single doctor with up to two staff at one branch, start with Basic for OPD visits. Compare Pro if a separate dispensing team needs its own queue.</p>
      <div className="ats-options" role="group" aria-label="Compare clinic subscription costs">
        {[1, 12, 36].map(n => <button key={n} aria-pressed={months === n} onClick={() => setMonths(n)}>
          {n === 1 ? '1 month' : n + ' months'}
        </button>)}
      </div>
      <div className="cat-plans">{clinicPlans.map(plan => <article key={plan.id}>
        <h3>{plan.name}</h3><strong>₹{plan.price.toLocaleString('en-IN')}</strong> / month
        <div aria-live="polite" className="ats-subtotal">{months} × ₹{plan.price.toLocaleString('en-IN')} = ₹{(plan.price * months).toLocaleString('en-IN')}</div>
        <ul>{plan.features.map(item => <li key={item}>{item}</li>)}</ul>
        <a className="cat-btn" href={clinicSite + '/clinic-signup?plan=' + plan.id + '&cycle=MONTHLY'}>Start {plan.name} monthly <ArrowUpRight /></a>
        <a className="cat-annual" href={clinicSite + '/clinic-signup?plan=' + plan.id + '&cycle=ANNUAL'}>
          {plan.name} annual · ₹{plan.annualPrice.toLocaleString('en-IN')} / year ↗
        </a>
      </article>)}</div>
      <p>Estimates use today’s monthly rates. The period changes the comparison only. Confirm applicable taxes, data import, training and messaging charges with ATS before subscribing.</p>
      <a href={clinicSite + '/pricing'}>Compare all plan details ↗</a>
    </>}
  </div></section>;
}

function DetailPage({ slug }: { slug: DetailPath }) {
  const page = catalog[slug];
  const topic = topicFor(slug);
  const hindi = slug === shop;
  const custom = !!page.brief;
  const request = custom ? 'a quotation for ' + page.name : 'a demo of ' + page.name;
  const message = 'Hello ATS, I would like ' + request + '.';

  return <>
    <header className="cat-wrap cat-hero">
      <div>
        <small>{custom ? 'Custom development' : 'ATS product'} / {page.audience}</small>
        {!custom && <a className="cat-cost" href="#pricing">{hindi ? 'मुफ्त बीटा · कीमत देखें' : 'From ₹' + clinicPlans[0].price.toLocaleString('en-IN') + '/month · Compare plans'} ↓</a>}
        <h1>{page.name}<span>.</span></h1>
        <p lang={hindi ? 'hi' : 'en'}>{page.summary}</p>
        <div className="cat-actions">
          <a className="cat-btn" href={custom ? '#enquiry' : hindi ? shopSite + '/#register' : clinicSite + '/clinic-signup'}>
            {custom ? 'Get a quotation' : hindi ? 'अपनी दुकान जोड़ें' : 'Register clinic'} <ArrowUpRight />
          </a>
          <a href={custom ? '#tour' : hindi ? shopSite + '/?demo=1#app' : clinicSite + '/demo'}>
            {custom ? 'Explore the scope ↓' : hindi ? 'नमूना दुकान देखें ↗' : 'Request demo ↗'}
          </a>
        </div>
      </div>
      {slug === clinic ? <ClinicPreview /> : <CatalogExample slug={slug} />}
    </header>
    <div lang={hindi ? 'hi' : 'en'}>
      <section className="cat-dark"><div className="cat-wrap cat-split cat-section">
        <h2>{page.question}</h2><p>{page.story}</p>
      </div></section>
      {slug === clinic && <div className="cat-wrap cat-split cat-section">
        <CatalogExample slug={slug} />
        <nav className="cat-actions" aria-label="Try clinic tasks">
          <a className="cat-btn" href="/tools/opd-token-generator">Try token booking <ArrowRight /></a>
          <a href="/tools/clinic-appointment-register">Plan a session ↗</a>
          <a href="/guides/clinic-reception-staff">Try reception check-in ↗</a>
        </nav>
      </div>}
      {(slug === clinic || slug === 'cinema-management-software') && <div className="cat-wrap"><BuyingGuide slug={slug} /></div>}
      {hindi && <div className="cat-wrap"><ShopTutorial /></div>}
      <Showcase page={page} hindi={hindi} />
      {topic && <nav className="cat-wrap ats-reading" aria-label={hindi ? 'गाइड और टूल' : 'Related guides and tools'}>
        {reading[topic].map(([path, label]) => <a key={path} href={path}>{label} ↗</a>)}
      </nav>}
      {!custom && <Pricing isShop={hindi} />}
      <section className="cat-wrap cat-section cat-split">
        <h2>{hindi ? 'अक्सर पूछे गए सवाल' : 'Questions, answered.'}</h2>
        <div>{page.faq.map(([q,a]) => <details key={q}><summary>{q}<Plus /></summary><p>{a}</p></details>)}</div>
      </section>
      <div className="cat-wrap"><BuyerQuestions slug={slug} /></div>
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
        <a href={slug === 'products' ? '/guides' : '/guides#' + topicFor(slug)}>Guides</a>
        <a href="/tools">Free tools</a><a href="/#portfolio">Our work</a><a href="/privacy-policy">Privacy policy</a></nav>
      <a href="/" className="cat-mark">Any Things Solution</a>
      <small>© 2026 Any Things Solution · Raipur, India</small>
    </div></footer>
  </div>;
}
