// Run with node --require tsx/cjs scripts/check-resources.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { decisions } = require('../src/resources/decisions.ts');
const { guides } = require('../src/resources/guides.ts');
const { toolKeys, topics } = require('../src/resources/topics.ts');
const {
  calculation,
  calculators,
  guideExamples,
  slots,
  balance,
} = require('../src/resources/calculations.ts');

assert.equal(guides.length, 58);
assert.equal(toolKeys.length, 10);
assert.deepEqual(Object.keys(decisions).sort(), guides.map(g => g.slug).sort());
assert.equal(new Set(Object.values(decisions).flat()).size, guides.length * 3);
const unique = new Set();
for (const guide of guides) {
  const html = fs.readFileSync('dist/guides/' + guide.slug + '.html', 'utf8');
  assert.match(html, /class="res-decision"/);
  for (const text of decisions[guide.slug]) assert.ok(html.includes(text.replaceAll('&', '&amp;').replaceAll("'", "&#x27;")), guide.slug);
  assert(!unique.has(guide.answer));
  unique.add(guide.answer);
  assert(html.includes('href="/' + topics[guide.topic][1] + '"'), guide.slug);
  assert.equal(guide.steps.length, 3);
  assert.equal(guide.example.length, 3);
  if (guide.tool) assert(html.includes('href="/tools/' + guide.tool + '"'), guide.slug);
  if (guide.topic === 'clinic') assert.doesNotMatch(html, /trivedi|homeopathy-|\/portfolio\//i);
  if (guide.topic === 'shop') assert.match(html, /<html lang="hi">/);
}
for (const [slug, { tool, values }] of Object.entries(guideExamples)) {
  assert.equal(guides.find((g) => g.slug === slug)?.tool, tool);
  assert.equal(values.length, calculators[tool].fields.length);
  assert(Array.isArray(calculation(tool, values.map(String))), slug);
}
const check = (key, values) => calculation(key, values.map(String));
assert.equal(balance(3000, 3200, 0, 1000), 5200);
assert.equal(balance(0, 1.1, 0.2, 1), -0.1);
assert.deepEqual(slots('09:00', '10:05', 30), ['09:00', '09:30']);
assert.deepEqual(slots('10:00', '09:00', 15), []);
assert.deepEqual(slots('09:00', '10:00', 0), []);
assert.equal(check('stock-calculator', [18, 12, 7, 0, 0, 22])[1][1], '-1 · short');
assert.equal(check('cinema-revenue-calculator', [80, 1, 80, 0, 112.5]).at(-1)[1], '₹9,000');
assert.equal(typeof check('cinema-revenue-calculator', [80, 1, 81, 0, 150]), 'string');
assert.equal(check('app-cost-calculator', [6, 1, 5, 2, 3, 3000])[1][1], '₹51,000');
assert.equal(check('erp-cost-estimator', [3, 5, 5, 1, 4, 3000])[1][1], '₹72,000');
assert.equal(check('website-cost-calculator', [2, 2000, 6, 500, 8000, 2500])[1][1], '₹17,500');
for (const [key, c] of Object.entries(calculators)) {
  const def = c.fields.map((f) => f[1]);
  assert(Array.isArray(check(key, def)));
  for (const bad of ['', -1, NaN, Infinity, 1e15])
    assert.equal(typeof check(key, [bad, ...def.slice(1)]), 'string');
}
console.log(
  'Verified 58 guide mappings, 10 tool routes, worked examples, calculator limits and slot generation.',
);

const { layout, availability, registerCsv, minutesByType } = require('../src/resources/clinicModel.ts');
const hour = layout('17:00', '18:00');
assert.deepEqual(
  hour.map((t) => t.time),
  ['17:00', '17:07', '17:14', '17:21', '17:28', '17:38', '17:43'],
);
assert.deepEqual(
  hour.map((t) => t.type),
  ['follow', 'follow', 'follow', 'follow', 'first', 'acute', 'chronic'],
);
assert.equal(availability(hour[4], 'follow', []), 'Reserved');
assert.equal(availability(hour[4], 'first', []), 'Available');
assert.equal(availability(hour[4], 'first', [5]), 'Booked');
assert.equal(layout('17:00', '20:00').length, 24);
assert.equal(registerCsv(hour).split('\r\n').length, 8);
assert.equal(layout('17:00', '17:13')[0].type, 'chronic');
assert.equal(layout('17:00', '17:06').length, 0);
assert.equal(layout('17:00', '20:00', { ...minutesByType, first: 0 }).length, 0);
assert.equal(layout('18:00', '17:00').length, 0);
for (const guide of guides.filter((g) => g.topic === 'clinic')) {
  const page = fs.readFileSync('dist/guides/' + guide.slug + '.html', 'utf8');
  assert(page.includes('opd-banner'), guide.slug);
  assert.doesNotMatch(page, /15-minute|Shift prefix|P102|Dr[.] Trivedi/i);
}
console.log('Clinic check passed: 10 visual demos, visit eligibility, session planning and CSV.');

// Verify the actual crawler-visible output, including links between clinic guides.
const { clinicTopics } = require('../src/resources/clinicTopics.ts');
const clinicGuides = guides.filter(g => g.topic === 'clinic').map(g => g.slug);
assert.deepEqual(Object.keys(clinicTopics).sort(), clinicGuides.sort());
const counts = { product: 0, guide: 0 };
const seenQuestions = new Set();
const ids = new Set();
const escapeText = s => s.replaceAll('&', '&amp;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;');
for (const slug of clinicGuides) {
  const page = fs.readFileSync('dist/guides/' + slug + '.html', 'utf8');
  const schema = JSON.parse(page.match(/id="ats-page-jsonld">([\s\S]*?)<\/script>/)[1]);
  const topicsForGuide = clinicTopics[slug];
  assert.deepEqual(schema.mainEntity.hasPart.map(p => p.url),
    topicsForGuide.map(t => schema.url + '#cq-' + t.id));
  assert.ok(page.includes(slug === 'clinic-patient-portal' ? '/login?portal=patient' : '/demo'));
  for (const { id, steps, questions } of topicsForGuide) {
    assert.ok(!ids.has(id) && page.includes('id="cq-' + id + '"'));
    ids.add(id);
    assert.equal(steps.length, 3);
    assert.ok(questions.length);
    for (const [kind, hi, en, answer] of questions) {
      assert.ok(!seenQuestions.has(hi));
      seenQuestions.add(hi);
      counts[kind]++;
      for (const s of [hi, en, answer]) assert.ok(page.includes(escapeText(s)), s);
    }
  }
  const links = [...page.matchAll(/href="\/guides\/([\w-]+)#(cq-[\w-]+)"/g)];
  assert.ok(links.length);
  for (const [, target, id] of links) {
    const other = fs.readFileSync('dist/guides/' + target + '.html', 'utf8');
    assert.ok(other.includes('id="' + id + '"'), target + '#' + id);
  }
}
assert.equal(ids.size, 20);
assert.deepEqual(counts, { product: 61, guide: 35 });
console.log('Verified 20 clinic examples, 96 bilingual questions, article sections and guide links.');
