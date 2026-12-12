export type ServiceIconKey =
  | 'BookOpenCheck'
  | 'ReceiptText'
  | 'FileSpreadsheet'
  | 'Percent'
  | 'Building2'
  | 'ClipboardCheck'
  | 'BarChart3'
  | 'BriefcaseBusiness';

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'Accounting & Reporting' | 'Taxation & GST' | 'Compliance & Advisory Support';
  dropdownValue: string;
  icon: ServiceIconKey;
  seoTitle: string;
  seoDescription: string;
  shortDescription: string;
  overview: string;
  cardDeliverables: string[];
  detailedDeliverables: {
    title: string;
    detail: string;
  }[];
  whoIsItFor: string[];
  documentsChecklist: string[];
  workflowSteps: string[];
  regulatoryNote?: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'accounting-bookkeeping',
    number: '01',
    title: 'Accounting & Bookkeeping',
    shortTitle: 'Accounting & Bookkeeping',
    category: 'Accounting & Reporting',
    dropdownValue: 'Accounting',
    icon: 'BookOpenCheck',
    seoTitle: 'Accounting & Online Bookkeeping Services in India | Ashutosh Karn',
    seoDescription:
      'Structured online bookkeeping, daily transaction recording, bank reconciliation, ledger maintenance, and monthly trial balance support for Indian startups and SMEs.',
    shortDescription:
      'Systematic recording of daily transactions, bank reconciliations, payables/receivables tracking, and clean monthly books ready for decisions and tax filings.',
    overview:
      'Accurate books of accounts form the backbone of every tax return, GST reconciliation, and management decision. We help businesses establish disciplined accounting workflows in Tally Prime, Zoho Books, or structured cloud ledgers so financial figures remain accurate, reconciled, and up to date throughout the financial year.',
    cardDeliverables: [
      'Daily sales, purchase & expense recording',
      'Monthly bank & payment gateway reconciliation',
      'Payables, receivables & ledger maintenance',
      'Trial balance & financial statement preparation support',
    ],
    detailedDeliverables: [
      {
        title: 'Daily Transaction Recording',
        detail: 'Timely voucher entry and categorization of revenue, operating expenses, reimbursements, and capital outlays.',
      },
      {
        title: 'Purchase & Sales Entries',
        detail: 'Structured recording of GST and non-GST sales invoices, vendor bills, debit notes, and credit notes with proper HSN/SAC mapping.',
      },
      {
        title: 'Ledger Maintenance & Scrutiny',
        detail: 'Ongoing review of general ledgers, party accounts, expense heads, and suspense balances to eliminate misclassifications.',
      },
      {
        title: 'Bank Reconciliation (BRS)',
        detail: 'Line-by-line matching of bank statements and payment gateway settlements against book balances to spot unrecorded charges or timing differences.',
      },
      {
        title: 'Accounts Payable & Receivable Tracking',
        detail: 'Customer and vendor aging summaries so you know exactly which collections are overdue and which vendor payments are upcoming.',
      },
      {
        title: 'Monthly Bookkeeping Close',
        detail: 'Consistent month-end closing routines including accruals, prepaid adjustments, and fixed asset register updates.',
      },
      {
        title: 'Trial Balance Preparation',
        detail: 'Clean, balanced periodic trial balances reconciled to supporting schedules and statutory ledgers.',
      },
      {
        title: 'Financial Statement Preparation Support',
        detail: 'Drafting structured Profit & Loss statements, Balance Sheets, and supporting schedules in alignment with applicable accounting frameworks.',
      },
    ],
    whoIsItFor: [
      'Startups building clean books from inception',
      'Small & medium businesses outsourcing routine accounting',
      'Freelancers & service agencies scaling transaction volume',
      'Traders and e-commerce sellers needing regular BRS & party reconciliations',
    ],
    documentsChecklist: [
      'Monthly bank account and credit card statements',
      'Sales invoices, credit notes, and payment gateway settlement reports',
      'Purchase bills, vendor invoices, and expense receipts',
      'Prior year financial statements and closing trial balance (for existing entities)',
      'Existing Tally Prime / Zoho Books access or data backup',
    ],
    workflowSteps: [
      'Review existing chart of accounts and software setup',
      'Establish a structured monthly document sharing cadence',
      'Record entries, reconcile banks, and review ledger anomalies',
      'Deliver month-end trial balance, aging tracker, and closing summary',
    ],
    regulatoryNote:
      'Accounting and bookkeeping services cover record-keeping, ledger maintenance, and financial statement preparation support. Statutory audit sign-off or independent attestation, where mandated by law, must be performed by an independent practicing Chartered Accountant.',
    faqs: [
      {
        question: 'Which accounting software do you work with?',
        answer:
          'We commonly support Tally Prime, Zoho Books, SAP S/4HANA workflows, and structured Excel schedules depending on your business size and reporting needs.',
      },
      {
        question: 'Can you clean up backlog books from earlier months?',
        answer:
          'Yes. Before starting a monthly retainer, we can review prior months, reconcile bank accounts and party ledgers, and bring your books up to date.',
      },
    ],
  },
  {
    slug: 'gst-services',
    number: '02',
    title: 'GST Registration & Returns',
    shortTitle: 'GST Services',
    category: 'Taxation & GST',
    dropdownValue: 'GST',
    icon: 'ReceiptText',
    seoTitle: 'GST Registration & Return Filing Assistance in India | Ashutosh Karn',
    seoDescription:
      'End-to-end GST registration assistance, GSTR-1 and GSTR-3B return preparation, GSTR-2B ITC reconciliation, e-invoicing support, and notice documentation in India.',
    shortDescription:
      'Structured support for GST registration, monthly or quarterly return preparation, GSTR-2B Input Tax Credit reconciliation, and compliance documentation.',
    overview:
      'GST compliance requires accurate invoice reporting, continuous matching between sales registers and GSTR-2B, and timely return filings to protect Input Tax Credit and prevent portal discrepancies. We assist businesses with practical, reconciliation-first GST compliance workflows across regular and QRMP schemes.',
    cardDeliverables: [
      'GST registration & amendment assistance',
      'GSTR-1 & GSTR-3B preparation & filing support',
      'GSTR-2B Input Tax Credit (ITC) reconciliation',
      'E-invoicing & GST notice documentation support',
    ],
    detailedDeliverables: [
      {
        title: 'GST Registration Assistance',
        detail: 'Eligibility review, document checklist verification, GST REG-01 application preparation, and clarification support for portal queries.',
      },
      {
        title: 'GSTR-1 Outward Supply Reporting',
        detail: 'Invoice-level B2B, B2C, export, credit/debit note, and HSN summary preparation with cross-checks against sales books.',
      },
      {
        title: 'GSTR-3B Return Preparation & Filing Support',
        detail: 'Accurate computation of output liability, reverse charge mechanism (RCM) obligations, eligible ITC utilization, and cash ledger verification.',
      },
      {
        title: 'Input Tax Credit (ITC) Reconciliation',
        detail: 'Monthly matching of purchase registers with auto-drafted GSTR-2B to identify missing vendor invoices, mismatches, or ineligible credits.',
      },
      {
        title: 'E-Invoicing & E-Way Bill Assistance',
        detail: 'Guidance on e-invoicing applicability thresholds, invoice schema checks, and reconciliation of IRN data with GSTR-1.',
      },
      {
        title: 'Annual GST Reconciliation Support',
        detail: 'Year-end turnover, tax paid, and ITC reconciliation between books of accounts, GSTR-1, GSTR-3B, and annual return data.',
      },
      {
        title: 'GST Notices Documentation Support',
        detail: 'Organising reconciliations, invoice trails, and factual working papers to assist with departmental discrepancies (such as ASMT-10 or DRC-01A reviews).',
      },
    ],
    whoIsItFor: [
      'Businesses crossing statutory GST turnover thresholds or selling interstate',
      'Service providers and exporters needing LUT and monthly GST filings',
      'Traders and SMEs facing GSTR-2B vs. books ITC mismatches',
      'Businesses on the QRMP scheme requiring structured IFF and quarterly filings',
    ],
    documentsChecklist: [
      'Sales register and tax invoices (B2B, B2C, exports, credit/debit notes)',
      'Purchase register and supplier tax invoices for the filing period',
      'Details of reverse charge (RCM) expenses such as GTA or legal services',
      'GST portal credentials (or OTP access for authorized filings)',
      'For new registration: PAN, Aadhaar, entity proof, address proof, NOC/rent agreement, and bank proof',
    ],
    workflowSteps: [
      'Collect sales and purchase registers by the 5th of the following month',
      'Verify GSTINs, HSN/SAC codes, and tax rates before GSTR-1 preparation',
      'Download GSTR-2B after the 14th and run supplier-wise ITC reconciliation',
      'Share tax liability summary for your confirmation before GSTR-3B submission',
    ],
    regulatoryNote:
      'Services cover GST registration assistance, return preparation support, reconciliation, and documentation. Formal representation before appellate authorities or statutory certifications under GST law are subject to statutory eligibility and authorization requirements.',
    faqs: [
      {
        question: 'Why is GSTR-2B reconciliation important every month?',
        answer:
          'Under current GST rules, Input Tax Credit claimed in GSTR-3B is strictly linked to invoices appearing in your GSTR-2B. Monthly matching lets you follow up with non-compliant vendors immediately rather than facing demand notices later.',
      },
      {
        question: 'Can you help businesses under the QRMP scheme?',
        answer:
          'Yes. We assist QRMP taxpayers with optional Invoice Furnishing Facility (IFF) uploads, monthly PMT-06 challan calculations, and quarterly GSTR-1 and GSTR-3B filings.',
      },
    ],
  },
  {
    slug: 'income-tax-services',
    number: '03',
    title: 'Income Tax Return Assistance',
    shortTitle: 'Income Tax Services',
    category: 'Taxation & GST',
    dropdownValue: 'Income Tax',
    icon: 'FileSpreadsheet',
    seoTitle: 'Income Tax Return (ITR) Filing Assistance in India | Ashutosh Karn',
    seoDescription:
      'Accurate ITR preparation and filing assistance for salaried individuals, freelancers, capital gains, house property, and business income with Form 16 and AIS reconciliation.',
    shortDescription:
      'Thorough income computation, Form 16 and AIS/26AS verification, tax regime evaluation, and structured ITR preparation for individuals and businesses.',
    overview:
      'Filing an accurate Income Tax Return requires reconciling data across Form 16, Form 26AS, Annual Information Statement (AIS), bank interest statements, and investment records. We provide methodical computation and filing assistance so your return reflects complete, verifiable disclosures under current Indian tax law.',
    cardDeliverables: [
      'ITR preparation & e-filing assistance (ITR-1 to ITR-4)',
      'Form 16, AIS, TIS & Form 26AS reconciliation',
      'Old vs. New Tax Regime computation comparison',
      'Capital gains, business income & advance tax calculations',
    ],
    detailedDeliverables: [
      {
        title: 'Salary & House Property Income',
        detail: 'Verification of Form 16 Part A & B, HRA/exempt allowance checks, home loan interest schedules, and rental income computation.',
      },
      {
        title: 'Capital Gains Documentation',
        detail: 'Consolidation of short-term and long-term capital gains statements from equity brokers, mutual funds, and property transactions.',
      },
      {
        title: 'Business & Professional Income',
        detail: 'Profit & loss compilation or presumptive taxation (Sections 44AD / 44ADA) computation for freelancers, consultants, and proprietors.',
      },
      {
        title: 'Form 16, AIS & Form 26AS Reconciliation',
        detail: 'Cross-checking reported TDS credits, dividend income, interest income, and high-value financial transactions against portal AIS/TIS records.',
      },
      {
        title: 'Tax Computation & Regime Comparison',
        detail: 'Clear side-by-side calculation under the Old Tax Regime and New Tax Regime (Section 115BAC) based on actual eligible deductions.',
      },
      {
        title: 'Advance Tax Calculations',
        detail: 'Quarterly estimation of advance tax instalments (15 June, 15 Sept, 15 Dec, 15 March) to help avoid Sections 234B and 234C interest.',
      },
      {
        title: 'Tax Documentation Assistance',
        detail: 'Structured computation sheets and supporting documentation files maintained for future reference or portal verification.',
      },
    ],
    whoIsItFor: [
      'Salaried professionals with single or multiple employers',
      'Individuals with equity, mutual fund, or property capital gains',
      'Freelancers, doctors, designers, and independent consultants',
      'Proprietors and small business owners (non-audit cases)',
    ],
    documentsChecklist: [
      'PAN, Aadhaar, and Income Tax portal login access',
      'Form 16 / Form 16A and salary slips (if applicable)',
      'Form 26AS, AIS, and TIS downloaded from incometax.gov.in',
      'Annual bank interest certificates and loan interest/principal statements',
      'Broker tax P&L / capital gains statements for shares and mutual funds',
      'Deduction proofs (80C, 80D, NPS, donations) if evaluating the Old Tax Regime',
    ],
    workflowSteps: [
      'Review income sources and download AIS, TIS, and Form 26AS',
      'Reconcile TDS credits, bank interest, and capital gains reports',
      'Prepare detailed tax computation and share Old vs. New regime summary',
      'Proceed with ITR submission and e-verification only after your approval',
    ],
    regulatoryNote:
      'Income tax services cover computation, reconciliation, and return preparation assistance. Statutory tax audits under Section 44AB or formal legal representation in assessment/appellate proceedings are reserved functions and require an authorized practicing Chartered Accountant or legal practitioner. No guaranteed tax savings or refunds are promised.',
    faqs: [
      {
        question: 'Should I choose the Old Tax Regime or the New Tax Regime?',
        answer:
          'The optimal choice depends on your actual eligible deductions (such as HRA, Section 80C, 80D, and home loan interest) compared to the slab structure under Section 115BAC. We prepare a factual side-by-side calculation before filing so you can make an informed decision.',
      },
      {
        question: 'What if there is a mismatch between my Form 16 and AIS?',
        answer:
          'We compare every line item across Form 16, Form 26AS, and AIS. If AIS shows duplicated or incorrect entries, we guide you on submitting factual feedback on the Income Tax portal before finalizing the return.',
      },
    ],
  },
  {
    slug: 'tds-services',
    number: '04',
    title: 'TDS Compliance',
    shortTitle: 'TDS Services',
    category: 'Taxation & GST',
    dropdownValue: 'TDS',
    icon: 'Percent',
    seoTitle: 'TDS Return Filing & Compliance Services in India | Ashutosh Karn',
    seoDescription:
      'Quarterly TDS return preparation (Form 24Q, 26Q, 27Q), monthly TDS calculation, challan reconciliation, and Form 16 / 16A generation assistance in India.',
    shortDescription:
      'Accurate monthly TDS computations, challan matching, quarterly return preparation (24Q, 26Q, 27Q), and Form 16 / 16A documentation support.',
    overview:
      'Businesses and entities liable to deduct Tax Deducted at Source (TDS) face strict monthly deposit timelines and quarterly return deadlines. Even small PAN or challan mismatches can trigger automated TRACES default notices. We provide structured TDS calculations, challan verification, and quarterly return preparation support.',
    cardDeliverables: [
      'Monthly TDS section & rate calculation support',
      'Challan verification & OLTAS / portal matching',
      'Quarterly return preparation (Form 24Q, 26Q, 27Q)',
      'TRACES Form 16 & Form 16A generation assistance',
    ],
    detailedDeliverables: [
      {
        title: 'Monthly TDS Calculation & Threshold Checks',
        detail: 'Reviewing vendor bills, professional fees, rent, contractor payments, and salaries against applicable Income Tax Act TDS sections and thresholds.',
      },
      {
        title: 'TDS Challan Reconciliation',
        detail: 'Verifying CIN details, BSR codes, minor/major head codes, and section mapping ahead of quarterly statement preparation.',
      },
      {
        title: 'Form 24Q (Salary TDS)',
        detail: 'Quarterly salary TDS return preparation including Q4 Annexure II employee-wise computation summaries.',
      },
      {
        title: 'Form 26Q (Domestic Non-Salary Payments)',
        detail: 'Quarterly reporting for payments to resident vendors, contractors (194C), professionals (194J), rent (194I), and commissions (194H).',
      },
      {
        title: 'Form 27Q (Non-Resident Payments)',
        detail: 'Quarterly return preparation for payments made to non-residents and foreign entities based on applicable deduction documentation.',
      },
      {
        title: 'Form 16 & Form 16A Assistance',
        detail: 'Assisting with TRACES download requests, consolidation file review, and issuing timely TDS certificates to employees and vendors.',
      },
    ],
    whoIsItFor: [
      'Private limited companies and LLPs with regular vendor and payroll payments',
      'Partnership firms and audited proprietorships required to deduct TDS',
      'Startups seeking error-free quarterly 24Q and 26Q compliance',
      'Businesses resolving historical TRACES short-deduction or PAN mismatches',
    ],
    documentsChecklist: [
      'TAN details and TRACES / Income Tax portal access',
      'Monthly vendor payment register with deductee PANs and invoice dates',
      'Monthly payroll register and employee investment declarations (for 24Q)',
      'Copies of paid TDS challans (Challan 281 / e-Pay Tax receipts)',
      'Lower deduction certificates (Section 197), if provided by any vendor',
    ],
    workflowSteps: [
      'Compile monthly deductible expenses before the 7th deposit deadline',
      'Verify deductee PAN status and reconcile paid TDS challans',
      'Prepare quarterly FVU files for Form 24Q / 26Q / 27Q and validate totals',
      'Assist with filing and download Form 16 / 16A certificates from TRACES',
    ],
    regulatoryNote:
      'TDS services cover calculation support, challan reconciliation, return preparation assistance, and TRACES certificate coordination. Lower-deduction certifications or formal statutory representations are governed by applicable Income Tax Act rules.',
    faqs: [
      {
        question: 'What are the standard quarterly TDS return due dates?',
        answer:
          'Quarterly TDS returns are generally due by 31 July (Q1), 31 October (Q2), 31 January (Q3), and 31 May (Q4), while monthly TDS deposits are generally due by the 7th of the following month (30 April for March deductions). Always check official incometax.gov.in notifications for any extensions.',
      },
      {
        question: 'Can you help fix past TDS defaults shown on TRACES?',
        answer:
          'Yes. We can review your TRACES justification report, identify challan tagging or PAN errors, and assist with preparing correction statements.',
      },
    ],
  },
  {
    slug: 'business-compliance',
    number: '05',
    title: 'Business & ROC Compliance Support',
    shortTitle: 'Business Compliance',
    category: 'Compliance & Advisory Support',
    dropdownValue: 'Business Compliance',
    icon: 'Building2',
    seoTitle: 'Business & ROC Compliance Support Services in India | Ashutosh Karn',
    seoDescription:
      'Ongoing business compliance coordination, LLP and ROC annual documentation support, MCA calendar management, and structured statutory tracking for Indian businesses.',
    shortDescription:
      'Structured compliance calendars, LLP and corporate annual documentation coordination, and MCA/ROC preparation support to keep filings organised.',
    overview:
      'Running a compliant entity in India involves tracking recurring obligations across GST, Income Tax, TDS, and Ministry of Corporate Affairs (MCA/ROC) filings. Missed annual forms like LLP Form 8 or Form 11 attract daily additional fees. We help founders maintain a structured compliance calendar and well-prepared documentation year-round.',
    cardDeliverables: [
      'Entity-specific compliance calendar management',
      'ROC annual compliance coordination & prep',
      'LLP annual documentation (Form 8 & Form 11 prep)',
      'MCA registers & statutory record organisation',
    ],
    detailedDeliverables: [
      {
        title: 'Compliance Calendar Management',
        detail: 'A tailored annual schedule tracking every monthly, quarterly, and annual statutory due date applicable to your entity structure.',
      },
      {
        title: 'ROC Annual Compliance Coordination',
        detail: 'Preparing financial schedules, disclosures, and supporting documents required for annual ROC filings and coordinating with certified professionals where digital certification is mandated.',
      },
      {
        title: 'LLP Annual Documentation Support',
        detail: 'Assisting LLPs with statement of accounts preparation and annual return data compilation ahead of Form 11 (30 May) and Form 8 (30 October) timelines.',
      },
      {
        title: 'MCA Documentation Assistance',
        detail: 'Organising partner/director KYC documentation, resolutions drafts, and structured record folders for smooth statutory updates.',
      },
      {
        title: 'Proprietorship & Partnership Documentation',
        detail: 'Maintaining organized registration records, shop/establishment renewals tracking, MSME Udyam records, and tax compliance files.',
      },
    ],
    whoIsItFor: [
      'LLPs needing structured Form 8, Form 11, and DIR-3 KYC tracking',
      'Early-stage private limited companies coordinating annual secretarial & financial documentation',
      'Partnership firms and proprietorships wanting a single compliance calendar',
      'Founders seeking proactive reminders instead of reactive late-fee penalties',
    ],
    documentsChecklist: [
      'Entity incorporation certificate / partnership deed / LLP agreement',
      'PAN, TAN, GSTIN, and Udyam registration copies',
      'List of directors/partners with DIN/DPIN details',
      'Prior financial year filed returns and MCA acknowledgements',
    ],
    workflowSteps: [
      'Map all statutory obligations applicable to your entity structure',
      'Set up a shared compliance tracker with advance due-date alerts',
      'Compile underlying books, reconciliations, and supporting schedules',
      'Coordinate with authorized certifying professionals (CA/CS/CMA) wherever statutory certification is required by MCA',
    ],
    regulatoryNote:
      'Services cover documentation preparation, compliance calendar management, and coordination support. Where MCA/ROC forms require digital certification or attestation by a practicing Chartered Accountant, Company Secretary, or Cost Accountant, such certification is coordinated exclusively through an independently authorized practicing professional.',
    faqs: [
      {
        question: 'Do LLPs need to file annual forms even if there was no business revenue?',
        answer:
          'Yes. Registered LLPs in India are generally required to file Form 11 (Annual Return) and Form 8 (Statement of Account & Solvency) every year regardless of turnover, subject to prevailing MCA rules.',
      },
      {
        question: 'What if an MCA form requires CA or CS certification?',
        answer:
          'We prepare the underlying accounting schedules and documentation cleanly and coordinate with an authorized practicing CA or CS for the statutory certification and sign-off.',
      },
    ],
  },
  {
    slug: 'audit-support',
    number: '06',
    title: 'Audit Preparation & Documentation Support',
    shortTitle: 'Audit Support',
    category: 'Compliance & Advisory Support',
    dropdownValue: 'Audit Support',
    icon: 'ClipboardCheck',
    seoTitle: 'Audit Preparation & Documentation Support in India | Ashutosh Karn',
    seoDescription:
      'Pre-audit readiness, ledger scrutiny, vouching and verification support, reconciliations, fixed asset schedules, and internal control documentation for Indian businesses.',
    shortDescription:
      'Thorough pre-audit readiness, ledger scrutiny, reconciliations, fixed asset schedules, and structured working papers so your external audit runs smoothly.',
    overview:
      'External statutory audits and tax audits become stressful and costly when ledgers are unreconciled, supporting vouchers are scattered, and schedules are incomplete. We work on the business’s side to prepare clean schedules, perform ledger scrutiny, reconcile statutory balances, and organise complete audit-ready documentation files before your independent statutory auditor begins review.',
    cardDeliverables: [
      'Pre-audit documentation & PBC folder readiness',
      'Vouching, verification & ledger scrutiny support',
      'Balance reconciliations & fixed asset schedules',
      'Internal control documentation assistance',
    ],
    detailedDeliverables: [
      {
        title: 'Audit Documentation & PBC Preparation',
        detail: 'Compiling Prepared-by-Client (PBC) lists, supporting schedules, loan confirmations, and statutory challan folders in auditor-friendly order.',
      },
      {
        title: 'Vouching & Verification Support',
        detail: 'Internal pre-audit verification of expense vouchers, commercial contracts, invoices, and authorization trails to identify missing proofs early.',
      },
      {
        title: 'Ledger Scrutiny & Cleanup',
        detail: 'Detailed review of general ledgers, suspense accounts, related-party balances, and cut-off entries around the financial year end.',
      },
      {
        title: 'Statutory & Balance Reconciliations',
        detail: 'Cross-reconciling books against GST returns (GSTR-1/3B/2B), TDS returns (26AS/TRACES), bank balances, and vendor/customer ledgers.',
      },
      {
        title: 'Fixed Asset Schedule Preparation',
        detail: 'Maintaining asset-wise additions, disposals, put-to-use dates, and depreciation workings aligned with Companies Act Schedule II and Income Tax blocks.',
      },
      {
        title: 'Financial Statement Review Support',
        detail: 'Drafting trial balance groupings, Schedule III disclosure drafts, and comparative analytical variance checks for management review.',
      },
      {
        title: 'Internal Control Documentation Assistance',
        detail: 'Documenting order-to-cash, procure-to-pay, and approval matrix workflows to help businesses strengthen operational controls.',
      },
    ],
    whoIsItFor: [
      'Companies and LLPs preparing for annual statutory audit',
      'Businesses crossing tax audit thresholds needing clean books beforehand',
      'Startups facing investor financial due diligence or board reviews',
      'SMEs wanting fewer audit queries and faster closing cycles',
    ],
    documentsChecklist: [
      'Unadjusted trial balance and accounting software data backup',
      'Bank statements, loan sanction letters, and balance confirmations',
      'Fixed asset invoices and prior-year depreciation schedules',
      'Filed GST, TDS, PF/ESIC, and advance tax returns for the year',
      'Auditor’s Prepared-by-Client (PBC) checklist, if already received',
    ],
    workflowSteps: [
      'Run initial diagnostic review of trial balance and prior audit notes',
      'Execute ledger scrutiny, cut-off checks, and statutory reconciliations',
      'Prepare fixed asset, aging, and financial disclosure schedules',
      'Organise a complete indexed audit folder for your independent statutory auditor',
    ],
    regulatoryNote:
      'Important Legal Distinction: Audit Preparation & Documentation Support is strictly a client-side pre-audit, reconciliation, and documentation assistance service. It is NOT a statutory audit under the Companies Act, 2013, a tax audit under Section 44AB of the Income-tax Act, a GST audit, or any independent attest/certification function. Reserved statutory audits and independent audit reports must always be conducted and signed exclusively by an independent practicing Chartered Accountant holding a valid Certificate of Practice (CoP).',
    faqs: [
      {
        question: 'Do you conduct statutory audits or sign tax audit reports?',
        answer:
          'No. Statutory audits, tax audits under Section 44AB, and independent certifications are reserved functions under Indian law that can only be performed by an independent practicing Chartered Accountant holding a valid Certificate of Practice. Our role is strictly client-side preparation, ledger scrutiny, reconciliations, and documentation support to make your external audit smoother.',
      },
      {
        question: 'When should a business start audit preparation support?',
        answer:
          'Starting in February–April (around or right after financial year-end) allows ample time to reconcile GST, TDS, inventory, and bank ledgers well before statutory audit deadlines.',
      },
    ],
  },
  {
    slug: 'financial-reporting-mis',
    number: '07',
    title: 'Financial Reporting & MIS',
    shortTitle: 'Financial Reporting & MIS',
    category: 'Accounting & Reporting',
    dropdownValue: 'Financial Reporting',
    icon: 'BarChart3',
    seoTitle: 'Financial Reporting & Monthly MIS Services in India | Ashutosh Karn',
    seoDescription:
      'Monthly MIS reports, profitability analysis, cash flow statements, budgeting, expense analysis, and executive financial dashboards for startups and SMEs in India.',
    shortDescription:
      'Decision-ready monthly MIS reports, cash flow tracking, profitability breakdowns, budgets, and clear financial dashboards for founders and management.',
    overview:
      'Statutory accounts tell you what happened after the year ends; Management Information Systems (MIS) tell you how your business is performing right now. We transform raw accounting ledgers into structured monthly management packs covering margins, cash runway, expense variances, and receivables health.',
    cardDeliverables: [
      'Monthly MIS packs & executive summaries',
      'Profitability & unit-margin analysis',
      'Cash flow statements & working capital tracking',
      'Budgeting, variance tracking & visual dashboards',
    ],
    detailedDeliverables: [
      {
        title: 'Monthly MIS Reporting',
        detail: 'Consistent monthly management packs presenting revenue trends, gross margins, EBITDA, and key operating ratios in clear tabular formats.',
      },
      {
        title: 'Profitability Analysis',
        detail: 'Product-line, service-line, or client-wise margin breakdowns to identify high-performing segments and margin leaks.',
      },
      {
        title: 'Cash Flow Statements & Runway Visibility',
        detail: 'Direct and indirect cash flow tracking separating operating cash generation from working capital shifts and capital expenditure.',
      },
      {
        title: 'Budgeting & Variance Analysis',
        detail: 'Annual and quarterly operating budgets paired with monthly Actual vs. Budget variance commentary.',
      },
      {
        title: 'Expense Analysis & Cost Control',
        detail: 'Category-wise overhead benchmarking and recurring subscription/vendor cost reviews to highlight avoidable spending.',
      },
      {
        title: 'Management Reporting & Financial Dashboards',
        detail: 'Clean spreadsheet or visual dashboard templates structured for founder reviews, lender updates, or investor check-ins.',
      },
    ],
    whoIsItFor: [
      'Founders seeking clear monthly visibility beyond bank balance checks',
      'Startups preparing structured monthly updates for advisors or stakeholders',
      'SMEs managing tight working capital, inventory, or multi-project margins',
      'Growing service firms monitoring utilization, receivables, and operating costs',
    ],
    documentsChecklist: [
      'Updated monthly books / trial balance from Tally Prime or Zoho Books',
      'Revenue breakdown by product, client, or channel',
      'Current annual budget or business targets (if available)',
      'Receivable/payable aging and bank/debt facility schedules',
    ],
    workflowSteps: [
      'Align on the 6–10 core metrics most relevant to your business model',
      'Standardize ledger groupings so monthly extraction is repeatable',
      'Prepare monthly P&L, cash flow, variance commentary, and dashboard view',
      'Review key financial trends with you each month to support planning',
    ],
    regulatoryNote:
      'Financial reporting and MIS deliverables are internal management decision-support reports prepared from client-provided records and do not constitute audited financial statements or investment advice.',
    faqs: [
      {
        question: 'Can MIS reporting be combined with monthly bookkeeping?',
        answer:
          'Yes. Combining monthly bookkeeping with MIS reporting is the most efficient approach because ledgers are structured specifically to produce clean management reports right after month-end close.',
      },
      {
        question: 'In what format are MIS reports delivered?',
        answer:
          'Reports are typically delivered as structured Excel workbooks and clean executive PDF summaries so founders can inspect both top-level takeaways and underlying schedules.',
      },
    ],
  },
  {
    slug: 'business-registration',
    number: '08',
    title: 'Business Registration Assistance',
    shortTitle: 'Business Registration',
    category: 'Compliance & Advisory Support',
    dropdownValue: 'Business Compliance',
    icon: 'BriefcaseBusiness',
    seoTitle: 'Business Registration Assistance in India | Ashutosh Karn',
    seoDescription:
      'Practical documentation and coordination support for proprietorship setup, partnership registration, MSME Udyam, GST registration, and LLP incorporation in India.',
    shortDescription:
      'Guidance and documentation support for launching a Proprietorship, Partnership, MSME/Udyam registration, or coordinating LLP incorporation cleanly.',
    overview:
      'Choosing the right business structure affects taxation, compliance obligations, banking, and scalability. We assist new founders and small businesses with practical documentation preparation, portal registrations, and structured coordination so your venture starts with organized legal and tax foundations.',
    cardDeliverables: [
      'Entity structure comparison (Proprietorship / Partnership / LLP)',
      'Proprietorship & MSME Udyam registration support',
      'Partnership deed & registration documentation',
      'LLP incorporation & PAN/TAN/GST setup coordination',
    ],
    detailedDeliverables: [
      {
        title: 'Proprietorship Setup Documentation',
        detail: 'Assistance with Udyam (MSME) registration, Shop & Establishment guidance, GST registration, and bank current-account KYC readiness.',
      },
      {
        title: 'Partnership Registration Assistance',
        detail: 'Assisting with partnership documentation checklists, PAN/TAN applications, and coordination with legal professionals for partnership deed drafting and firm registration.',
      },
      {
        title: 'LLP Incorporation Coordination',
        detail: 'Name availability checks, partner KYC compilation, FiLLiP data preparation, and coordination with authorized practicing professionals (CA/CS/Advocate) for statutory MCA filings.',
      },
      {
        title: 'Post-Registration Tax & Accounting Setup',
        detail: 'Setting up PAN, TAN, GSTIN, chart of accounts, invoice templates, and your first-year compliance calendar immediately after registration.',
      },
    ],
    whoIsItFor: [
      'First-time founders formalizing a freelance practice or small venture',
      'Co-founders evaluating Partnership vs. LLP structures',
      'Traders and agencies requiring MSME Udyam and GST registration',
      'New businesses wanting clean bookkeeping and compliance setup from day one',
    ],
    documentsChecklist: [
      'PAN and Aadhaar of proprietor / partners / proposed designated partners',
      'Passport-size photographs, email IDs, and mobile numbers',
      'Registered office address proof (utility bill within 2 months, rent agreement, and owner NOC)',
      'Proposed business name options and brief description of business activities',
    ],
    workflowSteps: [
      'Discuss business model, ownership structure, and compliance trade-offs',
      'Verify KYC and registered office documentation before filing',
      'Prepare applications and coordinate statutory certifications where mandated',
      'Hand over registration certificates along with your initial compliance checklist',
    ],
    regulatoryNote:
      'Business registration assistance covers documentation preparation, portal assistance, and coordination. Legal drafting of deeds/agreements and statutory MCA incorporation declarations requiring certification by an Advocate, practicing Chartered Accountant, Company Secretary, or Cost Accountant are coordinated through independently authorized professionals.',
    faqs: [
      {
        question: 'Which structure is simplest to start for a solo consultant or small trader?',
        answer:
          'A Sole Proprietorship (supported by Udyam registration and GST registration where applicable) typically involves the lowest initial setup and recurring compliance overhead, whereas an LLP or Private Limited company suits multi-founder ventures seeking limited liability.',
      },
      {
        question: 'Is Udyam (MSME) registration free on the government portal?',
        answer:
          'Yes, official registration on the Government of India Udyam portal (udyamregistration.gov.in) carries zero government fee; professional fees apply only for documentation review and filing assistance.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
