import React from 'react';
import { ArrowRight, Boxes, CalendarDays, CheckCheck, FileText, Globe, LayoutDashboard, Mail, MapPin, MousePointerClick, PencilRuler, Receipt, ScanText, Search, ShoppingCart, Smartphone, type LucideIcon } from 'lucide-react';

type Step = [LucideIcon, string];
const flows: Record<string, [Step, Step, Step]> = {
  'software-development-raipur': [[ShoppingCart, 'Order'], [Boxes, 'Stock'], [Receipt, 'Invoice']],
  'app-development-raipur': [[Smartphone, 'Book'], [CalendarDays, 'Pick slot'], [CheckCheck, 'Confirm']],
  'business-automation': [[FileText, 'Invoice'], [ScanText, 'Extract'], [CheckCheck, 'Review']],
  'website-development-raipur': [[Search, 'Search'], [Globe, 'Website'], [Mail, 'Enquiry']],
  'ui-ux-design': [[PencilRuler, 'Sketch'], [LayoutDashboard, 'Design'], [MousePointerClick, 'Test']],
  'seo-raipur': [[MapPin, 'Local search'], [MousePointerClick, 'Visit'], [Mail, 'Enquiry']],
};
export function ServiceFlow({ slug }: { slug: string }) {
  const steps = flows[slug];
  if (!steps) return null;
  return <ol className="service-flow" aria-label="Example workflow">
    {steps.map(([Icon, label], i) => <li key={label}>
      {i > 0 && <ArrowRight className="flow-arrow" aria-hidden size={15} />}
      <Icon aria-hidden size={21} strokeWidth={1.65} />
      {label}
    </li>)}
  </ol>;
}
