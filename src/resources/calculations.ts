import type { Tool } from './topics';
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
export const paise = (n: number) => Math.round(n * 100);
export const balance = (opening: number, sales: number, returns: number, paid: number) =>
  (paise(opening) + paise(sales) - paise(returns) - paise(paid)) / 100;

type Field = [label: string, initial: number, max?: number, step?: number];
type Result = [label: string, value: string];
export interface Calculator {
  fields: Field[];
  hint: string;
  compute: (values: number[]) => Result[] | string;
}
export const calculators = {
  'udhar-calculator': {
    fields: [
      ['पुराना बाकी ₹', 3000],
      ['आज की बिक्री ₹', 3200],
      ['वापस माल ₹', 0],
      ['कुल जमा ₹', 1000],
    ],
    hint: 'पुराना बाकी + बिक्री − माल वापसी − जमा। आज मिले पैसे में पुरानी वसूली भी शामिल करें।',
    compute: ([old, sale, back, paid]) => {
      const due = balance(old, sale, back, paid);
      return [
        ['जमा से पहले', inr(balance(old, sale, back, 0))],
        [due < 0 ? 'ग्राहक की अतिरिक्त जमा' : 'कुल बाकी', inr(Math.abs(due))],
      ];
    },
  },
  'stock-calculator': {
    fields: [
      ['Opening units', 40],
      ['Deliveries', 0],
      ['Units sold', 12],
      ['Supplier returns', 3],
      ['Saleable customer returns', 0],
      ['Physical count', 25],
    ],
    hint: 'Use the same unit and cut-off time for all six entries. A negative variance means fewer units on the shelf.',
    compute: ([start, incoming, sold, sentBack, returned, count]) => {
      const expected = start + incoming + returned - sold - sentBack;
      if (expected < 0) return 'Outflow exceeds available stock. Check units and missing deliveries.';
      return [
        ['Expected stock', String(expected)],
        [
          'Physical − expected',
          String(count - expected) +
            (count === expected ? ' · matched' : count < expected ? ' · short' : ' · extra'),
        ],
      ];
    },
  },
  'cinema-revenue-calculator': {
    fields: [
      ['Seats per show', 100, 10000],
      ['Shows', 4, 24],
      ['Tickets sold before refunds', 300, 240000],
      ['Tickets refunded', 5, 240000],
      ['Price per ticket ₹', 150, 100000, 0.01],
    ],
    hint: 'Use one ticket price and full refunds. Occupancy uses retained tickets. Excludes taxes, fees and concessions.',
    compute: ([seats, shows, sold, refunds, price]) => {
      if (!seats || !shows || refunds > sold || sold - refunds > seats * shows)
        return 'Check capacity and refunds. Retained tickets must fit the scheduled shows.';
      return [
        ['Paid occupancy', (((sold - refunds) * 100) / (seats * shows)).toFixed(1) + '%'],
        ['Gross tickets', inr(sold * price)],
        ['Refunds', inr(refunds * price)],
        ['Net ticket sales', inr((sold - refunds) * price)],
      ];
    },
  },
  'erp-cost-estimator': {
    fields: [
      ['Modules', 3, 100],
      ['Days per module', 5, 365],
      ['Branches', 2, 1000],
      ['Setup days per branch', 1, 365],
      ['Import & test days', 4, 1000],
      ['Rate per day ₹', 3000, 1000000],
    ],
    hint: 'Shared modules + setup for each branch + one migration and testing phase. Add integrations to your effort. Hosting and support are separate.',
    compute: ([modules, days, branches, setup, test, rate]) =>
      estimate(modules * days + branches * setup + test, rate),
  },
  'app-cost-calculator': {
    fields: [
      ['Unique screens', 6, 500],
      ['Days per screen', 1, 100],
      ['Backend & integration days', 5, 1000],
      ['Platforms', 1, 2],
      ['Test & release days per platform', 3, 365],
      ['Rate per day ₹', 3000, 1000000],
    ],
    hint: 'Shared codebase with one or two platforms. Add backend work once and testing for each platform. Store fees and ongoing maintenance are separate.',
    compute: ([screens, days, api, platforms, test, rate]) =>
      platforms && screens
        ? estimate(screens * days + api + platforms * test, rate)
        : 'Enter at least one screen and platform.',
  },
  'website-cost-calculator': {
    fields: [
      ['Unique layouts', 2, 500],
      ['Design per layout ₹', 2000],
      ['Pages', 5, 5000],
      ['Content per page ₹', 500],
      ['Development & testing ₹', 8000],
      ['First year hosting ₹', 2500],
    ],
    hint: 'Design per layout + content per page + development and hosting. Enter domain, third-party and maintenance costs separately in your budget.',
    compute: ([layouts, design, pages, copy, dev, host]) => {
      if (!layouts || layouts > pages)
        return 'Use at least one layout and at least as many pages as layouts.';
      const build = layouts * design + pages * copy + dev;
      return [
        ['One-time work', inr(build)],
        ['First year including hosting', inr(build + host)],
      ];
    },
  },
} satisfies Partial<Record<Tool, Calculator>>;
function estimate(days: number, rate: number): Result[] | string {
  return days && rate
    ? [
        ['Person-days', String(days)],
        ['Estimated build', inr(days * rate)],
      ]
    : 'Enter work effort and a day rate.';
}
export type CalcKey = keyof typeof calculators;
export function calculation(key: CalcKey, inputs: string[]) {
  const spec: Calculator = calculators[key];
  const valid = spec.fields.every(
    ([, , max = 10000000, step = 1], i) =>
      inputs[i]?.trim() &&
      (step === 1 ? Number.isInteger(+inputs[i]) : /^\d+(\.\d{1,2})?$/.test(inputs[i])) &&
      +inputs[i] >= 0 &&
      +inputs[i] <= max,
  );
  return valid
    ? spec.compute(inputs.map(Number))
    : key === 'udhar-calculator'
      ? 'सभी खानों में शून्य या अधिक पूर्णांक भरें।'
      : 'Use non-negative values within the limits. Counts must be whole numbers.';
}
export function slots(start: string, end: string, length: number) {
  const mins = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
  if (!start || !end || !Number.isInteger(length) || length < 5 || length > 180) return [];
  const count = Math.floor((mins(end) - mins(start)) / length);
  return Array.from({ length: Math.max(0, count) }, (_, i) => {
    const n = mins(start) + i * length;
    return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
  });
}

// Keep the standalone defaults independent of the scenario in each guide.
export const guideExamples: Record<string, { tool: CalcKey; values: number[] }> = {
  'khad-beej-billing': { tool: 'udhar-calculator', values: [0, 3200, 0, 2000] },
  'krishi-dukan-stock': { tool: 'stock-calculator', values: [18, 12, 7, 0, 0, 22] },
  'dukan-daily-hisab': { tool: 'udhar-calculator', values: [700, 5000, 0, 3700] },
  'dealer-purchase-register': { tool: 'stock-calculator', values: [0, 28, 0, 0, 0, 28] },
  'krishi-maal-wapsi': { tool: 'udhar-calculator', values: [1800, 0, 400, 0] },
  'copy-se-digital-khata': { tool: 'udhar-calculator', values: [12500, 0, 0, 0] },
  'sales-return-adjustment': { tool: 'udhar-calculator', values: [0, 1200, 150, 800] },
  'cinema-collection-report': { tool: 'cinema-revenue-calculator', values: [80, 1, 80, 2, 150] },
  'single-screen-cinema-software': { tool: 'cinema-revenue-calculator', values: [80, 1, 80, 0, 112.5] },
  'stock-register-format': { tool: 'stock-calculator', values: [40, 12, 8, 0, 0, 44] },
  'stock-mismatch': { tool: 'stock-calculator', values: [52, 0, 0, 0, 0, 46] },
  'warehouse-transfer-tracking': { tool: 'stock-calculator', values: [0, 25, 0, 0, 0, 23] },
  'inventory-reorder-level': { tool: 'stock-calculator', values: [24, 0, 0, 0, 0, 24] },
  'inventory-batch-units': { tool: 'stock-calculator', values: [0, 36, 5, 0, 0, 31] },
};
