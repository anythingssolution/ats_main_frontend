import { ClinicQuestions } from './ClinicQuestions';
import { clinicTopics } from './clinicTopics';
import { ShopTutorial } from '../components/ShopTutorial';
import { decisions } from './decisions';
import { ClinicVisual } from './ClinicDemos';
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  ClipboardList,
  Store,
  Stethoscope,
  Ticket,
  Boxes,
  ReceiptText,
  Network,
  Code2,
  Globe,
  Smartphone,
  Workflow,
  PenTool,
  SearchCheck,
} from 'lucide-react';
import { topicKeys, topics, tools, toolKeys, type Topic, type Tool } from './topics';
import { guides, type Guide } from './guides';
import { CatalogExample } from '../components/CatalogExamples';
import { ToolPanel } from './Tools';
import { catalog, clinicSite, shopSite } from '../data/catalog';
import type { DetailPath } from '../data/catalogRoutes';
import { applyPageSeo, type PageSeo } from '../lib/seo';

const origin = 'https://anythingssolution.com';
const icons = {
  clinic: ClipboardList,
  shop: Store,
  homeopathy: Stethoscope,
  cinema: Ticket,
  stock: Boxes,
  billing: ReceiptText,
  erp: Network,
  software: Code2,
  website: Globe,
  app: Smartphone,
  automation: Workflow,
  design: PenTool,
  seo: SearchCheck,
};
const hubs = {
  guides: [
    'Business software guides',
    'Find answers for your clinic, shop or business. Try worked examples, compare workflows and explore software from ATS in Raipur.',
  ],
  tools: [
    'Free business tools',
    'Print OPD tokens, prepare a bill, check stock or estimate a software project. Use ten tools directly in your browser without signing in.',
  ],
};
export const paths = [
  'guides',
  'tools',
  ...guides.map((g) => 'guides/' + g.slug),
  ...toolKeys.map((key) => 'tools/' + key),
];
function identify(path: string) {
  const guide = guides.find((g) => path === 'guides/' + g.slug);
  const tool = toolKeys.find((key) => path === 'tools/' + key);
  const topic = guide?.topic ?? (tool && tools[tool][0]);
  const [title, description] = guide
    ? [guide.title, guide.answer]
    : tool
      ? tools[tool].slice(1)
      : hubs[path as keyof typeof hubs];
  const photo =
    guide?.photo == null ? undefined : catalog[topics[guide.topic][1] as DetailPath].steps[guide.photo];
  return { guide, tool, topic, title, description, photo };
}
export function resourceSeo(path: string): PageSeo {
  const { guide, tool, topic, title, description, photo } = identify(path);
  const sections = guide && clinicTopics[guide.slug];
  const url = origin + '/' + path;
  const hub = path.split('/')[0] as keyof typeof hubs;
  const publisher = { '@id': origin + '/#organization' };
  const trail = [['ATS', origin + '/'], [hubs[hub][0], origin + '/' + hub], ...(topic ? [[title, url]] : [])];
  return {
    title: title + ' | ATS',
    description,
    url,
    ...(photo ? { image: origin + photo[2], imageAlt: photo[3] } : {}),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': topic ? 'WebPage' : 'CollectionPage',
      url,
      name: title,
      description,
      publisher,
      inLanguage: topic === 'shop' ? 'hi' : 'en',
      isPartOf: { '@id': origin + '/#website' },
      mainEntity: guide
        ? {
            '@type': 'Article',
            headline: title,
            ...(sections && {
              inLanguage: ['en', 'hi', 'hi-Latn'],
              hasPart: sections.map(({ id, title }) => ({
                '@type': 'WebPageElement',
                name: title,
                url: url + '#cq-' + id,
              })),
            }),
            author: publisher,
            description,
            url,
            ...(photo ? { image: origin + photo[2] } : {}),
          }
        : tool
          ? {
              '@type': 'WebApplication',
              name: title,
              url,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
            }
          : {
              '@type': 'ItemList',
              itemListElement: paths
                .filter((p) => p.startsWith(hub + '/'))
                .map((p, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  url: origin + '/' + p,
                  name: identify(p).title,
                })),
            },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map(([name, item], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item,
        })),
      },
    },
  };
}

const searchHints: Record<Topic, string> = {
  clinic: 'doctor patient record token appointment prescription clinic अस्पताल डॉक्टर पर्ची',
  shop: 'krishi udhar khad beej kisan dukan khata hisab stock vasuli agriculture fertilizer shop',
  homeopathy: 'homeopathic dispensary',
  cinema: 'cinema theatre hall ticket box office',
  stock: 'stock inventory godown warehouse',
  billing: 'invoice receipt bill payment',
  erp: 'ERP branch excel',
  software: 'software developer quotation',
  website: 'website cost website design',
  app: 'android ios app',
  automation: 'AI automation',
  design: 'design branding UI UX',
  seo: 'SEO google ranking',
};
function Directory({ isTools }: { isTools: boolean }) {
  const [search, change] = useState('');
  const entries = isTools
    ? toolKeys.map((k) => ({
        topic: tools[k][0],
        url: '/tools/' + k,
        title: tools[k][1],
        answer: tools[k][2],
      }))
    : guides.map((g) => ({ ...g, url: '/guides/' + g.slug }));
  const groups = topicKeys
    .map((key) => ({
      key,
      rows: entries.filter(
        (r) =>
          r.topic === key &&
          search
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .every((word) =>
              [r.title, r.answer, r.url.replaceAll('-', ' '), 'slug' in r ? decisions[r.slug]?.[0] : '', topics[key][0], searchHints[key]]
                .join(' ')
                .toLowerCase()
                .includes(word),
            ),
      ),
    }))
    .filter((g) => g.rows.length);
  return (
    <>
      <label className="res-search">
        <Search />
        <input
          type="search"
          aria-label={isTools ? 'Search tools' : 'Search guides'}
          value={search}
          onChange={(e) => change(e.target.value)}
          placeholder="Search · OPD, उधार, ERP…"
        />
      </label>
      <nav className="res-chips" aria-label="Topics">
        {groups.map(({ key }) => (
          <a key={key} href={'#' + key}>
            {topics[key][0]}
          </a>
        ))}
      </nav>
      {!groups.length && (
        <p role="status">
          No matches. <button onClick={() => change('')}>Show all</button>
        </p>
      )}
      {groups.map(({ key, rows }) => {
        const Icon = icons[key];
        return (
          <section key={key} id={key} data-theme={topics[key][2]} className="res-group">
            <h2>
              <Icon />
              {topics[key][0]}
            </h2>
            <div className="res-cards">
              {rows.map((row, i) => (
                <a href={row.url} key={row.url} lang={key === 'shop' ? 'hi' : 'en'}>
                  <small>
                    {String(i + 1).padStart(2, '0')}
                    <ArrowUpRight />
                  </small>
                  <h3>{row.title}</h3>
                  {isTools && <p>{row.answer}</p>}
                </a>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
const demos: Partial<Record<string, DetailPath>> = {
  'homeopathy-dispensary-workflow': 'homeopathy-software',
  'cinema-seat-booking': 'cinema-management-software',
  'erp-staff-approval-workflow': 'custom-erp-development',
};
function Walkthrough({ guide: g }: { guide: Guide }) {
  const [done, toggle] = useState([false, false, false]);
  const hi = g.topic === 'shop';
  return (
    <section className="res-walk">
      <div className="res-between">
        <h2>{hi ? 'उदाहरण से समझें' : 'Worked example'}</h2>
        <small aria-live="polite">
          {done.filter(Boolean).length} / 3 {hi ? 'जाँचे' : 'checked'}
        </small>
      </div>
      <div className="res-sequence">
        {g.example.map((label, i) => (
          <React.Fragment key={label}>
            {i > 0 && <ArrowRight aria-hidden />}
            <div data-done={done[i]}>{label}</div>
          </React.Fragment>
        ))}
      </div>
      <small>{hi ? 'हर कदम पूरा होने पर निशान लगाएं' : 'Tick each check as you go'}</small>
      {g.steps.map((step, i) => (
        <label key={step} className="res-check">
          <input
            type="checkbox"
            checked={done[i]}
            onChange={() => toggle(done.map((v, j) => (j === i ? !v : v)))}
          />
          <span>{done[i] ? <Check /> : '0' + (i + 1)}</span>
          <span>{step}</span>
        </label>
      ))}
    </section>
  );
}
function Next({ topic, tool, current }: { topic: Topic; tool?: Tool; current?: string }) {
  const [name, slug] = topics[topic];
  const hi = topic === 'shop',
    clinic = topic === 'clinic';
  const examples = catalog[slug as DetailPath]?.project;
  const base = '/' + slug;
  return (
    <section className="res-next">
      <small>Any Things Solution · Raipur</small>
      <h2>{hi ? 'अपनी दुकान का हिसाब शुरू करें' : clinic ? 'Try the clinic workflow' : name}</h2>
      <div className="res-actions">
        <a href={base}>
          {hi ? 'कृषि उधार देखें' : clinic ? 'Explore clinic software' : 'View service'} <ArrowRight />
        </a>
        {clinic && (
          <>
            <a href={clinicSite + '/demo'}>Request demo ↗</a>
            <a href={base + '#pricing'}>Compare plans</a>
            <a href={clinicSite + '/clinic-signup'}>Register clinic ↗</a>
          </>
        )}
        {hi && (
          <>
            <a href={shopSite + '/?demo=1#app'}>नमूना दुकान ↗</a>
            <a href={shopSite + '/#register'}>दुकान जोड़ें ↗</a>
          </>
        )}
        <a
          href={
            'https://wa.me/916261870100?text=' +
            encodeURIComponent(
              hi
                ? 'कृषि उधार का डेमो चाहिए।'
                : 'Hello ATS, I would like ' + (clinic ? 'a demo' : 'a quotation') + ' for ' + name + '.',
            )
          }
        >
          {hi ? 'WhatsApp पर पूछें' : clinic ? 'WhatsApp' : 'Request quote on WhatsApp'} ↗
        </a>
      </div>
      {examples && <a href={'/work/' + examples[0]}>Case study · {examples[1]} ↗</a>}
      <div className="res-links">
        {guides
          .filter((g) => g.slug !== current && g.topic === topic && (!tool || g.tool === tool))
          .slice(0, 3)
          .map((g) => (
            <a key={g.slug} href={'/guides/' + g.slug}>
              {g.title} <ArrowRight />
            </a>
          ))}
        <a href={'/guides#' + topic}>
          {hi ? 'सभी गाइड' : 'All guides · ' + name}
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}
export function ResourcePage({ path }: { path: string }) {
  const { guide: g, topic, tool, title, description, photo } = identify(path);
  const hi = topic === 'shop';
  const clinic = topic === 'clinic';
  const Icon = topic ? icons[topic] : path === 'tools' ? Workflow : ClipboardList;
  useEffect(() => {
    applyPageSeo(resourceSeo(path));
    document.documentElement.lang = hi ? 'hi' : 'en';
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [path, hi]);
  return (
    <div className="ats-catalog res" data-theme={topic ? topics[topic][2] : 'clinic'}>
      <nav className="cat-wrap cat-nav" aria-label="ATS">
        <a href="/">
          <img src="/nav-logo.png" alt="Any Things Solution home" />
        </a>
        <a href="/guides">Guides</a>
        <a href="/tools">Free tools</a>
        <a href="/products">Products</a>
      </nav>
      <main className="cat-wrap">
        <header>
          <small>
            <Icon />
            {topic ? (
              <a href={'/' + (g ? 'guides' : 'tools') + '#' + topic}>{topics[topic][0]}</a>
            ) : (
              'Any Things Solution · Raipur'
            )}
          </small>
          <h1>{title}</h1>
          <p>{description}</p>
          {g && clinicTopics[g.slug] && (
            <a className="res-jump" href="#questions">Hindi examples &amp; common questions ↓</a>
          )}
          {g?.tool && !clinic && (
            <a className="res-jump" href="#try">
              {hi ? 'आज़माएं' : 'Try free'} · {tools[g.tool][1]} ↓
            </a>
          )}
        </header>
        {!topic ? (
          <Directory isTools={path === 'tools'} />
        ) : (
          <>
            {g && (
              <>
                {clinic &&
                  (g.tool ? (
                    <section className="clinic-try">
                      <ToolPanel id={g.tool} guide={g.slug} />
                      <a className="res-jump" href={'/tools/' + g.tool}>
                        {tools[g.tool][1]} ↗
                      </a>
                    </section>
                  ) : (
                    <ClinicVisual slug={g.slug} />
                  ))}
                <ShopTutorial guide={g.slug} />
                <Walkthrough guide={g} />
                {clinic && <ClinicQuestions slug={g.slug} />}
                <section className="res-decision">
                  <h2>{decisions[g.slug][0]}</h2>
                  <div>{decisions[g.slug].slice(1).map((text, i) => (
                    <p key={text}><b aria-hidden="true">{i ? 'B' : 'A'}</b>{text}</p>
                  ))}</div>
                  {(clinic || hi) && <a className="res-jump" href={'/' + topics[g.topic][1] + '#tour'}>
                    {hi ? 'बिल से स्टॉक तक · हिन्दी डेमो' : 'Clinic walkthrough · हिन्दी में देखें'} ↗
                  </a>}
                </section>
                {demos[g.slug] && <CatalogExample slug={demos[g.slug]!} />}
                {photo && (
                  <figure>
                    <a href={photo[2]} target="_blank" rel="noreferrer">
                      <img src={photo[2]} alt={photo[3]} loading="lazy" />
                    </a>
                    <figcaption>{photo[3]} · Open image to enlarge ↗</figcaption>
                  </figure>
                )}
                <section className="res-answer">
                  <h2>{g.question}</h2>
                  <p>{g.reply}</p>
                </section>
                {g.tool && !clinic && (
                  <section id="try">
                    <h2>
                      <a href={'/tools/' + g.tool}>{tools[g.tool][1]} ↗</a>
                    </h2>
                    <ToolPanel id={g.tool} guide={g.slug} />
                  </section>
                )}
              </>
            )}
            {tool && <ToolPanel id={tool} />}
            <Next topic={topic} tool={tool} current={g?.slug} />
          </>
        )}
      </main>
      <footer className="cat-dark">
        <nav className="cat-wrap">
          <a href="/">ATS home</a>
          <a href="/guides">Guides</a>
          <a href="/tools">Free tools</a>
          <a href="/products">Products</a>
          <a href="/privacy-policy">Privacy policy</a>
        </nav>
      </footer>
    </div>
  );
}
