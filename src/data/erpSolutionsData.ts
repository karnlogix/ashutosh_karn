export type ErpPlatformId = 'tally-prime' | 'zoho-books' | 'odoo-erp';

export interface ErpServiceOffering {
  title: string;
  detail: string;
}

export interface ErpPlatformData {
  id: ErpPlatformId;
  slug: string;
  name: string;
  tagline: string;
  brandOwner: string;
  dropdownValue: string;
  seoTitle: string;
  seoDescription: string;
  homeCardDescription: string;
  homeCardServices: string[];
  heroSummary: string;
  targetCustomers: string[];
  services: ErpServiceOffering[];
  implementationPhases: {
    phase: string;
    title: string;
    detail: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  officialDocLabel: string;
  officialDocUrl: string;
}

export interface OdooAppItem {
  name: string;
  summary: string;
  iconKey:
    | 'BookOpenCheck'
    | 'TrendingUp'
    | 'ShoppingCart'
    | 'Boxes'
    | 'Users'
    | 'ReceiptText'
    | 'Wallet'
    | 'FolderKanban';
}

export interface OdooScopeTier {
  tier: string;
  title: string;
  scopeSummary: string;
  examples: string[];
}

export interface ComparisonRow {
  id: string;
  criterion: string;
  tallyPrime: string;
  zohoBooks: string;
  odooErp: string;
}

export interface AutomationServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const ERP_INDEPENDENCE_NOTICE =
  'Independent Consulting & Implementation Notice: Ashutosh Karn is an independent accounting and technology consulting service provider and is not an authorised reseller, certified implementation partner, or official partner of Tally Solutions Pvt. Ltd., Zoho Corporation Pvt. Ltd., or Odoo S.A. All product names, logos, and trademarks belong to their respective owners. Software licences are procured directly by clients from official vendors or authorised vendor channels.';

export const ERP_TARGET_CUSTOMERS = [
  'Startups',
  'Small and medium enterprises',
  'Traders and distributors',
  'Retail businesses',
  'Service-based businesses',
  'Manufacturers',
  'Growing businesses looking to automate accounting operations',
];

export const ERP_PLATFORMS: ErpPlatformData[] = [
  {
    id: 'tally-prime',
    slug: 'tally-prime',
    name: 'Tally Prime',
    tagline: 'Structured Indian Accounting, GST & Inventory Workflows',
    brandOwner: 'Tally Solutions Pvt. Ltd.',
    dropdownValue: 'Tally Prime Solutions',
    seoTitle: 'Tally Prime Setup, GST Configuration & Support in India | Ashutosh Karn',
    seoDescription:
      'Independent Tally Prime installation assistance, chart of accounts setup, GST configuration, inventory setup, opening balance migration, data cleanup, and monthly bookkeeping support.',
    homeCardDescription:
      'Dependable accounting, GST configuration, inventory setup, data cleanup, and ongoing bookkeeping support built around Tally Prime.',
    homeCardServices: [
      'Installation, company & chart of accounts setup',
      'GST, voucher & inventory configuration',
      'Opening balance migration, BRS & data cleanup',
      'Financial reports setup, training & monthly support',
    ],
    heroSummary:
      'Tally Prime is widely used across Indian SMEs, traders, distributors, retailers, and manufacturers for dependable double-entry accounting, GST reporting, and inventory control. We help you configure Tally Prime cleanly from the ground up—or clean up legacy data—so ledgers, stock registers, and GST figures stay accurate every month.',
    targetCustomers: [
      'Traders, wholesalers, and multi-godown distributors',
      'Retailers needing fast billing, stock tracking, and GST registers',
      'Manufacturers tracking raw materials, BOM, and finished goods',
      'SMEs transitioning from spreadsheets or cleaning up legacy Tally data',
    ],
    services: [
      {
        title: 'Tally Prime Installation & Configuration Assistance',
        detail:
          'Guidance on fresh workstation or multi-user LAN installation, data path structuring, security controls, and backup discipline.',
      },
      {
        title: 'Company Creation & Accounting Setup',
        detail:
          'Structured company profile configuration with accurate financial year settings, base currency, statutory identifiers, and voucher numbering rules.',
      },
      {
        title: 'Chart of Accounts & Ledger Configuration',
        detail:
          'Designing a clean hierarchy of ledger groups, expense heads, tax ledgers, and party masters that map cleanly to financial statements.',
      },
      {
        title: 'GST Configuration',
        detail:
          'Configuring GSTIN details, HSN/SAC codes, CGST/SGST/IGST ledgers, RCM flags, e-invoicing readiness, and GST return reconciliation views.',
      },
      {
        title: 'Voucher & Inventory Setup',
        detail:
          'Setting up stock groups, units of measure, godowns, batch/expiry tracking where needed, and standardized sales/purchase voucher types.',
      },
      {
        title: 'Bank Reconciliation (BRS)',
        detail:
          'Configuring bank ledgers and executing systematic monthly statement imports and reconciliations against physical or digital bank records.',
      },
      {
        title: 'Opening Balance Migration',
        detail:
          'Accurate transfer of closing trial balances, bill-wise party receivables/payables, and opening stock valuations from prior systems or fiscal years.',
      },
      {
        title: 'Data Migration & Cleanup',
        detail:
          'Resolving duplicate party ledgers, misclassified GST entries, unadjusted suspense balances, and splitting financial years cleanly.',
      },
      {
        title: 'Financial Reports Configuration',
        detail:
          'Structuring Balance Sheet, Profit & Loss, Ratio Analysis, Cash Flow, and Receivable/Payable Aging views for rapid management review.',
      },
      {
        title: 'Tally Accounting Training',
        detail:
          'Practical, role-focused walkthroughs for business owners and in-house staff on daily voucher entry, GST checks, and month-end routines.',
      },
      {
        title: 'Monthly Bookkeeping Support',
        detail:
          'Ongoing transaction review, bank reconciliation, GST reconciliation (GSTR-1/2B/3B), and monthly closing support inside your Tally data.',
      },
    ],
    implementationPhases: [
      {
        phase: '01',
        title: 'Accounting & Data Diagnostic',
        detail:
          'Review current books, existing Tally backups (if any), inventory complexity, and GST/TDS requirements.',
      },
      {
        phase: '02',
        title: 'Master Structure & Statutory Setup',
        detail:
          'Configure company masters, Chart of Accounts, GST/TDS parameters, voucher series, and stock hierarchy.',
      },
      {
        phase: '03',
        title: 'Migration & Balance Reconciliation',
        detail:
          'Import opening balances, bill-by-bill party outstandings, and verify closing totals against prior audited/final statements.',
      },
      {
        phase: '04',
        title: 'Team Handover & Monthly Support',
        detail:
          'Train your staff on consistent voucher workflows and optionally provide recurring monthly review and bookkeeping support.',
      },
    ],
    faqs: [
      {
        question: 'Do you sell Tally Prime licences?',
        answer:
          'No. We are an independent accounting and configuration service provider, not an authorised Tally reseller. Clients purchase official Tally Prime licences directly from Tally Solutions or authorised vendor channels, and we assist with setup, migration, training, and ongoing accounting.',
      },
      {
        question: 'Can you clean up messy or unreconciled Tally data from previous years?',
        answer:
          'Yes. We regularly review historical Tally data to merge duplicate ledgers, reconcile bank and GST balances, clear suspense accounts, and establish clean opening balances for the active financial year.',
      },
    ],
    officialDocLabel: 'Tally Solutions Official Documentation (help.tallysolutions.com)',
    officialDocUrl: 'https://help.tallysolutions.com/',
  },
  {
    id: 'zoho-books',
    slug: 'zoho-books',
    name: 'Zoho Books',
    tagline: 'Cloud-First Accounting, Invoicing & Zoho Ecosystem Workflows',
    brandOwner: 'Zoho Corporation Pvt. Ltd.',
    dropdownValue: 'Zoho Books Solutions',
    seoTitle: 'Zoho Books Setup, Migration & Automation Support in India | Ashutosh Karn',
    seoDescription:
      'Independent Zoho Books setup, Indian GST configuration, bank feeds, recurring invoicing, workflow automation, data migration, and Zoho suite integration support.',
    homeCardDescription:
      'Modern cloud accounting setup, automated invoicing, bank feeds, GST workflows, data migration, and Zoho ecosystem integration.',
    homeCardServices: [
      'Organisation, CoA & Indian GST configuration',
      'Invoices, quotations, recurring billing & expenses',
      'Bank feeds, AP/AR tracking & financial reporting',
      'Data migration, workflow rules & Zoho app integrations',
    ],
    heroSummary:
      'Zoho Books offers cloud accessibility, automated client invoicing, bank feed syncing, and seamless integration across Zoho business applications. We configure Zoho Books (India Edition) around your revenue model, GST obligations, and reporting structure so founders and remote teams gain real-time visibility from anywhere.',
    targetCustomers: [
      'Startups, SaaS companies, and remote-first teams',
      'Service agencies, consultants, and retainer-based businesses',
      'Growing SMEs already using Zoho CRM, Zoho Inventory, or Zoho Expense',
      'Founders seeking mobile/web invoicing and automated payment reminders',
    ],
    services: [
      {
        title: 'Zoho Books Setup & Configuration',
        detail:
          'End-to-end workspace setup tailored to your entity type, transaction workflows, user roles, and approval controls.',
      },
      {
        title: 'Organisation & Financial Settings',
        detail:
          'Configuring fiscal year periods, base and multi-currency rules (where supported by plan), numbering sequences, and branded templates.',
      },
      {
        title: 'Chart of Accounts Configuration',
        detail:
          'Structuring clean income, direct cost, operating expense, tax, and balance sheet accounts aligned with management MIS.',
      },
      {
        title: 'GST Configuration (India Edition)',
        detail:
          'Setting up GSTINs, HSN/SAC item masters, place-of-supply defaults, RCM handling, TDS tags, and GSTR reconciliation workflows.',
      },
      {
        title: 'Invoice & Quotation Setup',
        detail:
          'Customising GST-compliant sales invoices, client quotes/estimates, credit notes, and automated payment follow-up reminders.',
      },
      {
        title: 'Expense Tracking',
        detail:
          'Setting up structured expense categories, receipt attachment workflows, billable client expenses, and employee reimbursement tracking.',
      },
      {
        title: 'Bank Feed & Reconciliation Setup',
        detail:
          'Configuring supported bank feeds or structured statement import templates, transaction matching rules, and monthly reconciliation checks.',
      },
      {
        title: 'Accounts Payable & Receivable Management',
        detail:
          'Configuring vendor bills, payment terms, customer portals, and automated aging visibility for healthier working capital.',
      },
      {
        title: 'Recurring Invoices & Retainers',
        detail:
          'Automating monthly/quarterly retainer billing schedules, proforma reminders, and payment gateway link integration where supported.',
      },
      {
        title: 'Financial Reporting Configuration',
        detail:
          'Tailoring Profit & Loss, Balance Sheet, Cash Flow, project profitability, and scheduled management report digests.',
      },
      {
        title: 'Zoho Books Data Migration',
        detail:
          'Migrating customer/vendor masters, item lists, opening balances, and historical ledgers cleanly from Tally, Excel, or legacy software.',
      },
      {
        title: 'Workflow Automation',
        detail:
          'Setting up native Zoho Books workflow rules, automated alerts, approval triggers, and scheduled notifications to reduce manual effort.',
      },
      {
        title: 'Integration with Other Zoho Applications',
        detail:
          'Configuring native connections with Zoho CRM, Zoho Inventory, Zoho Expense, Zoho Payroll, or Zoho Analytics based on your active Zoho plan.',
      },
    ],
    implementationPhases: [
      {
        phase: '01',
        title: 'Process & Plan Alignment',
        detail:
          'Assess your billing cadence, currency needs, GST obligations, and Zoho ecosystem apps to match features to your active plan.',
      },
      {
        phase: '02',
        title: 'Core Setup & Tax Mapping',
        detail:
          'Configure Chart of Accounts, GST/TDS settings, branded templates, user permissions, and item/service catalogs.',
      },
      {
        phase: '03',
        title: 'Data Migration & Bank Rules',
        detail:
          'Import clean master records and opening balances, configure bank reconciliation workflows, and activate automation rules.',
      },
      {
        phase: '04',
        title: 'Verification & Ongoing Support',
        detail:
          'Validate trial balance and GST reports against your books, train your team, and offer optional monthly bookkeeping support.',
      },
    ],
    faqs: [
      {
        question: 'Can you migrate our existing books from Tally or Excel into Zoho Books?',
        answer:
          'Yes. We extract and clean customer/vendor masters, chart of accounts, opening balances, and open invoices/bills, then reconcile the post-migration trial balance in Zoho Books.',
      },
      {
        question: 'Are you an official Zoho partner or reseller?',
        answer:
          'No. We provide independent setup, migration, automation, and accounting support. Clients subscribe directly to Zoho Books plans from Zoho Corporation.',
      },
    ],
    officialDocLabel: 'Zoho Books India Official Help Documentation (zoho.com/in/books/help)',
    officialDocUrl: 'https://www.zoho.com/in/books/help/',
  },
  {
    id: 'odoo-erp',
    slug: 'odoo-erp',
    name: 'Odoo ERP',
    tagline: 'Integrated Multi-Department Business Management & Accounting ERP',
    brandOwner: 'Odoo S.A.',
    dropdownValue: 'Odoo ERP Solutions',
    seoTitle: 'Odoo ERP Implementation, Accounting & Customisation Support | Ashutosh Karn',
    seoDescription:
      'Independent Odoo ERP consultation, accounting implementation, Sales, Purchase, Inventory, CRM configuration, custom module development, and API integration support.',
    homeCardDescription:
      'Connected ERP implementation unifying Accounting, Sales, Purchase, Inventory, CRM, Expenses, and custom automation workflows.',
    homeCardServices: [
      'ERP consultation, process analysis & accounting setup',
      'Sales, Purchase, Inventory, CRM & Project workflows',
      'GST localization configuration (subject to supported modules)',
      'Custom module development, API integrations & training',
    ],
    heroSummary:
      'When spreadsheets and disconnected single-purpose tools start slowing down sales, purchasing, warehouse stock, and accounting, Odoo ERP brings core operations onto a single integrated database. We provide finance-led Odoo consultation, accounting and operational configuration, custom development, and API integration support.',
    targetCustomers: [
      'Growing SMEs outgrowing standalone accounting tools',
      'Trading, distribution, and multi-warehouse retail businesses',
      'Manufacturers needing integrated procurement, inventory, and accounting',
      'Service & project-based businesses unifying CRM, projects, expenses, and invoicing',
    ],
    services: [
      {
        title: 'Odoo ERP Consultation',
        detail:
          'Evaluating whether Odoo fits your operational scale, mapping required modules, and comparing Odoo Online, Odoo.sh, or self-hosted deployment paths.',
      },
      {
        title: 'Business Process Analysis',
        detail:
          'Documenting end-to-end Order-to-Cash, Procure-to-Pay, inventory movement, and financial closing workflows prior to system configuration.',
      },
      {
        title: 'Odoo Accounting Implementation',
        detail:
          'Configuring journals, fiscal positions, bank reconciliation models, analytical accounts, and automated accounting entries from operational modules.',
      },
      {
        title: 'Chart of Accounts Configuration',
        detail:
          'Structuring Indian-aligned account hierarchies, tax accounts, receivable/payable control accounts, and management reporting groups.',
      },
      {
        title: 'Customer & Vendor Management',
        detail:
          'Unified contact master setup with GSTIN validation fields, payment terms, credit limits, and statement tracking.',
      },
      {
        title: 'Sales & Purchase Workflow Configuration',
        detail:
          'Setting up quotations, sales orders, purchase orders, vendor pricelists, approval thresholds, and 3-way invoice matching.',
      },
      {
        title: 'Inventory Management',
        detail:
          'Configuring warehouses, locations, stock valuation methods, reordering rules, delivery orders, and goods receipt tracking.',
      },
      {
        title: 'GST-Related Configuration',
        detail:
          'Configuring Indian localization (`l10n_in`) tax groups, HSN/SAC mapping, and GST return/e-invoicing workflows, strictly subject to supported Odoo version/edition modules and applicable statutory requirements.',
      },
      {
        title: 'Invoicing & Payment Workflows',
        detail:
          'Streamlining automated invoice generation from sales/delivery milestones, vendor bill matching, and payment reconciliation.',
      },
      {
        title: 'Financial Reporting',
        detail:
          'Configuring Balance Sheet, Profit & Loss, Partner Ledger, Aged Receivables/Payables, and analytical cost-center reporting.',
      },
      {
        title: 'Data Migration',
        detail:
          'Structured cleansing, mapping, and import of product catalogs, contacts, opening stock quantities, and opening trial balances.',
      },
      {
        title: 'User Access & Permissions',
        detail:
          'Role-based access groups and record rules enforcing segregation of duties across sales, procurement, warehouse, and finance teams.',
      },
      {
        title: 'Custom Module Development',
        detail:
          'Designing tailored Odoo modules, custom QWeb/PDF reports, and business-specific validations where standard modules do not cover an exact operational need.',
      },
      {
        title: 'Third-Party API Integrations',
        detail:
          'Connecting Odoo with external payment gateways, e-commerce stores, shipping portals, or analytics tools via supported APIs.',
      },
      {
        title: 'Workflow Automation',
        detail:
          'Configuring automated server actions, scheduled reminders, approval alerts, and rule-based document transitions.',
      },
      {
        title: 'Odoo Training & Ongoing Support',
        detail:
          'Department-wise user training, SOP documentation, and post-go-live functional and accounting support.',
      },
    ],
    implementationPhases: [
      {
        phase: '01',
        title: 'Discovery & Fit-Gap Analysis',
        detail:
          'Map business processes against standard Odoo modules to clearly separate out-of-the-box setup from any justified customisation.',
      },
      {
        phase: '02',
        title: 'Core Configuration & Accounting Setup',
        detail:
          'Configure selected applications, Chart of Accounts, tax localization, user access rights, and document templates.',
      },
      {
        phase: '03',
        title: 'Customisations, APIs & Migration',
        detail:
          'Execute approved custom modules or third-party integrations, migrate verified master data, and run UAT testing.',
      },
      {
        phase: '04',
        title: 'Go-Live, Training & Support',
        detail:
          'Reconcile cut-over balances, train department users, and provide structured post-launch accounting and ERP support.',
      },
    ],
    faqs: [
      {
        question: 'Do we need custom development for every Odoo implementation?',
        answer:
          'No—and we generally advise against unnecessary customisation. Most SMEs achieve strong results by configuring standard Odoo workflows first, reserving custom modules or API integrations strictly for genuine operational gaps.',
      },
      {
        question: 'Does Odoo support Indian GST workflows?',
        answer:
          'Odoo provides an Indian accounting localization module (l10n_in) covering Indian GST tax structures and related reporting features. Exact capabilities depend on the Odoo edition (Community vs. Enterprise), version, and supported localization modules, which we evaluate upfront during discovery.',
      },
      {
        question: 'Are you an official Odoo partner?',
        answer:
          'No. Ashutosh Karn provides independent ERP consulting, accounting implementation, configuration, and customisation support. Odoo Enterprise subscriptions or hosting plans are contracted directly with Odoo S.A. or your chosen hosting provider.',
      },
    ],
    officialDocLabel: 'Odoo Official Documentation (odoo.com/documentation)',
    officialDocUrl: 'https://www.odoo.com/documentation/',
  },
];

export const ODOO_APPLICATIONS: OdooAppItem[] = [
  {
    name: 'Accounting',
    summary: 'Double-entry ledgers, journals, bank reconciliation, tax configuration, and financial statements.',
    iconKey: 'BookOpenCheck',
  },
  {
    name: 'Sales',
    summary: 'Quotations, sales orders, pricelists, approval workflows, and seamless order-to-invoice handoff.',
    iconKey: 'TrendingUp',
  },
  {
    name: 'Purchase',
    summary: 'RFQs, purchase orders, vendor pricelists, receipt verification, and 3-way vendor bill matching.',
    iconKey: 'ShoppingCart',
  },
  {
    name: 'Inventory',
    summary: 'Multi-warehouse tracking, stock moves, reordering rules, lot/serial control, and valuation sync.',
    iconKey: 'Boxes',
  },
  {
    name: 'CRM',
    summary: 'Lead pipelines, opportunity stages, activity scheduling, and direct conversion to Sales quotes.',
    iconKey: 'Users',
  },
  {
    name: 'Invoicing',
    summary: 'Automated GST-structured invoices, credit notes, payment terms, and customer follow-up tracking.',
    iconKey: 'ReceiptText',
  },
  {
    name: 'Expenses',
    summary: 'Employee expense claims, receipt uploads, manager approvals, and direct accounting posting.',
    iconKey: 'Wallet',
  },
  {
    name: 'Project Management',
    summary: 'Task stages, timesheets, billable milestones, and project-level cost and profitability tracking.',
    iconKey: 'FolderKanban',
  },
];

export const ODOO_SCOPE_TIERS: OdooScopeTier[] = [
  {
    tier: 'Tier 01',
    title: 'Standard Configuration',
    scopeSummary:
      'Uses native Odoo functionality without modifying source code—keeping upgrades simple and predictable.',
    examples: [
      'Module activation & company/fiscal configuration',
      'Chart of Accounts, journals & supported localization setup',
      'Sales, Purchase, Inventory & Invoicing workflow configuration',
      'User roles, access rights, data import & team training',
    ],
  },
  {
    tier: 'Tier 02',
    title: 'Custom Development',
    scopeSummary:
      'Scoped separately when specific industry workflows or custom reports cannot be achieved via standard settings.',
    examples: [
      'Custom Python/XML modules tailored to specific business rules',
      'Custom QWeb invoice, packing slip, or management PDF templates',
      'Specialized approval logic or custom computed reporting views',
      'Version-aware code documentation for maintainability',
    ],
  },
  {
    tier: 'Tier 03',
    title: 'Third-Party Integrations',
    scopeSummary:
      'Connects Odoo with external software systems using supported APIs, webhooks, or scheduled data pipelines.',
    examples: [
      'E-commerce storefront & order sync integrations',
      'Payment gateway settlement & reconciliation connectors',
      'External logistics, CRM, or BI dashboard data feeds',
      'Automated structured import/export bridges (CSV/Excel/JSON)',
    ],
  },
];

export const SOFTWARE_COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'best-suited-for',
    criterion: 'Best Suited For',
    tallyPrime:
      'Indian SMEs, traders, distributors, retailers, and manufacturers preferring established desktop-first accounting & inventory workflows.',
    zohoBooks:
      'Startups, service businesses, consultants, and cloud-first SMEs wanting accessible web/mobile accounting & Zoho suite connectivity.',
    odooErp:
      'Growing SMEs, distributors, manufacturers, and multi-department businesses needing unified ERP across Sales, Inventory, CRM & Accounting.',
  },
  {
    id: 'accounting',
    criterion: 'Accounting Functionality',
    tallyPrime:
      'Comprehensive double-entry bookkeeping, voucher management, cost centres, multi-currency, BRS, and statutory financial statements.',
    zohoBooks:
      'Cloud double-entry accounting, automated invoicing, bank feeds, recurring billing, expense tracking, and scheduled financial reports.',
    odooErp:
      'Integrated ERP accounting linked directly to Sales, Purchase, Inventory, Expenses & Projects with analytical accounting and journals.',
  },
  {
    id: 'gst',
    criterion: 'GST Capabilities',
    tallyPrime:
      'Native Indian GST features including GST invoicing, GSTR-1/3B/2B reconciliation workflows, e-invoicing, and e-way bill support.',
    zohoBooks:
      'India Edition supports GST-compliant invoicing, e-invoicing, e-way bills, GSTR return preparation/filing workflows, and TDS tracking.',
    odooErp:
      'Indian localization (l10n_in) supports GST tax configurations, HSN mapping, and related workflows, subject to Odoo edition & version.',
  },
  {
    id: 'inventory',
    criterion: 'Inventory Management',
    tallyPrime:
      'Strong built-in inventory: multi-godown tracking, batches, expiry dates, BOM/manufacturing journals, and stock valuation.',
    zohoBooks:
      'Basic item & stock tracking built in; deeper warehouse, multi-channel, and order fulfillment workflows connect via Zoho Inventory.',
    odooErp:
      'Advanced ERP Inventory module supporting multi-warehouse routing, barcode operations, reordering rules, lots/serials & manufacturing.',
  },
  {
    id: 'automation',
    criterion: 'Automation',
    tallyPrime:
      'Voucher automation, recurring templates, automated BRS matching, and custom automation via Tally Definition Language (TDL).',
    zohoBooks:
      'Native workflow rules, recurring invoices/bills, automated payment reminders, bank matching rules, and webhooks (plan-dependent).',
    odooErp:
      'Cross-departmental automated actions (e.g., Sales Order -> Delivery -> Invoice -> Journal Entry), scheduled actions & approval rules.',
  },
  {
    id: 'customisation',
    criterion: 'Customisation',
    tallyPrime:
      'Customisable invoice formats, reports, and extensions through Tally Definition Language (TDL) add-ons.',
    zohoBooks:
      'Custom fields, custom templates, Deluge custom functions, and workflow rules depending on subscription plan.',
    odooErp:
      'Highly extensible via Odoo Studio (Enterprise) and custom Python/XML module development across UI, logic, and reports.',
  },
  {
    id: 'integrations',
    criterion: 'Integration Capabilities',
    tallyPrime:
      'Supports XML/JSON data import-export, ODBC connectivity, and third-party connectors for external business tools.',
    zohoBooks:
      'Deep native integration with Zoho CRM, Inventory, Expense, Payroll & Analytics, plus REST APIs and payment gateway connectors.',
    odooErp:
      'Native integration across all Odoo apps plus XML-RPC / JSON-RPC / API integrations with external e-commerce, shipping, and BI systems.',
  },
  {
    id: 'scalability',
    criterion: 'Scalability',
    tallyPrime:
      'Scales well across single-user to multi-user LAN setups and multi-branch accounting with periodic data synchronization.',
    zohoBooks:
      'Scales cleanly for growing teams via tiered SaaS plans, multi-user roles, and modular Zoho Finance Plus ecosystem apps.',
    odooErp:
      'Scales from a few core modules to full multi-company, multi-warehouse enterprise ERP operations as complexity grows.',
  },
  {
    id: 'deployment',
    criterion: 'Deployment Options',
    tallyPrime:
      'On-premise Windows desktop/LAN installation, with remote browser view or hosted cloud access via TallyPrime on AWS / cloud servers.',
    zohoBooks:
      'Cloud SaaS hosted by Zoho Corporation, accessible via web browsers and official iOS/Android mobile apps.',
    odooErp:
      'Flexible: Odoo Online (managed SaaS), Odoo.sh (managed PaaS supporting custom modules), or On-Premise self-hosting.',
  },
];

export const AUTOMATION_SERVICES: AutomationServiceItem[] = [
  {
    number: '01',
    title: 'Accounting Workflow Automation',
    description:
      'Eliminate repetitive manual voucher entry, recurring billing delays, and approval bottlenecks using structured rules inside Zoho Books, Odoo, or Tally workflows.',
    deliverables: [
      'Recurring invoicing & automated receivable follow-up flows',
      'Standardised expense submission & approval routing',
      'Automated month-end closing checklists & exception alerts',
    ],
  },
  {
    number: '02',
    title: 'Excel & Accounting Software Integration',
    description:
      'Bridge operational spreadsheets—sales trackers, payroll sheets, and e-commerce settlement reports—directly into clean accounting upload templates.',
    deliverables: [
      'Structured Excel-to-Tally / Zoho Books / Odoo mapping templates',
      'Automated validation formulas flagging GSTIN, HSN & total errors before import',
      'Repeatable Power Query / workbook refresh pipelines for finance teams',
    ],
  },
  {
    number: '03',
    title: 'API Integration',
    description:
      'Connect accounting software and ERP platforms with payment gateways, billing portals, CRMs, or storefront systems where official APIs are supported.',
    deliverables: [
      'Webhook and REST / JSON-RPC API integration scoping & implementation',
      'Automated invoice, customer, and payment status synchronization',
      'Error logging and reconciliation controls so synced data stays auditable',
    ],
  },
  {
    number: '04',
    title: 'Data Import / Export Automation',
    description:
      'Streamline high-volume sales registers, purchase bills, marketplace settlements, and master updates without manual copy-paste risk.',
    deliverables: [
      'Bulk CSV / Excel / XML data transformation scripts & schemas',
      'Clean historical migration from legacy accounting software',
      'Scheduled reporting exports for management and external advisors',
    ],
  },
  {
    number: '05',
    title: 'Custom Financial Reports',
    description:
      'Go beyond rigid default printouts with management-ready P&L views, unit-margin breakdowns, cash flow trackers, and multi-period variance packs.',
    deliverables: [
      'Custom QWeb / ERP report layouts and branded invoice designs',
      'Automated monthly MIS packs linked to trial balance exports',
      'Branch, project, or product-line profitability dashboards',
    ],
  },
  {
    number: '06',
    title: 'Automated Reconciliation Workflows',
    description:
      'Accelerate high-volume matching across bank statements, payment gateway payouts, GSTR-2B vs. purchase registers, and customer/vendor ledgers.',
    deliverables: [
      'Automated GSTR-2B vs. Purchase Register exception sheets',
      'Payment gateway gross-to-net fee & GST settlement reconciliation models',
      'Structured bank rule setup and monthly BRS tracking',
    ],
  },
  {
    number: '07',
    title: 'Odoo Customisation & Module Development',
    description:
      'Targeted functional customisations and bespoke Odoo modules built cleanly where standard Odoo features do not cover a validated business requirement (where technically supported by deployment tier).',
    deliverables: [
      'Custom fields, document layouts, and workflow automation rules',
      'Bespoke Python/XML Odoo modules for Odoo.sh or self-hosted deployments',
      'Documentation and handover aligned with your accounting controls',
    ],
  },
];

export function getErpPlatformBySlug(slug: string): ErpPlatformData | undefined {
  return ERP_PLATFORMS.find((p) => p.slug === slug);
}
