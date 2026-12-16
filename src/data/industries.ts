// Custom project briefs, separate from the two ready-to-use products.
export const industries = {
  'clinic-website-development-raipur': {
    name: 'Clinic Website Development',
    description: 'Plan a mobile clinic website in Raipur with branch timings, directions and a clear choice between callback requests and live appointment slots.',
    intro: 'A patient looking up your clinic on a phone needs the right address, today’s timings and a clear way to book. Give each branch its own directions and show what happens after a tap.',
    steps: [
      ['Choose the clinic', 'Show the doctor’s schedule next to the branch address. Include the landmark, map and phone number together so a visitor can confirm the destination before leaving.'],
      ['Choose the booking method', 'For a callback form, collect a name, contact number and preferred time. Label the result “Request received”. A confirmed slot needs a live connection to the appointment calendar.'],
      ['Test a closure', 'Try a holiday and a fully booked day. The website should show the next available option and keep the reception number easy to find. Keep medical details out of a general enquiry.'],
    ],
    question: 'Do we also need clinic management software?',
    answer: 'A public website can start with timings and calls. If reception needs to manage tokens, consultations and bills, compare the separate clinic product. Ask for a booking integration estimate if you already have a system.',
    projects: [], topic: 'website',
    flow: ['Branch & timings', 'Request a visit', 'Reception confirms'],
    destination: '/clinic-management-software', action: 'See the OPD workflow',
  },
  'school-website-development-raipur': {
    name: 'School Website Development',
    description: 'Build a Raipur school website around admissions, class-specific notices and a simple publishing process for the school office.',
    intro: 'Parents should be able to find the correct academic year, check which classes are open and reach the admissions office without downloading a folder of circulars.',
    steps: [
      ['Publish the admission window', 'Show the session, classes, dates and required documents in a mobile checklist. Put an enquiry button beside the application deadline.'],
      ['Route the enquiry', 'Ask for the class, guardian contact and preferred callback time. Assign one staff member to review unanswered requests. Leave document collection for the school’s secure admission process.'],
      ['Keep notices current', 'Let the office prepare a notice, preview it on a phone and send it to the principal for approval. Archive expired notices by session so last year’s date cannot be mistaken for this year’s.'],
    ],
    question: 'Can the school update notices without a developer?',
    answer: 'Include a staff editor in the brief if notices change weekly. For occasional updates, compare the cost of a maintenance arrangement with building an approval dashboard and training staff.',
    projects: [], topic: 'website',
    flow: ['Choose class', 'Check documents', 'Ask for a callback'],
    destination: '/tools/website-cost-calculator', action: 'Estimate the website budget',
  },
  'ecommerce-website-development-raipur': {
    name: 'Ecommerce Website Development',
    description: 'Compare a local product catalogue with online checkout in Raipur. Scope delivery zones, payment confirmation, stock and returns before requesting a quote.',
    intro: 'A shop selling made-to-order furniture needs a way to confirm measurements. A shop selling packaged goods can accept orders against stock. Choose how a customer buys before commissioning a checkout.',
    steps: [
      ['Try a sample basket', 'At ₹450 each, two items cost ₹900. For a delivery area with a ₹60 fee, show ₹960 before asking for payment. Let a customer switch to pickup and see the fee disappear.'],
      ['Confirm payment once', 'Plan for a customer closing the payment screen. The order should remain available for verification and a repeated confirmation must never create a second dispatch.'],
      ['Test a partial return', 'Return one item from the two-item order. Show the item value, any delivery adjustment and the refund status separately. Agree when an inspected item goes back into stock.'],
    ],
    question: 'Can we start with WhatsApp orders?',
    answer: 'Yes. A catalogue with product codes, quantities and an enquiry link can be the first release. Online payments, delivery tracking and automated stock updates require separate integration work and provider fees.',
    projects: [], topic: 'website',
    flow: ['₹900 basket', '+ ₹60 delivery', '₹960 checkout'],
    destination: '/guides/sales-return-adjustment', action: 'Work through a sample return',
  },
  'manufacturing-erp-raipur': {
    name: 'Manufacturing ERP Development',
    description: 'Scope custom manufacturing ERP software in Raipur for raw material issues, production batches, wastage, finished stock and shift reconciliation.',
    intro: 'At the end of a shift, can the supervisor explain where every kilogram went? Start with one production line, its material issue slip and the finished goods register.',
    steps: [
      ['Issue material to a job', 'Link the store issue to a work order, batch and unit. Capture unused material returned to stores separately so the production report uses the actual quantity consumed.'],
      ['Reconcile the batch', 'For a 100 kg input, suppose 92 kg becomes finished goods and 5 kg is recoverable scrap. The remaining 3 kg needs a recorded explanation before the shift closes.'],
      ['Trace finished stock', 'Pick a dispatch and follow it back to the production batch and supplier lot. Test a rejected batch too. Check who can release it and how the decision appears in the report.'],
    ],
    question: 'How should we price a factory pilot?',
    answer: 'Estimate stores, production and dispatch separately. Bring one blank job card and a closing report. We can discuss the process on site in Raipur and scope weighing equipment or accounting integrations separately.',
    projects: [], topic: 'erp',
    flow: ['100 kg input', '92 kg output + 5 kg scrap', '3 kg to explain'],
    destination: '/custom-erp-development', action: 'Plan a custom ERP rollout',
  },
  'distributor-management-software-raipur': {
    name: 'Distributor Management Software',
    description: 'Plan wholesale distribution software in Raipur for retailer orders, partial dispatch, outstanding balances and field collections.',
    intro: 'When a retailer orders 40 cartons and the van carries 32, the warehouse needs a pending quantity and accounts needs a bill for the actual dispatch. Build both around one order number.',
    steps: [
      ['Take the order', 'Show the retailer, pack size, agreed price and previous balance. Give the sales representative a clear distinction between a saved draft and an accepted order.'],
      ['Dispatch in parts', 'Record the first 32 cartons against the 40 ordered. Keep eight open for the next route. When the second van leaves, close the original order without copying it.'],
      ['Settle the route', 'Match each receipt to the retailer and invoice. Split cash from UPI collections and record damaged goods against the original dispatch so the driver and accounts team agree at closing.'],
    ],
    question: 'Should we build a field app first?',
    answer: 'If the warehouse already has reliable stock data, start with repeat orders on a phone. If the stock register is inconsistent, pilot one warehouse and a daily reconciliation before promising live quantities to sales staff.',
    projects: [], topic: 'erp',
    flow: ['40 ordered', '32 dispatched', '8 pending'],
    destination: '/inventory-management-software', action: 'Review stock workflows',
  },
} as const;
export function industryFor(slug: string) {
  return Object.hasOwn(industries, slug) ? industries[slug as keyof typeof industries] : undefined;
}
