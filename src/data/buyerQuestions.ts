import { clinicPlans } from './catalog';
import type { DetailPath } from './catalogRoutes';
import type { services } from './services';

export type BuyerPage = DetailPath | keyof typeof services;
type Answer = readonly [question: string, answer: string, path: string, label: string];

// The question is the search intent. Each route owns one set of distinct answers.
export const buyerQuestions = {
  'clinic-management-software': [
    ['How much does clinic software cost for a single doctor in Raipur?', `Basic costs ₹${clinicPlans[0].price.toLocaleString('en-IN')} a month for one branch with up to two staff. Try booking a visit at reception and writing a prescription as the doctor. A separate dispensing desk is available on Pro.`, '/guides/best-software-for-small-clinics', 'Compare OPD and dispensary work'],
    ['क्लिनिक में पुराने मरीज़ का रिकॉर्ड कैसे ढूँढें?', 'रिसेप्शन पर मोबाइल नंबर या मरीज़ की आईडी से खोजें। एक नंबर पर परिवार के कई सदस्य मिलें तो सही नाम और पिछली मुलाकात की तारीख मिलाकर रिकॉर्ड खोलें।', '/guides/clinic-patient-record-management', 'परिवार का उदाहरण देखें'],
    ['Can I try an OPD token before registering my clinic?', 'Use the sample queue to choose a first consultation or follow-up. Compare available times, then preview a token slip. Practice here with sample details without creating a real appointment.', '/tools/opd-token-generator', 'Try a sample booking'],
  ],
  'krishi-udhar': [
    ['किसान की बही में पुराना उधार कैसे जोड़ें?', 'कॉपी में पिछली तारीख तक ₹3,000 बाकी हैं तो शुरुआत में एक बार वही रकम लिखें। आज ₹2,200 और उधार दिया तो कुल ₹5,200 दिखना चाहिए। पुराने बिल फिर से जोड़ने पर हिसाब दोहरा हो जाएगा।', '/guides/copy-se-digital-khata', 'कॉपी से मोबाइल पर जाएँ'],
    ['खाद बीज दुकान में नकद और उधार का बिल कैसे बनाएं?', 'बोरी, पैकेट या बोतल की इकाई चुनें। जितना पैसा मिला वही जमा लिखें। किसान को बिल देते समय आज का बाकी और पूरे खाते का बाकी अलग दिखाएँ।', '/guides/khad-beej-billing', 'चार बोरी का बिल देखें'],
    ['कृषि दवा की दुकान में एक्सपायरी कैसे जाँचें?', 'एक ही दवा के अलग बैच की खरीद अलग रखें। पैक पर लिखी तारीख और मात्रा का मिलान करें। तारीख निकल चुके पैक अलग करके ही बेचने लायक स्टॉक गिनें।', '/guides/pesticide-batch-expiry', 'बैच का हिसाब देखें'],
  ],
  'homeopathy-software': [
    ['What should a custom homeopathy case-taking form preserve?', 'Keep the first consultation, the doctor’s observations and dated follow-ups separately readable. Bring a blank case sheet and mark the fields that must stay visible during every return visit.', '/guides/homeopathy-case-taking', 'Review a case sheet'],
    ['How does a dispensary know which medicines are ready?', 'A custom handover can show item, preparation status and visit number. Test a partial handover where one item remains pending after the patient collects the others.', '/guides/homeopathy-dispensary-workflow', 'Walk through the counter'],
    ['Do I need custom software for my prescription format?', 'Compare a sample printout with your stationery. If patient instructions and staff-only preparation details need separate layouts, include both outputs in the estimate.', '/guides/homeopathy-custom-vs-ready', 'Compare development options'],
  ],
  'cinema-management-software': [
    ['Can a single-screen cinema sell tickets without internet?', 'An on-site installation can use a local server and counter network. Test a cash sale after disconnecting the internet, then check the sold seat from a second counter. Online payment confirmation needs its own fallback.', '/guides/offline-cinema-software', 'Test an outage'],
    ['How do we reprint a thermal ticket after a paper jam?', 'Find the recorded sale by show and seat. A duplicate slip should keep its original sale number, mark the copy and leave the shift total unchanged. Test this on your actual printer.', '/guides/cinema-thermal-ticket-printing', 'Check the print layout'],
    ['How much can a cinema earn at half occupancy?', 'For 120 seats at ₹150, 60 paid tickets bring in ₹9,000 before deductions. Separate complimentary entries, refunds and seat classes when comparing the estimate with closing cash.', '/tools/cinema-revenue-calculator', 'Estimate show revenue'],
  ],
  'inventory-management-software': [
    ['Can one stock register handle cartons and loose pieces?', 'Set a base unit and keep the conversion used on each purchase. Two cartons of 12 less five loose sales leave 19 pieces. Recheck the conversion when the supplier changes the pack.', '/guides/inventory-batch-units', 'Compare pack sizes'],
    ['How do we track stock between two godowns?', 'Give each transfer a dispatch quantity, received quantity and reference number. If 12 cartons leave and 11 arrive, keep one open for investigation until the receiving team confirms it.', '/guides/warehouse-transfer-tracking', 'Trace a transfer'],
    ['When should a small warehouse reorder?', 'Multiply average daily sales by supplier lead time and add a buffer. Allow for incoming orders and reserved items before committing to the next purchase.', '/guides/inventory-reorder-level', 'Work out a reorder point'],
  ],
  'billing-software-development': [
    ['How should billing software show part payment?', 'Show the invoice total, amount received and remaining balance separately. On a ₹900 bill with ₹400 collected, the receipt should leave ₹500 open against that invoice.', '/guides/partial-payment-billing', 'Apply a partial payment'],
    ['Can the counter print on both thermal rolls and A4?', 'Include two output layouts in the brief. Try a long Hindi product name and a multi-page order before accepting either format.', '/guides/thermal-vs-a4-invoice', 'Compare receipt formats'],
    ['How do we reconcile UPI and cash at closing?', 'Group payments by mode and match each UPI reference against the settlement record. List reversals separately and compare only cash receipts against the drawer.', '/guides/cash-upi-reconciliation', 'Run a closing check'],
  ],
  'custom-erp-development': [
    ['How much does a two-branch ERP cost to build?', 'Estimate common modules once, then count installation, training and data checks for each location. A third branch using the same workflow can cost less than a second branch needing different approvals.', '/tools/erp-cost-estimator', 'Estimate module and branch effort'],
    ['Can we move customer balances from Excel into an ERP?', 'Run a trial import with anonymised records. Reconcile totals by customer, retain the rejected rows and agree who signs off the opening ledger before switching.', '/guides/excel-to-erp-migration', 'Plan the migration'],
    ['Which ERP approvals should we automate first?', 'Start with a frequent exception such as a discount above the cashier limit. Test approval, refusal and an unavailable manager before adding more rules.', '/guides/erp-staff-approval-workflow', 'Review an approval example'],
  ],
  'software-development-raipur': [
    ['Can an ATS developer visit our Raipur business to discuss software?', 'An on-site discussion can be arranged in Raipur. Pick one busy task and bring a blank form and an example of the report you use to check it.', '/guides/custom-software-requirements', 'Prepare for the discussion'],
    ['When is custom software worth replacing Excel?', 'Count duplicate entries and corrections over a normal week. If staff overwrite the same order or lose approval history, prototype the shared task first.', '/guides/excel-vs-erp', 'Check your workflow'],
    ['How can I compare two software company quotations?', 'Ask both teams to price the same screens, user roles and reports. Compare source handover, hosting, support and change requests over a full year.', '/guides/software-development-quotation', 'Compare two sample quotes'],
  ],
  'app-development-raipur': [
    ['How much does Android app development cost in Raipur?', 'Start with the number of distinct screens and the backend work. A repeat-order app using a working catalogue API needs a different estimate from one that also needs a stock dashboard.', '/tools/app-cost-calculator', 'Compare sample app budgets'],
    ['Can field sales staff take orders offline?', 'A field app can save a draft locally with a unique reference. On reconnection, recheck prices and stock, then confirm the order once. Include a retry test in your brief.', '/distributor-management-software-raipur', 'Follow a distributor order'],
    ['Should my business launch on Android and iOS together?', 'Check the devices your first users actually have. An internal Android pilot may be enough for staff, while a public booking link can reach both platforms before you fund two releases.', '/guides/android-app-vs-mobile-website', 'Choose an app or mobile site'],
  ],
  'business-automation': [
    ['Can AI enter supplier invoices into my stock register?', 'Start with suggested entries. Route uncertain item codes and totals to a person who can compare the scan with the purchase order before posting.', '/guides/ai-invoice-data-entry', 'Check a sample invoice'],
    ['How do we prevent duplicate purchase entries?', 'Match supplier, invoice reference and period before importing. Keep conflicting amounts in a review queue so a corrected bill cannot silently create a second purchase.', '/guides/stock-mismatch', 'Trace stock discrepancies'],
    ['How much time could daily report automation save?', 'Time the current process for five working days. Subtract review time and corrections from the manual total before estimating a monthly benefit.', '/guides/automate-manual-business-work', 'Calculate hours saved'],
  ],
  'website-development-raipur': [
    ['What does a five-page business website cost in Raipur?', 'Compare design layouts, content and development separately. In our example, two layouts and five pages cost ₹14,500 to build, plus ₹2,500 for first-year hosting. Replace these sample rates with your quote.', '/tools/website-cost-calculator', 'Compare site budgets'],
    ['What should annual website maintenance cover?', 'Ask who pays for the domain, hosting and backups. Agree on an update allowance and test how to request an urgent change to a phone number or business hours.', '/guides/choose-website-developer-raipur', 'Check handover terms'],
    ['Do I need an ecommerce website to take orders on WhatsApp?', 'For custom quantities, a product catalogue can send a prefilled enquiry. Add checkout when prices, delivery areas and available quantities are reliable enough to confirm orders automatically.', '/ecommerce-website-development-raipur', 'Compare ordering methods'],
  ],
  'ui-ux-design': [
    ['How do I find where mobile customers abandon a form?', 'Watch a first-time visitor complete one enquiry with sample details. Mark the first unclear field, any error that clears previous answers and whether the keyboard hides Submit.', '/guides/website-visitors-no-enquiries', 'Trace a lost enquiry'],
    ['Can I redesign a dashboard without changing the backend?', 'List the fields already available for one task. If staff can finish it by rearranging filters and actions, prototype that screen first. Flag missing data separately before estimating API work.', '/guides/custom-software-requirements', 'Write a screen brief'],
    ['What should a UI design handover include?', 'Ask for editable screens, type sizes, colours and reusable controls. Pick one form and check its loading, empty, error and success states on a phone.', '/guides/business-brand-identity', 'Check visual consistency'],
  ],
  'seo-raipur': [
    ['Why does my website appear for my name but not my service in Raipur?', 'Check which URL gets impressions for the service. Read the first screen as a new customer. Can they identify the job, location and an example of similar work without knowing your brand?', '/guides/local-seo-raipur', 'Review a local service page'],
    ['How can I keep Google traffic during a website redesign?', 'Save the old landing pages and search queries before launch. Keep working addresses where possible. For each changed address, test its permanent redirect and check the destination canonical.', '/guides/website-google-indexing', 'Check the new pages'],
    ['How do I measure local SEO enquiries?', 'Group organic landing pages by service. Compare completed enquiries with calls that actually reached your team. Count a WhatsApp click separately until someone starts a conversation.', '/guides/website-visitors-no-enquiries', 'Audit contact steps'],
  ],
  'clinic-website-development-raipur': [
    ['Can patients request a clinic appointment without installing an app?', 'A mobile page can show the doctor, location and visiting hours. Let patients request a time, then show who will confirm it. Reserve instant confirmation for a connected schedule.', '/guides/clinic-appointment-management', 'Plan the booking flow'],
    ['How should a doctor website show two clinic locations?', 'Give each location its own timings, directions and reception number. Test a day when the doctor changes branches and make sure the selected branch travels with the enquiry.', '/guides/homeopathy-branch-schedule', 'See a branch timetable'],
    ['Do I need clinic software as well as a website?', 'A public site can answer questions about fees and timings. For a live queue, repeat visits and private prescriptions, review how reception and the doctor share the appointment record.', '/clinic-management-software', 'Explore the OPD demo'],
  ],
  'school-website-development-raipur': [
    ['What should a school admission enquiry form ask parents?', 'Start with academic year, class, parent contact and a preferred callback time. Give the office a way to mark each request as contacted, pending or closed.', '/guides/automate-manual-business-work', 'Plan office follow-up'],
    ['Can school staff update notices without a developer?', 'Specify who can draft and publish a notice. Test a holiday update on a phone and schedule an expiry date so an old circular leaves the current list.', '/guides/custom-software-requirements', 'Define staff permissions'],
    ['How much should a school budget for a website?', 'Count the home, admissions, notice list and notice detail layouts separately. Reuse the detail layout for every circular. Price content entry, staff training and annual hosting separately.', '/tools/website-cost-calculator', 'Estimate first-year costs'],
  ],
  'ecommerce-website-development-raipur': [
    ['Should my shop start with a WhatsApp catalogue or online checkout?', 'If delivery or bulk prices vary, send the item code and quantity to staff for confirmation. Use checkout when stock, delivery fees and totals can be confirmed before payment.', '/tools/website-cost-calculator', 'Compare store examples'],
    ['How can online and shop sales share inventory?', 'Give each variant one stock code. Test the last available unit with a counter sale and an online order at the same time. Only one order should reserve it.', '/guides/stock-mismatch', 'Review stock differences'],
    ['How should an online store handle a partial return?', 'Link the returned quantity to its original order line. Record inspection, restocking and the refund separately so a damaged item stays out of available stock.', '/guides/sales-return-adjustment', 'Work through a return'],
  ],
  'manufacturing-erp-raipur': [
    ['How do I track raw material wastage by batch?', 'Weigh material issued, good output and recovered scrap in the same unit. Check moisture, work in progress and material left at the line before treating any difference as waste.', '/guides/inventory-batch-units', 'Check batch units'],
    ['Can factory ERP track job work sent outside?', 'Include a dispatch reference, processor and expected return date in the brief. Match each partial receipt to that reference and keep the remaining quantity visible until it is reconciled.', '/guides/warehouse-transfer-tracking', 'Trace material in transit'],
    ['What affects manufacturing ERP implementation cost?', 'Count production stages, shifts, stock locations and approvals. Price a pilot for one product line first, then add machine integrations and data migration as separate items.', '/tools/erp-cost-estimator', 'Estimate a pilot'],
  ],
  'distributor-management-software-raipur': [
    ['How can distributors track pending dealer orders?', 'Keep the ordered quantity on the original line. Record each dispatch against it and show the open balance with the promised date so the next shift knows what to send.', '/guides/warehouse-transfer-tracking', 'Review dispatch records'],
    ['How should a distributor record a part payment from a retailer?', 'Record the receipt once and allocate it to the invoices the retailer identifies. Show any unallocated amount separately and confirm the remaining dues before sending a reminder.', '/guides/partial-payment-billing', 'See a payment example'],
    ['When should a wholesaler reorder fast-moving items?', 'Compare available stock with expected sales during supplier lead time plus a buffer. Deduct existing commitments and check inbound dates before placing a repeat order.', '/guides/inventory-reorder-level', 'Calculate a reorder point'],
  ],
} as const satisfies Record<BuyerPage, readonly [Answer, Answer, Answer]>;
