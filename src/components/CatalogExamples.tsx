import React, { useState } from 'react';
import { ArrowRight, Armchair, Boxes, ClipboardList, FilePenLine, HandCoins, Hospital, PackageCheck, Pill, ReceiptText, Store, Stethoscope, Ticket, Users, Wallet, type LucideIcon } from 'lucide-react';
import type { DetailPath, productPaths } from '../data/catalogRoutes';

const money = (value: number) => '₹' + value.toLocaleString('en-IN');
type Stage = [LucideIcon, string, string];
const journeys = {
  'clinic-management-software': [
    [Ticket, 'Booking', 'Choose a first consultation. Token #5 is available at about 17:28.'],
    [ReceiptText, 'Reception', 'Approve the fee after discount, then check in when the patient arrives.'],
    [Stethoscope, 'Doctor', 'Open token #5 from the queue, review visit history and record the prescription.'],
  ],
  'homeopathy-software': [
    [FilePenLine, 'Doctor', 'The doctor saves the prescription in the clinic’s format.'],
    [Pill, 'Dispensary', 'The counter receives a preparation list for this visit.'],
    [PackageCheck, 'Handover', 'The patient receives the order and a printed copy.'],
  ],
  'custom-erp-development': [
    [Store, 'Counter', 'The cashier requests a ₹500 refund against ₹8,000 collected.'],
    [Users, 'Manager', 'The manager reviews the original sale and approves the refund.'],
    [Wallet, 'Owner', 'The closing report shows ₹8,000 − ₹500 = ₹7,500 net.'],
  ],
} satisfies Record<string, Stage[]>;

export const symbols = {
  'clinic-management-software': Hospital, 'krishi-udhar': Store,
  'homeopathy-software': Stethoscope, 'cinema-management-software': Ticket,
  'inventory-management-software': Boxes, 'billing-software-development': ReceiptText,
  'custom-erp-development': ClipboardList,
};

export function ProductFlow({ slug }: { slug: typeof productPaths[number] }) {
  const items: [LucideIcon, string][] = slug === 'krishi-udhar'
    ? [[Boxes, 'स्टॉक'], [ReceiptText, 'बिल'], [HandCoins, 'उधार खाता']]
    : [[Ticket, 'Token'], [ReceiptText, 'Check-in'], [Stethoscope, 'Visit']];
  return <div className="cat-flow" lang={slug === 'krishi-udhar' ? 'hi' : 'en'}>
    {items.map(([Icon, label], i) => <React.Fragment key={label}>
      {i > 0 && <ArrowRight aria-hidden />}
      <span><Icon aria-hidden />{label}</span>
    </React.Fragment>)}
  </div>;
}

function Journey({ slug }: { slug: keyof typeof journeys }) {
  const [current, select] = useState(0);
  const stages = journeys[slug];
  const next = (current + 1) % stages.length;
  return <>
    <small>Example · {slug === 'custom-erp-development' ? 'Refund #24' : slug === 'homeopathy-software' ? 'Order #08' : 'OPD token #5'}</small>
    <div className="cat-flow">{stages.map(([Icon, label], i) => <React.Fragment key={label}>
      {i > 0 && <ArrowRight aria-hidden />}
      <button aria-pressed={i === current} onClick={() => select(i)}><Icon aria-hidden />{label}</button>
    </React.Fragment>)}</div>
    <div className="cat-status" aria-live="polite">{stages[current][2]}</div>
    <button className="cat-btn" onClick={() => select(next)}>{next ? 'Next · ' + stages[next][1] : 'Replay example'} <ArrowRight /></button>
  </>;
}

function Cinema() {
  const [ticket, setTicket] = useState<'draft' | 'issued' | 'copy'>('draft');
  const [selected, choose] = useState(['B2', 'B3']);
  return <>
    <small>Example · Select seats · ₹150 each</small>
    <div className="cat-screen">SCREEN</div>
    <div className="cat-seats">{['A', 'B', 'C'].flatMap(row => [1,2,3,4,5].map(number => {
      const id = row + number;
      const sold = ['A2','C4','C5'].includes(id);
      return <button key={id} disabled={sold || ticket !== 'draft'} aria-label={id + (sold ? ' sold' : '')} aria-pressed={selected.includes(id)}
        onClick={() => choose(ids => ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id])}>
        <Armchair aria-hidden />{id}
      </button>;
    }))}</div>
    <div className="cat-row">Grey seats sold <strong aria-live="polite">{selected.length} × ₹150 = {money(selected.length * 150)}</strong></div>
    {ticket === 'draft'
      ? <button className="cat-btn" disabled={!selected.length} onClick={() => setTicket('issued')}>Issue sample ticket</button>
      : <div className="ats-slip">
          <p role="status">Demo #001 · {ticket === 'issued' ? 'Original' : 'Duplicate'} · {selected.join(', ')}</p>
          <div className="cat-actions">
            {ticket === 'issued' && <button className="cat-btn" onClick={() => setTicket('copy')}>Preview reprint</button>}
            <button onClick={() => { choose(['B2', 'B3']); setTicket('draft'); }}>Reset ticket</button>
          </div>
        </div>}
  </>;
}

const ledgers = {
  'krishi-udhar': { title:'उदाहरण · रमेश का खाता', initial:1000, max:3200, step:100, label:'आज मिले', first:'आज का बिल', second:'पुराना बाकी', total:'कुल बाकी' },
  'inventory-management-software': { title:'Example · Stock register', initial:12, max:37, step:1, label:'Bags sold', first:'Received', second:'Supplier return', total:'In stock' },
  'billing-software-development': { title:'Example · Receipt #18', initial:800, max:1050, step:50, label:'Payment received', first:'Bill amount', second:'Return credit', total:'Still due' },
};
function Ledger({ slug }: { slug: keyof typeof ledgers }) {
  const spec = ledgers[slug];
  const [amount, setAmount] = useState(spec.initial);
  const stock = slug === 'inventory-management-software';
  const shop = slug === 'krishi-udhar';
  const adjustment = stock ? -3 : shop ? 3000 : -150;
  const opening = stock ? 40 : shop ? 3200 : 1200;
  const balance = opening + adjustment - amount;
  const format = stock ? (n: number) => n + (n === 1 ? ' bag' : ' bags') : money;
  return <>
    <small>{spec.title}</small>
    <div className="cat-row">{spec.first}<strong>{format(opening)}</strong></div>
    <div className="cat-row">{spec.second}<strong>{adjustment < 0 ? '−' : '+'}{format(Math.abs(adjustment))}</strong></div>
    <label className="cat-row" htmlFor="received">{spec.label}<strong>{format(amount)}</strong></label>
    <input id="received" type="range" min="0" max={spec.max} step={spec.step} value={amount}
      aria-valuetext={format(amount)} onChange={e => setAmount(Number(e.target.value))} />
    <div className="cat-scale"><span>{format(0)}</span>{shop ? 'रकम बदलकर देखें' : 'Drag to try'}<span>{format(spec.max)}</span></div>
    {shop && <div className="ats-options" role="group" aria-label="आज कितना मिला?">
      {[0, 1000, opening].map(value => <button key={value} aria-pressed={amount === value} onClick={() => setAmount(value)}>
        {value === 0 ? 'पूरा उधार' : value === opening ? 'पूरा मिला' : '₹1,000 मिले'}
      </button>)}
    </div>}
    <output htmlFor="received">
      {shop && <div className="cat-row">इस बिल पर बाकी <strong>{money(opening - amount)}</strong></div>}
      <div className="cat-row">{spec.total}<strong>{format(balance)}</strong></div>
      {shop && <p>{amount === opening ? 'आज का बिल चुक गया। पुराना ₹3,000 अभी बाकी है।' : 'पुराना ₹3,000 और आज का ' + money(opening - amount) + ' जोड़कर कुल बाकी दिखाया है।'}</p>}
      {stock && <div>{balance < 30 ? format(30 - balance) + ' below minimum' : 'Minimum met · 30 bags'}</div>}
    </output>
  </>;
}

export function CatalogExample({ slug }: { slug: DetailPath }) {
  return <div className="cat-example" lang={slug === 'krishi-udhar' ? 'hi' : 'en'}>
    <div>{slug === 'cinema-management-software' ? <Cinema /> :
      slug === 'krishi-udhar' || slug === 'inventory-management-software' || slug === 'billing-software-development'
        ? <Ledger slug={slug} /> : <Journey slug={slug} />}</div>
  </div>;
}
