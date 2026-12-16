// Use CommonJS for GSAP's Node entry point. The browser keeps its normal Vite bundle.
const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { dirname } = require('node:path');
const { createElement } = require('react');
const { renderToString } = require('react-dom/server');
const { HeroSection } = require('../src/components/HeroSection.tsx');
const { Preloader } = require('../src/components/Preloader.tsx');
const { ServicePage, serviceSeo } = require('../src/components/ServicePage.tsx');
const { ProjectDetailPage, projectSeo } = require('../src/components/ProjectDetailPage.tsx');
const { PrivacyPolicyPage, privacySeo } = require('../src/components/PrivacyPolicyPage.tsx');
const { PROJECTS } = require('../src/data/projects.ts');
const { industries, industryFor } = require('../src/data/industries.ts');
const { services } = require('../src/data/services.ts');
const { homeSeo } = require('../src/lib/seo.ts');

const { CatalogPage, catalogSeo } = require('../src/components/CatalogPage.tsx');
const { catalog } = require('../src/data/catalog.ts');
const { catalogPaths, productPaths } = require('../src/data/catalogRoutes.ts');

const { ResourcePage, paths, resourceSeo } = require('../src/resources/ResourcePage.tsx');
const template = readFileSync('dist/index.html', 'utf8');
const urls = new Set();
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function emit(seo, component, props = {}) {
  const route = new URL(seo.url).pathname;
  const file = route === '/' ? 'dist/index.html' : 'dist' + route + '.html';
  const tags = {
    description: seo.description,
    'og:url': seo.url,
    'og:title': seo.title,
    'twitter:title': seo.title,
    'og:description': seo.description,
    'twitter:description': seo.description,
    'og:image': seo.image ?? homeSeo.image,
    'twitter:image': seo.image ?? homeSeo.image,
    'og:image:alt': seo.imageAlt ?? homeSeo.imageAlt,
    'twitter:image:alt': seo.imageAlt ?? homeSeo.imageAlt,
  };
  let html = template
    .replace(/<title>.*?<\/title>/, () => '<title>' + escape(seo.title) + '</title>')
    .replace(/<link rel="canonical" href="[^"]+"/, () => '<link rel="canonical" href="' + seo.url + '"')
    .replace(/<meta\s+(name|property)="([^"]+)"\s+content="[^"]*"/g, (tag, attr, key) =>
      Object.hasOwn(tags, key) ? `<meta ${attr}="${key}" content="${escape(tags[key])}"` : tag);
  if (seo.jsonLd?.inLanguage === 'hi') html = html.replace('<html lang="en">','<html lang="hi">');
  if (seo.jsonLd) {
    const data = JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c');
    html = html.replace('</head>', () =>
      `<script type="application/ld+json" id="ats-page-jsonld">${data}</script></head>`);
  }
  let content = renderToString(createElement(component, props));
  if (route === '/') {
    // Match the initial loading screen until React takes over. Keep hash links unobstructed.
    const loader = renderToString(createElement(Preloader, { isLoading: true, onComplete() {} }));
    content = '<div class="bg-white text-[#111111]">' + content +
      '<div id="initial-loader" hidden>' + loader + '</div></div>';
    html = html.replace('window.scrollTo(0,0);',
      "if(!location.hash)document.getElementById('initial-loader').hidden=false;window.scrollTo(0,0);");
  }
  html = html.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>');
  if (urls.has(seo.url) || !html.includes('rel="canonical" href="' + seo.url + '"') ||
      !html.includes('<h1') || !html.includes('property="og:url" content="' + seo.url + '"')) {
    throw Error('Invalid prerender for ' + seo.url);
  }
  // The independent clinic product must never inherit client case study assets.
  if (productPaths.some(slug => route === '/' + slug) || route === '/products') {
    const product = catalog[route.slice(1)];
    if (/trivedi|\/portfolio\/homeopathy-|\/work\/homeopathy-clinic/i.test(html + JSON.stringify(product))) {
      throw Error('Client project content on product page ' + route);
    }
  }
  urls.add(seo.url);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

emit(homeSeo, HeroSection, { isLoading: true, onReplayLoader() {} });
for (const slug of Object.keys(services)) if (!industryFor(slug)) emit(serviceSeo(slug), ServicePage, { slug });
for (const project of PROJECTS) emit(projectSeo(project), ProjectDetailPage, { slug: project.slug });
emit(privacySeo(), PrivacyPolicyPage);
for (const slug of catalogPaths) emit(catalogSeo(slug), CatalogPage, { slug });

for (const path of paths) emit(resourceSeo(path), ResourcePage, { path });

// Append new industry pages after the original sitemap entries.
for (const slug of Object.keys(industries)) emit(serviceSeo(slug), ServicePage, { slug });

const entries = Array.from(urls, url => '  <url><loc>' + escape(url) + '</loc></url>');
const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n');
writeFileSync('dist/sitemap.xml', sitemap);
console.log('Prerendered ' + urls.size + ' pages and sitemap.xml');
