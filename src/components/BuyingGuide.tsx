import React, { useState } from 'react';
import { draftUrl } from '../lib/enquiry';
import { clinicPlans } from '../data/catalog';

const options = {
  'clinic-management-software': {
    title: 'What does your clinic need?',
    choices: [
      ['One doctor', 'For one branch and up to two staff, try Basic at ₹' + clinicPlans[0].price.toLocaleString('en-IN') + ' per month. Ask reception to book a follow-up and check that the doctor can open the earlier visit.', 'Can you show a Basic plan demo for one doctor, from reception to follow-up?'],
      ['Dispensing desk', 'Ask for a Pro demo with two prescriptions. Have the dispenser complete one and check that the other stays visible. Confirm staff limits and messaging charges for your team.', 'Can you show the Pro dispensing queue and explain staff and messaging costs?'],
      ['Moving old records', 'Prepare a blank copy of your register with column headings only. Ask which fields can move, how duplicate family numbers are handled and what the import will cost. Keep real patient records private.', 'Which clinic records can be imported, how do you verify the result and what does migration cost?'],
    ],
  },
  'website-development-raipur': {
    title: 'What will your website cost in year two?',
    choices: [
      ['Five-page site', 'Example only. A ₹14,500 build plus ₹2,500 hosting comes to ₹17,000 in year one. At unchanged hosting rates, two years total ₹19,500 before domain renewal, maintenance and edits.', 'Can you quote a five-page website with build, hosting, domain renewal and annual support listed separately?'],
      ['Catalogue', 'Example only. A ₹26,000 build plus ₹2,500 hosting each year comes to ₹31,000 over two years. Ask who updates prices and how many new products the support fee covers.', 'Can you quote a catalogue website including staff editing access and second-year costs?'],
      ['Online checkout', 'Example only. A ₹43,500 build plus ₹2,500 annual hosting comes to ₹48,500 over two years. Budget separately for payment processing, shipping integrations, domain and maintenance.', 'Can you separate the checkout build cost from recurring fees and order-based charges?'],
    ],
  },
  'cinema-management-software': {
    title: 'What should you test at the box office?',
    choices: [
      ['Ticket printer', 'Bring the printer model and roll width. Print the longest film title, show time and seat numbers. Repeat the sale as a duplicate print and check that the shift total stays unchanged.', 'Can we test our thermal printer and duplicate ticket layout before a cinema software quote?'],
      ['Two counters', 'Select the last available seat at both counters. Confirm the first sale and check that the second operator gets a clear warning before taking money.', 'Can you demonstrate simultaneous seat selection at two cinema counters?'],
      ['Shift closing', 'For ten ₹150 tickets with one full refund, expected net ticket receipts are ₹1,350. Ask the operator to match the nine paid tickets to cash and digital receipts.', 'Can you show how refunded tickets affect a cinema shift closing report?'],
    ],
  },
} satisfies Record<string, { title: string; choices: [string, string, string][] }>;

export function BuyingGuide({ slug }: { slug: string }) {
  const [selected, select] = useState(0);
  if (!Object.hasOwn(options, slug)) return null;
  const { title, choices } = options[slug as keyof typeof options];
  const [, detail, request] = choices[selected];
  const website = slug === 'website-development-raipur';
  return <section className="ats-compare">
    <h2>{title}</h2>
    <div className="ats-options" role="group" aria-label={title}>
      {choices.map(([label], i) => <button type="button" key={label} aria-pressed={i === selected}
        onClick={() => select(i)}>{label}</button>)}
    </div>
    <p aria-live="polite">{detail}</p>
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-semibold underline underline-offset-4">
      <a data-placement={website ? 'service' : 'product'} href={draftUrl('whatsapp', 'Hello ATS, ' + request)}>Ask about this on WhatsApp ↗</a>
      {website && <a href="/tools/website-cost-calculator">Change the sample rates ↗</a>}
    </div>
  </section>;
}
