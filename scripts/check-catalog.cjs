// Run after npm run build. Check the deployed HTML independently of JS navigation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { catalogPaths, customPaths, productPaths } = require('../src/data/catalogRoutes.ts');
const { catalog, clinicSite, shopSite } = require('../src/data/catalog.ts');
const origin = 'https://anythingssolution.com';
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
assert.equal(sitemap, fs.readFileSync('public/sitemap.xml', 'utf8'));
const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
const paths = new Set(urls.map(url => new URL(url).pathname));
assert.equal(paths.size, urls.length);
const llms = fs.readFileSync('dist/llms.txt', 'utf8');
const links = Array.from(llms.matchAll(/^- \[[^\]]+\]\((https:\/\/[^)]+)\)/gm), m => m[1]);
for (const slug of productPaths) assert.ok(links.includes(origin + '/' + slug), slug);
for (const link of links) if (new URL(link).origin === origin) assert.ok(urls.includes(link), link);
const manifest = JSON.parse(fs.readFileSync('dist/.well-known/ard.json', 'utf8'));
assert.ok(manifest.entries.length);
for (const entry of manifest.entries) {
  assert.equal(new URL(entry.url).origin, origin);
  assert.match(fs.readFileSync('dist' + new URL(entry.url).pathname, 'utf8'), /^---\nname: /);
}
const pages = new Map();
const titles = new Set();
for (const path of paths) {
  const html = fs.readFileSync('dist' + (path === '/' ? '/index' : path) + '.html', 'utf8');
  pages.set(path, html);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'), path);
  assert.ok(html.includes('property="og:url" content="' + origin + path + '"'), path);
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert.ok(!titles.has(title), title);
  titles.add(title);
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) JSON.parse(m[1]);
  for (const m of html.matchAll(/<img[^>]+src="(\/[^"]+)"/g)) assert.ok(fs.existsSync('dist' + m[1]), m[1]);
}
const reachable = new Set(['/']);
for (const path of reachable) {
  for (const [,href] of pages.get(path).matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const target = new URL(href, origin + path);
    if (target.origin !== origin) continue;
    if (/\.(png|jpe?g|webp)$/i.test(target.pathname)) {
      assert.ok(fs.existsSync('dist' + target.pathname), href);
      continue;
    }
    assert.ok(paths.has(target.pathname), path + ' links to ' + href);
    if (target.hash && (catalogPaths.includes(path.slice(1)) || /^\/(guides|tools)(\/|$)/.test(target.pathname))) {
      assert.ok(pages.get(target.pathname).includes('id="' + target.hash.slice(1) + '"'), href);
    }
    reachable.add(target.pathname);
  }
}
assert.equal(reachable.size, paths.size, 'Every sitemap page needs a crawlable path from home');
const { industries } = require('../src/data/industries.ts');
for (const slug of Object.keys(industries)) {
  const html = pages.get('/' + slug);
  assert.ok(html.includes('aria-label="Example workflow"') && html.includes('href="' + industries[slug].destination + '"'), slug);
  assert.doesNotMatch(html, /#undefined|noindex/i);
}
for (const slug of catalogPaths) assert.ok(reachable.has('/' + slug), slug);
for (const path of paths) {
  if (!/^\/(guides|tools)(\/|$)/.test(path)) continue;
  assert.ok(reachable.has(path), path);
  const html = pages.get(path);
  assert.match(html, /id="ats-page-jsonld"/);
  assert.match(html, /name="description" content="[^"]+"/);
  if (html.includes('href="/clinic-management-software"')) {
    assert.doesNotMatch(html, /trivedi|\/portfolio\/homeopathy-|\/work\/homeopathy-clinic/i);
  }
}
for (const [slug,page] of Object.entries(catalog)) {
  for (const [, , src, alt] of page.steps) {
    if (src.startsWith('/')) assert.ok(fs.existsSync('dist' + src) && alt.length, src);
    if (slug === 'clinic-management-software') assert.ok(src.startsWith('/products/'), src);
  }
  const html = pages.get('/' + slug);
  assert.ok(html.includes('https://wa.me/916261870100?text='), slug);
  assert.ok(html.includes('tel:+916261870100'), slug);
  if (customPaths.includes(slug)) assert.ok(html.includes('Request quotation') && !html.includes('/clinic-signup'), slug);
  if (productPaths.includes(slug)) assert.doesNotMatch(JSON.stringify(page), /trivedi|homeopathy-/i);
}
const clinic = pages.get('/clinic-management-software');
for (const html of [pages.get('/products'), clinic]) {
  assert.doesNotMatch(html, /trivedi|\/portfolio\/homeopathy-|\/work\/homeopathy-clinic/i);
  assert.ok(html.includes('src="' + catalog['clinic-management-software'].steps[0][2] + '"'));
}
for (const link of ['/demo', '/pricing', '/clinic-signup', '/clinic-signup?plan=basic', '/clinic-signup?plan=pro'])
  assert.ok(clinic.includes(clinicSite + link), link);
for (const link of ['/#register', '/?demo=1#app', '/videos/'])
  assert.ok(pages.get('/krishi-udhar').includes(shopSite + link), link);
console.log('Verified ' + paths.size + ' pages and ' + catalogPaths.length + ' catalog routes, screenshots, schema, links and contact destinations.');

const { buyerQuestions } = require('../src/data/buyerQuestions.ts');
const { services } = require('../src/data/services.ts');
const questions = new Set();
for (const slug of [...Object.keys(services), ...productPaths, ...customPaths]) {
  const html = pages.get('/' + slug);
  const cards = [...html.matchAll(/<article lang="(?:en|hi)"><h3>(.*?)<\/h3><p>(.*?)<\/p><a href="([^"]+)">/gs)];
  assert.equal(cards.length, 3, slug);
  for (const [i, [question, answer, link]] of buyerQuestions[slug].entries()) {
    assert.ok(!questions.has(question), question);
    questions.add(question);
    assert.ok(paths.has(link) && link !== '/' + slug, link);
    const escaped = [question, answer].map(t => t.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;'));
    assert.deepEqual(cards[i].slice(1), [...escaped, link], slug);
  }
}
const videoLinks = html => [...html.matchAll(/href="(https:\/\/krishiudhar\.com\/videos\/[^"]+\/)"/g)].map(m => m[1]);
const videos = new Set(videoLinks(pages.get('/krishi-udhar')));
assert.equal(videos.size, 7);
const lessons = [...pages].filter(([path]) => path.startsWith('/guides/')).flatMap(([, html]) => videoLinks(html));
assert.equal(lessons.length, 9);
assert.deepEqual(new Set(lessons), videos);
console.log('Verified ' + questions.size + ' distinct buyer questions, answer links and seven Hindi tutorials across nine guides.');
