// Test without sending traffic to Google.
const assert = require('node:assert/strict');
const { trackDraft, initAnalytics, saveAnalyticsChoice } = require('../src/lib/analytics.ts');
const scripts = [];
let click;
global.window = new EventTarget();
global.location = new URL('https://anythingssolution.com/krishi-udhar?email=private#register');
global.localStorage = { getItem: () => null, setItem: () => {} };
global.document = {
  referrer: 'https://example.org/private?user=private',
  createElement: () => ({}),
  head: { appendChild: script => scripts.push(script) },
  addEventListener: (name, fn) => { if (name === 'click') click = fn; },
};
global.Element = class {
  constructor(url) { this.url = new URL(url); }
  closest() { return this.url; }
};
initAnalytics();
saveAnalyticsChoice('decline');
assert.equal(scripts.length, 0);
location = new URL('http://localhost:3000/');
saveAnalyticsChoice('allow');
assert.equal(scripts.length, 0);
location = new URL('https://anythingssolution.com/krishi-udhar?email=private#register');
saveAnalyticsChoice('allow');
saveAnalyticsChoice('allow');
assert.equal(scripts.length, 1);
assert.match(scripts[0].src, /gtag\/js\?id=G-VTL9VHWENY$/);
assert.equal(window.dataLayer.filter(x => x[0] === 'config').length, 1);
const links = [
  ['https://wa.me/123?text=private','whatsapp_click'],
  ['mailto:private@example.org','email_click'],
  ['tel:123','phone_click'],
  ['https://clinic-records.anythingssolution.com/demo','clinic_demo_click'],
  ['https://clinic-records.anythingssolution.com/clinic-signup?plan=basic','clinic_signup_click'],
  ['https://krishiudhar.com/#register','shop_signup_click'],
  ['https://krishiudhar.com/?demo=1#app','shop_demo_click'],
];
for (const [url] of links) click({ target: new Element(url) });
assert.deepEqual(window.dataLayer.filter(x => x[0] === 'event').map(x => x[1]), links.map(x => x[1]));
assert(!JSON.stringify(window.dataLayer).includes('private'));
const { draftUrl } = require('../src/lib/enquiry.ts');
for (const channel of ['whatsapp', 'email']) {
  const url = new URL(draftUrl(channel, '  नमस्ते ATS & stock #1? ', 'Test', 'private+demo@example.org'));
  assert.equal(url.searchParams.get(channel === 'email' ? 'body' : 'text'), 'नमस्ते ATS & stock #1?\nTest\nprivate+demo@example.org');
  assert.equal(channel === 'email' ? url.pathname : url.host + url.pathname, channel === 'email' ? 'anythingssolution@gmail.com' : 'wa.me/916261870100');
  trackDraft(channel);
  assert.deepEqual([...window.dataLayer.at(-1)], ['event', 'enquiry_draft', { channel }]);
}
const enquiry = new Element('https://wa.me/916261870100?text=private');
enquiry.url.dataset = {placement: 'service'};
click({target: enquiry});
assert.deepEqual([...window.dataLayer.at(-1)], ['event', 'whatsapp_click', {placement: 'service'}]);
assert(!JSON.stringify(window.dataLayer).includes('private'));
const length = window.dataLayer.length;
saveAnalyticsChoice('decline');
trackDraft('email');
click({target:new Element(links[0][0])});
assert.equal(window.dataLayer.length,length);
assert.equal(window['ga-disable-G-VTL9VHWENY'],true);
console.log('Verified consent, tag deduplication, 7 CTA events, URL minimisation and opt-out.');
