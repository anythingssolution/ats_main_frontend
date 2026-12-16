import { industries } from './industries';
export const services = {
  'software-development-raipur': {
    name: 'Custom Software Development',
    description: 'Any Things Solution builds custom software in Raipur for billing, stock, bookings and staff workflows. Explore clinic, retail and cinema projects.',
    intro: 'When two people enter the same sale in different registers, even a small correction can leave the accounts out of sync. We build business software around the original transaction and the people who depend on it.',
    steps: [
      ['Map one working day', 'Walk us through an order, appointment or ticket sale. Include a cancellation and a partial payment. These exceptions tell us which records must change together and who can approve a correction.'],
      ['Choose a first release', 'For a shop, start with a sale, the stock deduction and the customer balance. For a clinic, start with registration, a token and the consultation queue. Agree on a closing report that staff can check against the current register.'],
      ['Plan the switch', 'Share sample column headings from your existing spreadsheet, with personal details removed. We can scope imports, identify duplicate records and agree on how to verify opening balances before moving the team over.'],
    ],
    question: 'What affects the cost of custom software?',
    answer: 'The biggest questions are how many different roles use it, whether branches share records, which systems need to connect and how much data must move. Send a blank form and a sample report for a more useful estimate.',
    projects: ['homeopathy-clinic', 'krishi-udhar', 'mathur-cineplex'],
  },
  'app-development-raipur': {
    name: 'Mobile App Development',
    description: 'Plan an Android, iOS or cross-platform app with ATS in Raipur. Compare mobile web and installed apps for bookings, field visits and repeat orders.',
    intro: 'A first-time visitor booking a slot may prefer a link. A field representative recording orders all day may need an installed app that works through a network outage. We help choose the right format for each user.',
    steps: [
      ['Start with the busiest screen', 'For a field sales team, that might be finding a shop, repeating its last order and changing quantities with one hand. We prototype that sequence on the phones your team actually uses.'],
      ['Decide what works offline', 'A draft order can wait for connectivity. A confirmed seat needs a live availability check. We define what stays on the device, when to sync and how users can see a failed submission.'],
      ['Prepare for release', 'List the devices to support, the permissions each feature needs and the accounts used for publication. Include a rollout plan for staff on older versions.'],
    ],
    question: 'Can we start with Android only?',
    answer: 'Yes. If your team uses Android, start there. If customers use a mix of phones, compare a shared cross-platform build with a mobile website before paying for two separate apps.',
    projects: ['homeopathy-clinic'],
  },
  'business-automation': {
    name: 'AI & Business Automation',
    description: 'Explore workflow automation with ATS in Raipur for order entry, reconciliation and reporting, with human review for uncertain records.',
    intro: 'Pick one job your team repeats every day. A useful starting point is matching a supplier spreadsheet against purchase entries before the shop closes.',
    steps: [
      ['Define the match', 'Identify the supplier, invoice number, date and amount. Agree on what should happen if a supplier repeats an invoice number or sends a corrected sheet.'],
      ['Separate rules from judgement', 'Exact matches can use simple rules. For scanned invoices, text extraction can suggest values. Keep unreadable amounts and ambiguous matches in a review list with the source document.'],
      ['Measure the result', 'Run the workflow against a small set of previously checked examples. Compare staff time, missed duplicates and incorrect matches before enabling any automatic updates.'],
    ],
    question: 'Do we need AI for every automation?',
    answer: 'No. A scheduled stock report or a low-stock alert usually needs a clear rule. AI is worth testing when information arrives as free text, images or documents in different formats.',
    projects: ['krishi-udhar'],
  },
  'website-development-raipur': {
    name: 'Website Design & Development',
    description: 'ATS designs mobile-friendly websites in Raipur for local businesses. Plan service pages, enquiry forms, online booking and customer portals.',
    intro: 'A customer opening your website from a phone should be able to understand the service, find your location and take the next step without hunting through a menu.',
    steps: [
      ['Choose the customer action', 'For a clinic, show timings and a booking link. For a distributor, group products by category and let buyers send an enquiry with an item and quantity already selected.'],
      ['Prepare the pages', 'Bring your service list, original photos, opening hours, service areas and contact details. We organise them into pages with descriptive titles and direct links between related services.'],
      ['Test the enquiry journey', 'Check the layout on a small phone, test forms on a slow connection and confirm that the right person receives each enquiry. For a redesign, map old links to their new destinations.'],
    ],
    question: 'Can we keep our existing domain?',
    answer: 'Yes. A redesign can stay on your current domain. Identify who manages DNS and business email so the website can move without disturbing mail delivery.',
    projects: ['homeopathy-clinic', 'mathur-cineplex'],
  },
  'ui-ux-design': {
    name: 'Branding & UI/UX Design',
    description: 'Work with ATS in Raipur on brand identity, mobile layouts and product interface design for busy counters, booking screens and business dashboards.',
    intro: 'At a busy counter, the difference between a new sale and a repayment needs to be clear at a glance. We design around the decisions users make under time pressure.',
    steps: [
      ['Find the confusing step', 'Show us a screen where staff pause or frequently ask for help. We trace the task from entry to confirmation and mark the places where users lose context.'],
      ['Prototype realistic states', 'Try the design with long names, Hindi labels, an empty list and a failed payment. Check that the most important action stays reachable when the phone keyboard opens.'],
      ['Make the design reusable', 'Define typography, colours, spacing and controls for forms, tables and receipts. Document error messages and interaction states so new screens follow the same conventions.'],
    ],
    question: 'Can we redesign one module first?',
    answer: 'Yes. Start with a high-use workflow such as checkout. Compare completion time and mistakes with the current version before extending the design to other screens.',
    projects: ['krishi-udhar', 'mathur-cineplex'],
  },
  'seo-raipur': {
    name: 'SEO & Growth Services',
    description: 'ATS helps Raipur businesses improve search visibility through technical SEO, local service pages and measurement of calls, bookings and enquiries.',
    intro: 'Start with the question a prospective customer asks. Someone looking for a nearby service needs different information from someone comparing the cost of a custom project.',
    steps: [
      ['Check search visibility', 'Review the pages Google can access, the selected canonical URLs and the queries generating impressions. Separate searches for your company name from searches for a service.'],
      ['Answer local questions', 'Publish accurate service areas, examples of completed work and a clear contact route. Where a business is eligible, align the details with its Google Business Profile.'],
      ['Follow the enquiry', 'Compare search clicks with completed forms and qualified calls. If a page gets visits but few enquiries, check the offer, mobile layout and contact steps before creating more pages.'],
    ],
    question: 'How should we measure progress?',
    answer: 'Compare similar periods and track each service separately. A rise in qualified enquiries from the area you serve is more useful than a jump in visits from unrelated searches.',
    projects: [],
  },
  ...industries,
} as const;

export function findService(slug: string) {
  return Object.hasOwn(services, slug) ? services[slug as keyof typeof services] : undefined;
}
