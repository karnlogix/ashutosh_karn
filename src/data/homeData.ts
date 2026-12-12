export interface TrustPoint {
  title: string;
  detail: string;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export interface AudienceSegment {
  id: string;
  title: string;
  summary: string;
  services: string[];
  recommendedSlug: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_TRUST_POINTS: TrustPoint[] = [
  {
    title: 'Transparent Communication',
    detail: 'Clear scope, realistic timelines, and straightforward status updates.',
  },
  {
    title: 'Timely Compliance Support',
    detail: 'Proactive reminders ahead of GST, TDS, and income tax due dates.',
  },
  {
    title: 'Organised Financial Records',
    detail: 'Structured ledgers, reconciled statements, and ready documentation.',
  },
  {
    title: 'Confidential Information Handling',
    detail: 'Strict discretion across bank statements, invoices, and tax files.',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Personalised Attention',
    description:
      'Every business has a distinct transaction flow and compliance calendar. You work directly with a dedicated finance partner who understands your books rather than being handed across ticket queues.',
  },
  {
    number: '02',
    title: 'Clear Communication',
    description:
      'Accounting and tax requirements are explained in plain business language—so you understand what is due, what documents are needed, and how numbers impact cash flow.',
  },
  {
    number: '03',
    title: 'Structured Documentation',
    description:
      'Invoices, bank reconciliations, challans, and schedules are maintained in clean, logical digital folders so records stay ready for lender reviews or external audits.',
  },
  {
    number: '04',
    title: 'Timely Reminders',
    description:
      'Proactive checklists and advance follow-ups before monthly GST filings, quarterly TDS returns, and annual tax deadlines help prevent avoidable late fees and interest.',
  },
  {
    number: '05',
    title: 'Confidential Handling of Information',
    description:
      'Client financial data, PAN/GST credentials, and business records are handled with strict confidentiality and used solely for the agreed scope of work.',
  },
  {
    number: '06',
    title: 'Transparent Engagement Scope & Pricing',
    description:
      'Deliverables, timelines, and fee structures are agreed clearly upfront before work begins—with zero hidden charges and clear separation between support and statutory attest functions.',
  },
];

export const WHO_WE_SERVE: AudienceSegment[] = [
  {
    id: 'individuals',
    title: 'Individuals & Salaried Professionals',
    summary:
      'Accurate income tax computation, Form 16 and AIS verification, regime comparison, and timely return filing assistance without last-minute confusion.',
    services: [
      'ITR preparation & filing assistance',
      'Form 16, AIS & 26AS reconciliation',
      'Old vs. New tax regime evaluation',
      'Capital gains & house property schedules',
    ],
    recommendedSlug: 'income-tax-services',
  },
  {
    id: 'freelancers',
    title: 'Freelancers & Consultants',
    summary:
      'Streamlined income and expense tracking, advance tax planning, export-of-services GST support, and organised records for independent professionals.',
    services: [
      'Income & expense ledger maintenance',
      'GST registration & LUT / return support',
      'Presumptive taxation (Sec 44ADA) computation assistance',
      'Advance tax & quarterly summary tracking',
    ],
    recommendedSlug: 'gst-services',
  },
  {
    id: 'startups',
    title: 'Startups & Entrepreneurs',
    summary:
      'Clean accounting infrastructure from day one—combining monthly bookkeeping, GST & TDS workflows, compliance calendars, and investor-ready MIS.',
    services: [
      'Cloud bookkeeping setup (Zoho Books / Tally Prime)',
      'Monthly MIS, burn rate & cash flow visibility',
      'Business registration & compliance coordination',
      'Audit preparation & working paper readiness',
    ],
    recommendedSlug: 'financial-reporting-mis',
  },
  {
    id: 'smes',
    title: 'Small & Medium Businesses',
    summary:
      'Dependable ongoing accounting, vendor and receivable reconciliations, ITC matching, TDS compliance, and periodic financial reporting for operational clarity.',
    services: [
      'End-to-end monthly bookkeeping & BRS',
      'GSTR-1, GSTR-3B & GSTR-2B reconciliation',
      'Quarterly TDS return preparation (24Q / 26Q)',
      'Audit documentation & ledger scrutiny support',
    ],
    recommendedSlug: 'accounting-bookkeeping',
  },
];

export const HOW_IT_WORKS: ProcessStep[] = [
  {
    step: '01',
    title: 'Share Your Requirement',
    description:
      'Submit a brief overview through the contact form or WhatsApp, mentioning your entity type and the specific accounting or compliance support you need.',
  },
  {
    step: '02',
    title: 'Initial Discussion',
    description:
      'We schedule a focused call to review your current books, pending deadlines, transaction volume, and clarify the exact scope, timeline, and fee structure.',
  },
  {
    step: '03',
    title: 'Document Collection & Review',
    description:
      'You receive a clear checklist of required records (statements, invoices, prior returns). Documents are verified, reconciled, and gaps are flagged early.',
  },
  {
    step: '04',
    title: 'Service Delivery & Follow-up',
    description:
      'Returns, ledgers, or financial reports are shared for your review and confirmation prior to submission, followed by organised copies and upcoming due-date alerts.',
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'itr-docs',
    question: 'What documents are required for ITR filing?',
    answer:
      'Core documents typically include PAN, Aadhaar, active bank account details, Form 16 (for salaried individuals), bank interest certificates, capital gains statements from brokers/mutual funds, Form 26AS, Annual Information Statement (AIS), and supporting proofs for eligible deductions (if opting for the Old Tax Regime). For freelancers or businesses, income/expense summaries and books of accounts are also needed.',
  },
  {
    id: 'gst-reg',
    question: 'How can I register for GST?',
    answer:
      'GST registration is filed online through the official GST portal (gst.gov.in) using Form GST REG-01. You need PAN, Aadhaar, business constitution proof (such as partnership deed or incorporation certificate), principal place of business proof (electricity bill, rent agreement, and NOC if applicable), and bank details. We assist with document verification, application preparation, and responding to portal queries.',
  },
  {
    id: 'gstr1-vs-3b',
    question: 'What is the difference between GSTR-1 and GSTR-3B?',
    answer:
      'GSTR-1 is a detailed statement of outward supplies (sales invoices, credit/debit notes, and exports) that populates your buyers’ GSTR-2B for Input Tax Credit. GSTR-3B is a consolidated monthly or quarterly summary return where you declare total output tax liability, claim eligible Input Tax Credit, and discharge net GST payable through the electronic cash or credit ledger. Both returns must reconcile closely.',
  },
  {
    id: 'monthly-bookkeeping',
    question: 'Do you provide monthly bookkeeping?',
    answer:
      'Yes. Monthly bookkeeping covers systematic recording of sales, purchases, expenses, bank and payment gateway reconciliations, accounts payable/receivable tracking, and periodic trial balances using tools such as Tally Prime, Zoho Books, or structured spreadsheets tailored to your business workflow.',
  },
  {
    id: 'tds-returns',
    question: 'Can you assist with TDS returns?',
    answer:
      'Yes. We assist businesses with monthly TDS calculation checks, challan reconciliation, quarterly return preparation for Form 24Q (salary), Form 26Q (non-salary domestic payments), and Form 27Q (non-resident payments), as well as TRACES Form 16 / Form 16A generation assistance.',
  },
  {
    id: 'startup-support',
    question: 'Do you support startups?',
    answer:
      'Yes. We work with early-stage founders, proprietorships, partnerships, LLPs, and closely held companies on setting up clean charts of accounts, monthly bookkeeping, GST and TDS schedules, compliance calendar tracking, MIS reporting, and audit preparation documentation.',
  },
  {
    id: 'get-quotation',
    question: 'How can I get a quotation?',
    answer:
      'Use the Contact page or WhatsApp button to share your business structure, approximate monthly transaction volume, and required services. After a brief initial discussion to confirm the exact scope, you will receive a clear written fee proposal with deliverables and timelines.',
  },
  {
    id: 'confidentiality',
    question: 'Is my financial information confidential?',
    answer:
      'Yes. All bank statements, invoices, tax records, and business files shared during an inquiry or engagement are treated as strictly confidential, accessed solely for delivering the agreed scope of work, and never shared with unauthorized third parties.',
  },
];

export const HERO_DEMO_CHART_DATA = {
  quarterly: [
    { period: 'Q1 FY25-26', revenue: 18.4, expenses: 11.2, netMargin: 7.2 },
    { period: 'Q2 FY25-26', revenue: 21.6, expenses: 12.9, netMargin: 8.7 },
    { period: 'Q3 FY25-26', revenue: 24.8, expenses: 14.1, netMargin: 10.7 },
    { period: 'Q4 FY25-26', revenue: 27.9, expenses: 15.6, netMargin: 12.3 },
  ],
  monthly: [
    { period: 'Oct', revenue: 7.9, expenses: 4.5, netMargin: 3.4 },
    { period: 'Nov', revenue: 8.3, expenses: 4.7, netMargin: 3.6 },
    { period: 'Dec', revenue: 8.6, expenses: 4.9, netMargin: 3.7 },
    { period: 'Jan', revenue: 9.0, expenses: 5.1, netMargin: 3.9 },
    { period: 'Feb', revenue: 9.2, expenses: 5.1, netMargin: 4.1 },
    { period: 'Mar', revenue: 9.7, expenses: 5.4, netMargin: 4.3 },
  ],
};

export const HERO_DEMO_COMPLIANCE_ITEMS = [
  { filing: 'GSTR-1 (Outward Supplies)', dueDate: '11th Monthly', status: 'Prepared' as const },
  { filing: 'GSTR-3B & ITC Match (2B)', dueDate: '20th Monthly', status: 'Reconciled' as const },
  { filing: 'TDS Challan & Form 26Q', dueDate: '7th / Quarterly', status: 'Scheduled' as const },
  { filing: 'Bank & Ledger Reconciliation', dueDate: 'Month-End', status: 'Completed' as const },
];
