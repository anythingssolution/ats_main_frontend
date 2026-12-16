import type { Topic } from '../resources/topics';

// Keep these direct links lightweight on service and product routes.
export const reading: Record<Topic, [string, string][]> = {
  clinic: [['/guides/best-software-for-small-clinics', 'Compare Basic and Pro'], ['/guides/clinic-patient-record-management', 'Patient records'], ['/guides/digital-prescription-software', 'Prescription demo'], ['/clinic-website-development-raipur', 'Clinic websites in Raipur']],
  shop: [['/guides/khad-beej-billing', 'खाद बीज का बिल'], ['/guides/fasal-udhar-list', 'फसल के बाद वसूली'], ['/tools/payment-reminder-hindi', 'हिन्दी में याद दिलाएँ']],
  homeopathy: [['/guides/homeopathy-custom-vs-ready', 'Custom or ready-made?'], ['/guides/homeopathy-dispensary-workflow', 'Dispensary handover']],
  cinema: [['/guides/cinema-seat-booking', 'Check a double booking'], ['/tools/cinema-revenue-calculator', 'Estimate ticket revenue']],
  stock: [['/guides/warehouse-transfer-tracking', 'Track a transfer'], ['/distributor-management-software-raipur', 'Wholesale distribution in Raipur']],
  billing: [['/guides/cash-upi-reconciliation', 'Match UPI receipts'], ['/tools/invoice-generator', 'Try an invoice']],
  erp: [['/guides/erp-development-cost-india', 'ERP cost comparison'], ['/manufacturing-erp-raipur', 'Manufacturing ERP in Raipur'], ['/distributor-management-software-raipur', 'Distributor software in Raipur']],
  software: [['/guides/software-development-quotation', 'Compare quotes'], ['/guides/custom-software-requirements', 'Prepare requirements']],
  website: [['/guides/business-website-cost-raipur', 'Website costs in Raipur'], ['/guides/choose-website-developer-raipur', 'Choose a developer']],
  app: [['/guides/mobile-app-development-cost', 'Estimate an app budget'], ['/guides/android-app-vs-mobile-website', 'App or mobile website?']],
  automation: [['/guides/ai-invoice-data-entry', 'Check an invoice scan'], ['/guides/automate-manual-business-work', 'Calculate time saved']],
  design: [['/guides/business-brand-identity', 'Brand identity checklist']],
  seo: [['/guides/local-seo-raipur', 'Track local enquiries'], ['/guides/website-google-indexing', 'Check indexing']],
};
