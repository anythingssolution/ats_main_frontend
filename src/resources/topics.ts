export const topics = {
  clinic: ['Clinic management', 'clinic-management-software', 'clinic'],
  shop: ['कृषि दुकान · Krishi Udhar', 'krishi-udhar', 'farm'],
  homeopathy: ['Custom homeopathy software', 'homeopathy-software', 'clinic'],
  cinema: ['Cinema & box office', 'cinema-management-software', 'cinema'],
  stock: ['Inventory', 'inventory-management-software', 'stock'],
  billing: ['Billing & payments', 'billing-software-development', 'billing'],
  erp: ['ERP & branches', 'custom-erp-development', 'erp'],
  software: ['Custom software', 'software-development-raipur', 'erp'],
  website: ['Websites', 'website-development-raipur', 'clinic'],
  app: ['Mobile apps', 'app-development-raipur', 'cinema'],
  automation: ['AI & automation', 'business-automation', 'stock'],
  design: ['Branding & UI/UX', 'ui-ux-design', 'billing'],
  seo: ['SEO & growth', 'seo-raipur', 'farm'],
} as const;
export type Topic = keyof typeof topics;
export const topicKeys = Object.keys(topics) as Topic[];
export const topicFor = (slug: string) => topicKeys.find((key) => topics[key][1] === slug);
export const tools = {
  'opd-token-generator': [
    'clinic',
    'OPD token generator · Try visit-wise booking',
    'Choose a visit type, see available and reserved tokens and print a demo slip. No real clinic booking is made.',
  ],
  'clinic-appointment-register': [
    'clinic',
    'Clinic appointment register & session planner',
    'Change visit durations, see how many tokens fit a session and download a blank OPD register for reception.',
  ],
  'udhar-calculator': [
    'shop',
    'उधारी कैलकुलेटर · Udhar calculator',
    'पुराना बाकी, आज की बिक्री, वापसी और जमा रकम से ग्राहक का नया हिसाब निकालें।',
  ],
  'payment-reminder-hindi': [
    'shop',
    'हिन्दी में उधारी का संदेश बनाएं',
    'दुकान का नाम और बकाया डालकर विनम्र संदेश तैयार करें। भेजने से पहले रकम और ग्राहक जाँचें।',
  ],
  'stock-calculator': [
    'stock',
    'Stock balance calculator',
    'Reconcile opening units, deliveries, sales and returns against your physical count.',
  ],
  'invoice-generator': [
    'billing',
    'Free invoice generator',
    'Build an itemised bill, enter a part payment and print or save a PDF. For simple bills without tax calculations.',
  ],
  'cinema-revenue-calculator': [
    'cinema',
    'Cinema ticket revenue calculator',
    'Compare occupancy, ticket sales and refunds for one auditorium over a day.',
  ],
  'erp-cost-estimator': [
    'erp',
    'ERP development cost estimator',
    'Budget for shared modules, branch setup, migration and testing using your own team rates.',
  ],
  'website-cost-calculator': [
    'website',
    'Website cost calculator',
    'Estimate design, content, development and the first year of hosting using editable costs.',
  ],
  'app-cost-calculator': [
    'app',
    'Mobile app cost calculator',
    'Estimate shared screens, integrations, device testing and release work for your first version.',
  ],
} as const satisfies Record<string, [Topic, string, string]>;
export type Tool = keyof typeof tools;
export const toolKeys = Object.keys(tools) as Tool[];
