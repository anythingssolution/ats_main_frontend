import type { DetailPath } from './catalogRoutes';

export const clinicSite = 'https://saas-clinic.anythingssolution.com';
export const shopSite = 'https://krishiudhar.com';
export const clinicPlans = [
  { id: 'basic', name: 'Basic', price: 1000, detail: 'For one branch and up to two staff. Schedule visits, run the queue, write prescriptions and issue bills.' },
  { id: 'pro', name: 'Pro', price: 8000, detail: 'Adds the dispensing desk, advanced clinic reports and WhatsApp notifications for a busier practice.' },
];
type Step = [heading: string, copy: string, photo: string, alt: string];
type Pair = [string, string];
export type Detail = {
  name: string; title: string; summary: string; audience: string; theme: string;
  question: string; story: string; steps: Step[]; features: Pair[]; faq: Pair[];
  project?: [slug: string, label: string];
  brief?: string;
};
const portfolio = (file: string) => '/portfolio/' + file + '.png';
const shop = (n: number) => portfolio('kisankhata-0' + n);
const hall = (file: string) => portfolio('mathur-' + file);
const client = (file: string) => portfolio('homeopathy-' + file);

export const catalog: Record<DetailPath, Detail> = {
  'clinic-management-software': {
    name: 'Clinic management software', title: 'Clinic Management Software for OPD & Appointments',
    summary: 'Book appointments, call the next token, write a prescription and collect fees in one clinic workspace. Compare Basic and Pro or request a demo.',
    audience: 'Doctors & reception teams', theme: 'clinic',
    question: 'Who is waiting, and what happened last time?',
    story: 'A returning patient arrives between two scheduled visits. Reception can check the queue while the doctor opens the visit history. Each team member works from the same appointment.',
    steps: [
      ['Run the OPD queue', 'Book by date and slot, check in arrivals and call the next token. Reception can see who is waiting while the doctor finishes a visit.', '/products/doctor-queue.jpg', 'Clinic demo showing the doctor’s queue and appointment tokens'],
      ['Open the consultation', 'Review the selected patient’s details, capture the complaint and document the visit. Keep notes with the correct family member.', '/products/consultation.jpg', 'Consultation form with a demo patient record'],
      ['Write the prescription', 'Record the prescribed items and instructions alongside the current visit so the team can find them at follow-up.', '/products/prescription-editor.jpg', 'Prescription editor in the clinic demo'],
      ['Hand over to the dispensary', 'On Pro, the dispensing team can work through its own list of consultations and see which orders still need attention.', '/products/medical-desk.jpg', 'Pro dispensing desk with sample orders and statuses'],
    ],
    features: [
      ['At reception', 'Manage counter bookings and online appointments together. Issue a receipt when the patient pays.'],
      ['For the doctor', 'Review case history and family profiles before writing notes for the current consultation.'],
      ['For patients', 'Use the patient portal to book visits and find prescriptions and bills for the selected clinic.'],
      ['For the team', 'Use a separate staff login for each role. Ask for a demonstration of patient messaging and the notification options on your plan.'],
    ],
    faq: [
      ['Can a single doctor start with Basic?', 'Yes. Basic includes scheduling, the live queue, patient records, consultation and billing. It covers one branch and two staff.'],
      ['Can we see the workflow before registering?', 'Request a demo and tell us whether reception, the doctor or the dispensary needs a walkthrough. Please leave patient details out of your enquiry.'],
      ['Do I need Pro for a separate dispensing desk?', 'Yes. Pro adds the dispensing desk, advanced reports and WhatsApp notifications. Review the current plan comparison before signing up.'],
    ],
  },
  'krishi-udhar': {
    name: 'Krishi Udhar', title: 'Krishi Udhar | कृषि दुकान बिलिंग, स्टॉक और उधार खाता',
    summary: 'खाद, बीज और कृषि दवा की दुकान का बिल, स्टॉक और उधारी एक जगह संभालें। हिन्दी में नमूना दुकान देखें या अपनी दुकान जोड़ें।',
    audience: 'Agriculture billing software', theme: 'farm',
    question: 'आज का बाकी और कुल उधारी कितनी है?',
    story: 'रमेश का पुराना बाकी ₹3,000 था। आज उन्होंने ₹3,200 का सामान लिया और ₹1,000 दिए। नए बिल पर ₹2,200 बाकी हैं। पुराने उधार के साथ खाते का कुल बाकी ₹5,200 है।',
    steps: [
      ['बिल बनाइए', 'ग्राहक चुनें, सामान की मात्रा और मिला पैसा भरें। बिल प्रिंट करें या WhatsApp पर साझा करें।', shop(1), 'Krishi Udhar for fertiliser and seed shops'],
      ['वसूली देखिए', 'पुरानी कॉपी का बाकी एक बार जोड़ें। फिर हर बिल, जमा राशि और वापसी उसी ग्राहक के खाते में देखें।', shop(2), 'Krishi Udhar sample customer balances and collections'],
      ['दुकान का हिसाब शुरू करें', 'पहले नमूना दुकान में अभ्यास करें। फिर अपनी दुकान में ग्राहक, डीलर से खरीदा माल और पहला बिल जोड़ें।', shop(3), 'Steps for setting up a shop in Krishi Udhar'],
    ],
    features: [
      ['स्टॉक और खरीद', 'डीलर से खरीदा माल जोड़ें। बोरी, पैकेट या बोतल की मात्रा, बैच और एक्सपायरी देखें।'],
      ['उधारी की याद', 'ग्राहक की अनुमति और बाकी राशि जाँचें। तैयार संदेश को अपने WhatsApp में खुद भेजें।'],
      ['माल वापसी', 'पुराना बिल खोलकर लौटाया सामान दर्ज करें। ग्राहक के खाते और स्टॉक का बदलाव जाँचें।'],
      ['शाम का हिसाब', 'कुल बिक्री, आज मिला पैसा और नई उधारी अलग देखें। पुरानी वसूली को नई बिक्री में न जोड़ें।'],
    ],
    faq: [
      ['क्या सारे पुराने बिल डालने होंगे?', 'नहीं। ग्राहक का पुराना बाकी शुरुआती रकम के रूप में जोड़कर आज से बिल बनाना शुरू करें।'],
      ['क्या मोबाइल पर चलेगा?', 'हाँ। मोबाइल या कंप्यूटर पर ब्राउज़र में खोलें। दुकान का ऐप अभी हिन्दी में है।'],
      ['क्या WhatsApp से पैसा अपने आप जमा हो जाएगा?', 'नहीं। संदेश केवल याद दिलाता है। पैसा मिलने पर भुगतान अलग से दर्ज करें।'],
    ],
    project: ['krishi-udhar', 'How ATS built Krishi Udhar'],
  },
  'homeopathy-software': {
    name: 'Custom homeopathy software', title: 'Homeopathy Software Development for Clinics',
    summary: 'Design a clinic system around your token rules, prescription format and dispensary. Explore the custom work ATS delivered for Dr. Trivedi’s Homeopathy.',
    audience: 'Homeopathy clinics', theme: 'clinic',
    question: 'Does your prescription reach the counter clearly?',
    story: 'A doctor writes instructions in a familiar shorthand. The dispensary needs a preparation list, and the patient needs a readable copy. A custom build can give each person a different view of the same visit.',
    steps: [
      ['Plan each shift', 'Map walk-ins, booked slots and token changes across your morning and evening sessions.', client('01-live-queue'), 'Dr. Trivedi’s custom clinic project showing its queue'],
      ['Match the consultation form', 'Define the fields and notation your doctors already use. Review a sample printout in Hindi and English.', client('02-doctor-consult'), 'Doctor workspace in the Dr. Trivedi project'],
      ['Connect dispensing', 'Specify how the counter receives an order, marks it complete and records payment.', client('03-dispense'), 'Custom dispensary workflow for Dr. Trivedi’s clinic'],
    ],
    features: [
      ['Family bookings', 'Keep a shared contact number while recording visits against the correct individual.'],
      ['Branch schedules', 'Define consultation hours and leave by branch before opening slots.'],
      ['Queue displays', 'Choose which token and room information appears on a waiting-room screen.'],
      ['Payment reports', 'Agree how reception and dispensary receipts should appear at closing.'],
    ],
    faq: [
      ['Can we use a standard clinic product instead?', 'Yes. Explore ATS Clinic if its booking and consultation workflow fits your practice. This page covers separately quoted development.'],
      ['Will we get another clinic’s system?', 'Your project has its own scope. The examples show work completed for Dr. Trivedi’s Homeopathy. Your team chooses its own forms, permissions and reports.'],
    ],
    project: ['homeopathy-clinic', 'Dr. Trivedi’s Homeopathy'], brief: 'Share your branch count, staff roles and a blank prescription format. Please exclude patient details.',
  },
  'cinema-management-software': {
    name: 'Cinema management software', title: 'Custom Cinema Management & Box Office Software',
    summary: 'Plan a box office system for seat selection, thermal tickets, show pricing and shift reports. See the Mathur Cineplex project by ATS.',
    audience: 'Cinema halls & ticket counters', theme: 'cinema',
    question: 'What happens when two counters select the same seat?',
    story: 'At the evening rush, a seat sold at one counter must disappear from the other counter’s available seats. We test that scenario with your layout before opening ticket sales.',
    steps: [
      ['Build the seating plan', 'Map each row, price class and blocked seat to the physical auditorium. Test simultaneous counter bookings.', hall('01-counter'), 'Mathur Cineplex counter with an interactive seat map'],
      ['Print the ticket', 'Preview the show, seat, amount and barcode on the printer used at your box office.', hall('02-ticket'), 'Ticket layout from the Mathur Cineplex project'],
      ['Close the shift', 'Compare tickets issued and collections by counter so the manager can investigate a difference before handover.', hall('06-reports'), 'Mathur Cineplex ticket sales report'],
    ],
    features: [
      ['Show schedules', 'Set language, film, auditorium and start time for each screening.'],
      ['Seat pricing', 'Plan weekday, weekend and show-specific overrides by seat class.'],
      ['Local operation', 'The Mathur implementation runs on-premise. We assess your local network and backup requirements separately.'],
      ['Manager controls', 'Separate ticket sales from price changes and end-of-day checks.'],
    ],
    faq: [
      ['Does the counter need continuous internet?', 'The Mathur counter was designed for local operation. Connections to external ticketing services require a separate availability and sync plan.'],
      ['Can you add online booking?', 'Share your current booking provider and how seats are allocated. We can quote an integration once access and cancellation rules are confirmed.'],
    ],
    project: ['mathur-cineplex', 'Mathur Cineplex · Dalli Rajhara'], brief: 'Send a seating plan, the number of counters and your printer model for an initial estimate.',
  },
  'inventory-management-software': {
    name: 'Inventory management software', title: 'Custom Inventory Management Software in Raipur',
    summary: 'Track purchases, batches, returns and stock movements across your stores. Ask ATS for an inventory system built around your units and reorder rules.',
    audience: 'Stores & distributors', theme: 'stock',
    question: 'The shelf is empty. Why does the register show stock?',
    story: 'Suppose a store receives 40 bags, sells 12 and sends 3 damaged bags back to the supplier. The shelf should hold 25. A movement register lets the manager trace each change to its source.',
    steps: [
      ['Receive goods', 'Record the supplier invoice, delivery quantity and batch. Flag differences before accepting the stock.', 'receipt', 'Example goods receipt'],
      ['Follow each movement', 'Connect sales and supplier returns to the original batch. Record who authorised an adjustment.', 'movement', 'Example stock movements'],
      ['Reorder in time', 'Compare saleable stock against the minimum and list products that need a fresh order.', 'reorder', 'Example reorder calculation'],
    ],
    features: [
      ['Units', 'Define whether a carton can be split into packs and how the balance converts.'],
      ['Batch tracking', 'Keep expiry dates with the delivery batch, even when two lots share a product code.'],
      ['Transfers', 'Use separate dispatch and receipt records for goods travelling between stores.'],
      ['Physical counts', 'Compare a shelf count to the register and save a reason for each correction.'],
    ],
    faq: [
      ['Can we start with an Excel sheet?', 'Share a sample with the column names and fictional quantities. We can map product codes, units and opening balances before import.'],
      ['Is there a ready-made option for agricultural stores?', 'Krishi Udhar includes purchases, stock, billing and credit accounts for small agricultural shops. A custom build is useful for different approval or transfer rules.'],
    ],
    project: ['krishi-udhar', 'Stock and purchase work in Krishi Udhar'], brief: 'Tell us how many stores you run, the units you sell in and how your staff count stock.',
  },
  'billing-software-development': {
    name: 'Custom billing software', title: 'Billing Software Development in Raipur',
    summary: 'Design billing software for partial payments, printed receipts, returns and daily collections. Get a quotation for your checkout workflow from ATS.',
    audience: 'Retail & service counters', theme: 'billing',
    question: 'Can you explain a customer’s balance from the receipt?',
    story: 'A customer pays ₹800 on a ₹1,200 bill and returns an item worth ₹150 the next day. The remaining balance is ₹250. The cashier should be able to show both entries without rewriting the sale.',
    steps: [
      ['Create the sale', 'Choose customer details, item units, discounts and the printed fields your counter needs.', 'sale', 'Illustrative bill'],
      ['Record part payment', 'Separate the receipt from the sale so the balance stays visible after the first payment.', 'paid', 'Illustrative payment'],
      ['Handle a return', 'Reference the original sale, show the adjustment and calculate the remaining amount.', 'credit', 'Illustrative return'],
    ],
    features: [
      ['Receipt design', 'Review the same sample on thermal paper and A4 before choosing a format.'],
      ['Discount approval', 'Define when a cashier needs the manager’s approval and record the reason.'],
      ['Payment methods', 'Split cash, UPI and other collections so staff can check each total.'],
      ['Day closing', 'Reconcile receipts, returns and credit separately from the sales total.'],
    ],
    faq: [
      ['Can we keep our current printer?', 'Send the model and paper width. We check the proposed layout against the actual hardware.'],
      ['Will it connect to our accounts package?', 'We review its supported imports and integrations. A sample export helps us quote the mapping and reconciliation work.'],
    ],
    project: ['krishi-udhar', 'Billing and customer credit in Krishi Udhar'], brief: 'Send a blank bill format, your payment methods and one example of a return or discount.',
  },
  'custom-erp-development': {
    name: 'Custom ERP development', title: 'Custom ERP Software Development in Raipur',
    summary: 'Connect purchasing, staff approvals and daily reporting with an ERP built around your teams. Review ATS project examples and plan a phased rollout.',
    audience: 'Owners & operations teams', theme: 'erp',
    question: 'Which number should the owner trust at closing?',
    story: 'One branch reports ticket sales, another reports cash received. When a refund arrives after a shift closes, those figures drift apart. We start by agreeing on what each number includes.',
    steps: [
      ['Define who can change what', 'List the actions a counter operator, branch manager and owner can take. Agree which changes need approval.', hall('03-admin-dashboard'), 'Manager controls in the Mathur Cineplex ERP'],
      ['Connect the departments', 'Follow one transaction from the operating team to the manager. Keep a record of the settings used for each sale.', hall('05-pricing-tax'), 'Show pricing configuration in the Mathur project'],
      ['Check the daily report', 'Rebuild a completed day from anonymised entries and compare the totals with your existing report.', hall('06-reports'), 'Shift reporting from the cinema ERP'],
    ],
    features: [
      ['Process mapping', 'Start with a single purchase, booking or order and every team involved.'],
      ['Data migration', 'Map existing codes and verify opening totals before transferring historical records.'],
      ['Exceptions', 'Test backdated corrections and cancelled orders as part of the first release.'],
      ['Branch rollout', 'Pilot one workflow with a small team and use their feedback before expanding.'],
    ],
    faq: [
      ['Do all departments have to switch together?', 'No. We can start with one department and define what it needs to exchange with the rest of the business.'],
      ['What determines the project cost?', 'The number of workflows, roles, branches, data sources and integrations affects the estimate. We quote each agreed phase separately.'],
    ],
    project: ['mathur-cineplex', 'Mathur Cineplex ERP'], brief: 'Bring one report you rely on, the teams that contribute to it and a list of the tools they use.',
  },
};
