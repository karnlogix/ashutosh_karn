/**
 * Central Site Configuration for AshutoshKarn.in
 *
 * Update contact details, WhatsApp integration, pricing placeholders,
 * and optional contact form backend endpoints in this single file.
 */

export const WHATSAPP_NUMBER = 'REPLACE_WITH_NUMBER';

export const WHATSAPP_PREFILLED_MESSAGE =
  'Hello Ashutosh, I visited your website and would like to discuss your accounting/compliance requirements.';

export const SITE_CONFIG = {
  brandName: 'ASHUTOSH KARN',
  ownerFullName: 'Ashutosh Karn',
  domain: 'https://ashutoshkarn.in',
  tagline: 'Your Finance & Compliance Partner.',
  alternativeHeadline: 'Focus on Growing Your Business. Leave the Numbers to Us.',
  unifiedPositioning:
    'Accounting, Taxation, Compliance & Business Automation — All Under One Roof.',
  positioning:
    'Accounting | Taxation | GST | Business Compliance | Accounting Software & ERP Solutions',
  description:
    'Accounting, bookkeeping, GST compliance, income tax return preparation assistance, TDS compliance, financial reporting, and Tally Prime, Zoho Books, and Odoo ERP solutions for Indian individuals, startups, and SMEs.',
  contact: {
    email: 'ashutoshkarn@outlook.com',
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappMessage: WHATSAPP_PREFILLED_MESSAGE,
    linkedinUrl: 'https://linkedin.com/in/ashutoshkrn',
    linkedinLabel: 'linkedin.com/in/ashutoshkrn',
    serviceRegion: 'Pan-India Remote Support (Based in New Delhi, India)',
    responseWindow: 'Within 1 business day (Monday to Saturday, 10:00 AM – 7:00 PM IST)',
  },
  /**
   * Optional Contact Form Endpoint (e.g., Formspree, Web3Forms, or custom API route).
   * Example: 'https://formspree.io/f/your_form_id'
   * Leave empty ('') until configured; the contact form will honestly inform
   * visitors and provide direct Email / WhatsApp dispatch instead of faking delivery.
   */
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined) || '',
};

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  /**
   * Set `configuredPrice` to an actual INR amount (e.g., '₹1,499') when ready.
   * Leave null to display a transparent editable quotation placeholder.
   */
  configuredPrice: string | null;
  billingCycle: string;
  placeholderLabel: string;
  scopeNote: string;
  idealFor: string;
  inclusions: string[];
  serviceSlug: string;
  serviceQueryValue: string;
}

/**
 * Editable Pricing Configuration
 * Replace `configuredPrice: null` with confirmed fee strings when ready to publish rates.
 */
export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'individual-itr',
    name: 'Individual Tax Return Assistance',
    subtitle: 'For salaried individuals, freelancers, and professionals',
    configuredPrice: null,
    billingCycle: 'Per Assessment Year',
    placeholderLabel: 'Custom Fee — Scope Based',
    scopeNote: 'Fee depends on income sources (salary, house property, capital gains, or business/profession) and reconciliation complexity.',
    idealFor: 'Salaried employees, consultants, and independent professionals',
    inclusions: [
      'Form 16, AIS, TIS & Form 26AS reconciliation',
      'Old vs. New Tax Regime computation comparison',
      'ITR preparation & e-filing assistance (ITR-1 to ITR-4)',
      'Post-filing e-verification guidance & acknowledgement record',
    ],
    serviceSlug: 'income-tax-services',
    serviceQueryValue: 'Income Tax',
  },
  {
    id: 'gst-compliance',
    name: 'GST Compliance Support',
    subtitle: 'Monthly or quarterly return preparation & ITC matching',
    configuredPrice: null,
    billingCycle: 'Monthly / Quarterly Retainer',
    placeholderLabel: 'Custom Fee — Volume Based',
    scopeNote: 'Fee depends on filing frequency (monthly vs. QRMP), invoice volume, and multi-state GSTIN requirements.',
    idealFor: 'GST-registered proprietors, traders, service providers & SMEs',
    inclusions: [
      'GSTR-1 outward supply preparation & verification',
      'GSTR-3B tax liability computation & summary review',
      'GSTR-2B Input Tax Credit (ITC) reconciliation',
      'Compliance calendar reminders ahead of due dates',
    ],
    serviceSlug: 'gst-services',
    serviceQueryValue: 'GST',
  },
  {
    id: 'monthly-bookkeeping',
    name: 'Monthly Bookkeeping',
    subtitle: 'Structured accounting records and monthly financial visibility',
    configuredPrice: null,
    billingCycle: 'Monthly Retainer',
    placeholderLabel: 'Custom Fee — Transaction Based',
    scopeNote: 'Fee depends on monthly transaction count, number of bank accounts, and accounting software setup (Tally Prime / Zoho Books).',
    idealFor: 'Startups, growing businesses, agencies, and SMEs',
    inclusions: [
      'Sales, purchase, expense & journal recording',
      'Monthly bank & payment gateway reconciliation',
      'Accounts payable & receivable aging tracker',
      'Monthly trial balance & management summary',
    ],
    serviceSlug: 'accounting-bookkeeping',
    serviceQueryValue: 'Bookkeeping',
  },
  {
    id: 'business-compliance',
    name: 'Business Compliance Support',
    subtitle: 'Ongoing regulatory calendars, TDS & MCA/ROC documentation',
    configuredPrice: null,
    billingCycle: 'Quarterly / Annual Retainer',
    placeholderLabel: 'Custom Fee — Entity Based',
    scopeNote: 'Fee depends on entity structure (Proprietorship, Partnership, LLP, or Private Limited) and statutory filing scope.',
    idealFor: 'Partnerships, LLPs, startups, and closely held businesses',
    inclusions: [
      'Entity-specific annual compliance calendar tracking',
      'Quarterly TDS return preparation & challan matching',
      'ROC / MCA annual documentation coordination',
      'Structured digital repository for statutory records',
    ],
    serviceSlug: 'business-compliance',
    serviceQueryValue: 'Business Compliance',
  },
];

export function isWhatsAppConfigured(): boolean {
  const num = SITE_CONFIG.contact.whatsappNumber.trim();
  return Boolean(num && num !== 'REPLACE_WITH_NUMBER' && /^\+?\d{8,15}$/.test(num.replace(/[\s-]/g, '')));
}

export function getWhatsAppUrl(customMessage?: string): string {
  const raw = SITE_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, '');
  const message = encodeURIComponent(customMessage || SITE_CONFIG.contact.whatsappMessage);
  if (!isWhatsAppConfigured()) {
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${message}`;
  }
  return `https://wa.me/${raw}?text=${message}`;
}

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${SITE_CONFIG.contact.email}${query ? `?${query}` : ''}`;
}
