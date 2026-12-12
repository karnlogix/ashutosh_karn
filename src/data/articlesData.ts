export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface OfficialReference {
  label: string;
  url: string;
}

export interface ResourceArticle {
  slug: string;
  title: string;
  category: 'GST' | 'Income Tax' | 'TDS' | 'Bookkeeping & MIS' | 'Business Compliance';
  author: string;
  publishedDate: string;
  lastReviewed: string;
  applicablePeriod: string;
  readingTime: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  sections: ArticleSection[];
  officialReferences: OfficialReference[];
  relatedSlugs: string[];
  ctaServiceSlug: string;
  ctaHeading: string;
  ctaDescription: string;
}

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'gst-registration-complete-guide-small-businesses',
    title: 'GST Registration: Complete Guide for Small Businesses',
    category: 'GST',
    author: 'Ashutosh Karn',
    publishedDate: '12 May 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'CGST Act, 2017 (verify latest CBIC notifications before filing)',
    readingTime: '6 min read',
    excerpt:
      'Understand statutory turnover thresholds, mandatory registration triggers, document checklists, and step-by-step GST REG-01 registration on the Indian GST portal.',
    seoTitle: 'GST Registration Guide for Small Businesses in India | Ashutosh Karn',
    seoDescription:
      'Complete guide to GST registration in India: turnover thresholds, mandatory cases under Section 24, required documents, and step-by-step REG-01 process.',
    sections: [
      {
        id: 'who-needs-gst',
        heading: 'When Is GST Registration Mandatory?',
        paragraphs: [
          'Under the Central Goods and Services Tax (CGST) Act, 2017, registration is generally required once aggregate annual turnover exceeds prescribed state-specific thresholds, or immediately when a business falls under mandatory categories in Section 24.',
          'Aggregate turnover is computed on a PAN-India basis across all branches and includes taxable supplies, exempt supplies, and exports—excluding inward supplies on which tax is payable under Reverse Charge Mechanism (RCM).',
        ],
        table: {
          headers: ['Supply Category', 'Normal Category States', 'Specified Special Category States'],
          rows: [
            ['Exclusive supply of goods (subject to conditions)', '₹40 lakh', '₹20 lakh / ₹10 lakh (state-specific)'],
            ['Services or mixed supply of goods & services', '₹20 lakh', '₹10 lakh (e.g., Manipur, Mizoram, Nagaland, Tripura)'],
            ['Inter-state taxable supply of goods', 'Mandatory regardless of turnover', 'Mandatory regardless of turnover'],
            ['E-commerce operators / specified online sellers', 'Subject to Sec 24 & CBIC notifications', 'Subject to Sec 24 & CBIC notifications'],
          ],
        },
      },
      {
        id: 'documents-required',
        heading: 'Documents Required for GST REG-01',
        paragraphs: [
          'Incomplete address documentation is the single most common reason for GST registration clarification notices (Form GST REG-03). Preparing verified, legible scans upfront significantly shortens approval timelines.',
        ],
        bullets: [
          'PAN and Aadhaar of proprietor, partners, or authorized directors',
          'Constitution proof: Partnership Deed, LLP Certificate of Incorporation, or Company COI & MOA/AOA',
          'Principal place of business proof: Recent electricity/property tax bill plus Rent Agreement and owner NOC (if rented or shared)',
          'Passport-size photograph of promoter/authorized signatory',
          'Bank account proof (cancelled cheque or first page of bank statement—can also be furnished post-grant within the prescribed portal window)',
        ],
      },
      {
        id: 'registration-steps',
        heading: 'Step-by-Step Filing Process on gst.gov.in',
        paragraphs: [
          'Registration is completed online on the official Goods and Services Tax portal without any government registration fee. Aadhaar authentication or biometric verification (where flagged by the portal risk framework) is essential to receive the Application Reference Number (ARN) smoothly.',
        ],
        bullets: [
          'Step 1: Generate Temporary Reference Number (TRN) using PAN, mobile number, and email OTP in Part A of Form GST REG-01.',
          'Step 2: Complete Part B with business details, promoter details, HSN/SAC codes, and principal place of business coordinates.',
          'Step 3: Complete Aadhaar authentication via the verification link sent to registered contact details (or visit a GST Suvidha Kendra if biometric verification is prompted).',
          'Step 4: Track the ARN status and respond promptly within 7 working days if the officer issues a Form GST REG-03 clarification notice.',
        ],
      },
      {
        id: 'post-registration',
        heading: 'Immediate Compliance After Receiving GSTIN',
        paragraphs: [
          'Once your 15-digit GSTIN is allotted, compliance begins immediately—even in months with zero sales (Nil returns must still be filed to avoid daily late fees). Ensure your invoice format includes GSTIN, sequential invoice numbers, HSN/SAC codes, and applicable CGST/SGST or IGST tax breakup.',
        ],
      },
    ],
    officialReferences: [
      { label: 'Official GST Portal (gst.gov.in)', url: 'https://www.gst.gov.in/' },
      { label: 'Central Board of Indirect Taxes and Customs (cbic.gov.in)', url: 'https://www.cbic.gov.in/' },
    ],
    relatedSlugs: ['gstr-1-vs-gstr-3b-key-differences', 'input-tax-credit-reconciliation-gstr-2b', 'monthly-compliance-checklist-startups-india'],
    ctaServiceSlug: 'gst-services',
    ctaHeading: 'Need Assistance With GST Registration or Monthly Returns?',
    ctaDescription: 'We help verify address proofs, prepare Form GST REG-01 accurately, and set up your post-registration compliance calendar.',
  },
  {
    slug: 'gstr-1-vs-gstr-3b-key-differences',
    title: 'GSTR-1 vs GSTR-3B: Key Differences Explained',
    category: 'GST',
    author: 'Ashutosh Karn',
    publishedDate: '18 May 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'CGST Rules, 2017 (subject to GST Council notifications)',
    readingTime: '5 min read',
    excerpt:
      'A practical comparison of GSTR-1 and GSTR-3B covering purpose, due dates, auto-population links, and why discrepancies trigger automated portal notices.',
    seoTitle: 'GSTR-1 vs GSTR-3B: Complete Comparison for Indian Businesses',
    seoDescription:
      'Learn the exact differences between GSTR-1 and GSTR-3B under Indian GST, standard due dates, QRMP rules, and how to prevent DRC-01B mismatch notices.',
    sections: [
      {
        id: 'core-purpose',
        heading: 'Core Purpose of Each Return',
        paragraphs: [
          'Regular GST taxpayers file two primary returns for every period: GSTR-1 and GSTR-3B. While both report sales made during the period, they serve fundamentally different statutory purposes in the GST ecosystem.',
          'GSTR-1 is an invoice-level statement of outward supplies. No tax is paid directly through GSTR-1; instead, it flows into your customers’ GSTR-2B so they can claim Input Tax Credit. GSTR-3B is a summary return where you report total sales, declare Reverse Charge liabilities, claim eligible Input Tax Credit, and actually discharge net tax payable.',
        ],
      },
      {
        id: 'side-by-side-comparison',
        heading: 'Side-by-Side Comparison Table',
        paragraphs: [
          'Keeping GSTR-1 and GSTR-3B aligned before submitting either return is essential because the GST portal automatically cross-checks declared liabilities between both statements.',
        ],
        table: {
          headers: ['Parameter', 'GSTR-1', 'GSTR-3B'],
          rows: [
            ['Nature of Return', 'Detailed statement of outward supplies (sales)', 'Consolidated summary return & tax payment'],
            ['Monthly Due Date', '11th of the following month', '20th of the following month'],
            ['QRMP Quarterly Due Date', '13th of month following quarter (IFF optional monthly)', '22nd or 24th of month following quarter (state-wise)'],
            ['Input Tax Credit (ITC)', 'Not reported in GSTR-1', 'Eligible ITC claimed based on GSTR-2B & books'],
            ['Tax Payment', 'No payment made in GSTR-1', 'Net tax paid via Electronic Cash / Credit Ledger'],
          ],
        },
      },
      {
        id: 'why-reconciliation-matters',
        heading: 'Why Mismatches Trigger Automated Intimations',
        paragraphs: [
          'Under Rule 88C of the CGST Rules, if the output tax liability reported in GSTR-1 exceeds the tax paid in GSTR-3B beyond the notified tolerance limit, the portal issues an automated Form GST DRC-01B intimation requiring explanation or differential payment.',
          'Furthermore, GSTR-1 data auto-populates Table 3.1 of GSTR-3B. Reconciling your accounting sales register against GSTR-1 before the 11th prevents downstream errors in GSTR-3B and protects customer relationships.',
        ],
      },
    ],
    officialReferences: [
      { label: 'GST Portal Return Filing Help (gst.gov.in)', url: 'https://www.gst.gov.in/' },
      { label: 'CBIC GST Acts & Rules (cbic-gst.gov.in)', url: 'https://cbic-gst.gov.in/' },
    ],
    relatedSlugs: ['input-tax-credit-reconciliation-gstr-2b', 'gst-registration-complete-guide-small-businesses', 'monthly-compliance-checklist-startups-india'],
    ctaServiceSlug: 'gst-services',
    ctaHeading: 'Keep Your GSTR-1, GSTR-2B & GSTR-3B Consistently Aligned',
    ctaDescription: 'Get structured monthly GST preparation and reconciliation support ahead of statutory due dates.',
  },
  {
    slug: 'how-to-file-itr-in-india-step-by-step',
    title: 'How to File ITR in India: A Practical Step-by-Step Checklist',
    category: 'Income Tax',
    author: 'Ashutosh Karn',
    publishedDate: '25 May 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'Income-tax Act provisions (verify active Assessment Year utilities on incometax.gov.in)',
    readingTime: '7 min read',
    excerpt:
      'From selecting the correct ITR form and checking AIS/Form 26AS to comparing tax regimes and completing e-verification within 30 days.',
    seoTitle: 'How to File ITR in India: Step-by-Step Guide & Document Checklist',
    seoDescription:
      'Step-by-step checklist for filing Income Tax Returns in India: choosing ITR-1 to ITR-4, reconciling Form 16 & AIS, computing tax, and completing e-verification.',
    sections: [
      {
        id: 'choose-right-itr-form',
        heading: '1. Identify the Correct ITR Form',
        paragraphs: [
          'Selecting the wrong ITR form can render a return defective under Section 139(9). Always match your exact income streams—including capital gains, foreign assets, or directorships—against the active Assessment Year form eligibility rules notified by CBDT.',
        ],
        table: {
          headers: ['ITR Form', 'Typical Applicability (Verify Annual CBDT Rules)'],
          rows: [
            ['ITR-1 (Sahaj)', 'Resident individuals with salary, one house property, other sources (interest), total income up to notified limit (check annual capital gains eligibility rules)'],
            ['ITR-2', 'Individuals/HUFs not having business/profession income (e.g., capital gains, multiple properties, foreign income/assets, directorship)'],
            ['ITR-3', 'Individuals/HUFs having income from proprietary business or profession maintaining books of accounts'],
            ['ITR-4 (Sugam)', 'Eligible resident individuals, HUFs, and firms (other than LLP) opting for presumptive taxation (Sec 44AD / 44ADA / 44AE) within notified limits'],
          ],
        },
      },
      {
        id: 'reconcile-ais-26as',
        heading: '2. Reconcile Form 16, Form 26AS, and AIS',
        paragraphs: [
          'Before entering numbers into the return utility, log in to the official Income Tax e-Filing portal (incometax.gov.in) and download your Form 26AS, Annual Information Statement (AIS), and Taxpayer Information Summary (TIS).',
          'Cross-check salary TDS, savings bank and fixed deposit interest, dividends, mutual fund redemptions, and equity sale proceeds. Leaving out interest or dividend entries reflected in AIS frequently leads to automated Section 143(1) intimations.',
        ],
      },
      {
        id: 'compute-and-verify',
        heading: '3. Compute Tax, Pay Self-Assessment Tax & E-Verify',
        paragraphs: [
          'Compare total tax payable under both the New Tax Regime and the Old Tax Regime (where eligible) before submitting. If additional tax is payable after adjusting TDS and advance tax, pay Self-Assessment Tax using the e-Pay Tax facility and enter the BSR code and Challan Serial Number in the return.',
          'Crucially, submitting the return is not the final step: you must complete e-verification (via Aadhaar OTP, net banking, or EVC) within 30 days of filing, failing which the return may be treated as invalid.',
        ],
      },
    ],
    officialReferences: [
      { label: 'Income Tax e-Filing Portal (incometax.gov.in)', url: 'https://www.incometax.gov.in/' },
      { label: 'Income Tax India Tutorials & Acts (incometaxindia.gov.in)', url: 'https://incometaxindia.gov.in/' },
    ],
    relatedSlugs: ['old-tax-regime-vs-new-tax-regime-india', 'tds-return-filing-guide-india', 'common-bookkeeping-mistakes-small-businesses'],
    ctaServiceSlug: 'income-tax-services',
    ctaHeading: 'Want Accurate ITR Preparation Without AIS Mismatches?',
    ctaDescription: 'Share your Form 16 and income overview for structured computation, regime comparison, and filing assistance.',
  },
  {
    slug: 'old-tax-regime-vs-new-tax-regime-india',
    title: 'Old Tax Regime vs New Tax Regime: How to Decide Objectively',
    category: 'Income Tax',
    author: 'Ashutosh Karn',
    publishedDate: '02 June 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'Check prevailing Union Budget Finance Act slabs for your Assessment Year',
    readingTime: '6 min read',
    excerpt:
      'Learn the structural differences between the default New Tax Regime (Section 115BAC) and the Old Tax Regime, break-even deduction logic, and switching rules.',
    seoTitle: 'Old Tax Regime vs New Tax Regime in India: Objective Comparison',
    seoDescription:
      'Compare Old vs New Tax Regime in India: default rules, major deductions allowed, switching restrictions for business income, and how to calculate your break-even point.',
    sections: [
      {
        id: 'structural-difference',
        heading: 'Core Structural Difference Between Both Regimes',
        paragraphs: [
          'The New Tax Regime under Section 115BAC is the default regime for individuals and HUFs. It offers wider, lower slab rates and an enhanced standard deduction for salaried taxpayers, while removing most traditional Chapter VI-A exemptions and deductions.',
          'The Old Tax Regime retains higher slab rates but permits eligible deductions such as House Rent Allowance (HRA), Leave Travel Allowance (LTA), Section 80C investments, Section 80D health insurance, and Section 24(b) self-occupied home loan interest.',
        ],
        table: {
          headers: ['Feature', 'New Tax Regime (Default)', 'Old Tax Regime (Opt-In)'],
          rows: [
            ['Default Status', 'Default regime unless opted out', 'Requires explicit opt-out selection within due date'],
            ['Standard Deduction (Salaried)', 'Available (verify prevailing Budget limit)', 'Available (₹50,000 historically)'],
            ['HRA, 80C, 80D, 24(b) Self-Occupied', 'Not available', 'Available with valid documentary proofs'],
            ['Employer NPS Contribution (80CCD(2))', 'Available (subject to statutory cap)', 'Available (subject to statutory cap)'],
            ['Documentation Burden', 'Minimal deduction proofs required', 'Requires maintaining receipts & certificates'],
          ],
        },
      },
      {
        id: 'switching-rules',
        heading: 'Important Switching Rules for Salaried vs Business Taxpayers',
        paragraphs: [
          'Taxpayers with no business or professional income (ITR-1 / ITR-2) can compare both regimes each year and choose the lower-tax option when filing their return on or before the original due date.',
          'Taxpayers having business or professional income (ITR-3 / ITR-4) face stricter statutory rules: opting out of the New Tax Regime requires filing Form 10-IEA before the due date, and once opted back into the New Regime in a later year, re-opting for the Old Regime is generally restricted unless business income ceases.',
        ],
      },
      {
        id: 'how-to-evaluate',
        heading: 'Always Run a Side-by-Side Calculation',
        paragraphs: [
          'Because tax slabs, Section 87A rebate thresholds, and standard deductions are periodically updated in Union Budgets, rules of thumb quickly become outdated. Always run an exact side-by-side computation using the Finance Act rates applicable to your specific Financial Year before selecting a regime.',
        ],
      },
    ],
    officialReferences: [
      { label: 'Income Tax Department Tax Calculators (incometaxindia.gov.in)', url: 'https://incometaxindia.gov.in/' },
      { label: 'Income Tax e-Filing Portal (incometax.gov.in)', url: 'https://www.incometax.gov.in/' },
    ],
    relatedSlugs: ['how-to-file-itr-in-india-step-by-step', 'tds-return-filing-guide-india', 'monthly-compliance-checklist-startups-india'],
    ctaServiceSlug: 'income-tax-services',
    ctaHeading: 'Unsure Which Tax Regime Works Better for Your Income?',
    ctaDescription: 'We prepare a clear side-by-side computation comparing both regimes using your verified income and eligible proofs.',
  },
  {
    slug: 'tds-return-filing-guide-india',
    title: 'TDS Return Filing Guide for Businesses & Startups',
    category: 'TDS',
    author: 'Ashutosh Karn',
    publishedDate: '10 June 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'Income-tax Act TDS provisions & TRACES guidelines',
    readingTime: '6 min read',
    excerpt:
      'A clear overview of Form 24Q, Form 26Q, and Form 27Q, monthly deposit timelines, late fee rules under Section 234E, and avoiding TRACES defaults.',
    seoTitle: 'TDS Return Filing Guide in India: Form 24Q, 26Q & 27Q | Ashutosh Karn',
    seoDescription:
      'Practical guide to Indian TDS compliance: deposit due dates, quarterly return forms (24Q, 26Q, 27Q), Section 234E late fees, and TRACES Form 16/16A.',
    sections: [
      {
        id: 'tds-forms-overview',
        heading: 'Understanding Core Quarterly TDS Return Forms',
        paragraphs: [
          'Entities holding a Tax Deduction and Collection Account Number (TAN) must deduct TDS at applicable rates when crediting or paying specified expenses, deposit the tax monthly, and report deductee-wise details quarterly.',
        ],
        table: {
          headers: ['Form', 'Covers', 'Standard Quarterly Deadlines'],
          rows: [
            ['Form 24Q', 'TDS deducted on salaries paid to employees', 'Q1: 31 Jul · Q2: 31 Oct · Q3: 31 Jan · Q4: 31 May'],
            ['Form 26Q', 'TDS on non-salary domestic payments (194C, 194J, 194I, 194H, etc.)', 'Q1: 31 Jul · Q2: 31 Oct · Q3: 31 Jan · Q4: 31 May'],
            ['Form 27Q', 'TDS on payments (other than salary) to non-residents', 'Q1: 31 Jul · Q2: 31 Oct · Q3: 31 Jan · Q4: 31 May'],
          ],
        },
      },
      {
        id: 'deposit-timelines-and-interest',
        heading: 'Monthly Deposit Deadlines & Late Consequences',
        paragraphs: [
          'For non-government deductors, TDS deducted in a calendar month must generally be deposited by the 7th of the following month (with 30 April allowed for deductions made in March).',
          'Missing deadlines carries compounding costs: interest under Section 201(1A) applies for late deduction (1% per month or part thereof) or late deposit (1.5% per month or part thereof), while late filing of quarterly returns attracts a mandatory fee of ₹200 per day under Section 234E (capped at the TDS amount).',
        ],
      },
      {
        id: 'preventing-traces-defaults',
        heading: 'Practical Controls to Prevent TRACES Default Notices',
        paragraphs: [
          'Most TRACES notices arise from avoidable data-entry issues rather than complex legal disputes. Implementing three simple monthly checks keeps filings clean:',
        ],
        bullets: [
          'Verify deductee PAN validity and operative status before booking payments to avoid higher-rate short deduction defaults.',
          'Double-check section codes and assessment years on Challan 281 before making e-Pay Tax deposits.',
          'Download Form 16 / Form 16A directly from TRACES after return processing so employees and vendors receive verified credits in their Form 26AS.',
        ],
      },
    ],
    officialReferences: [
      { label: 'TRACES Portal (tdscpc.gov.in)', url: 'https://www.tdscpc.gov.in/' },
      { label: 'Income Tax e-Filing Portal (incometax.gov.in)', url: 'https://www.incometax.gov.in/' },
    ],
    relatedSlugs: ['monthly-compliance-checklist-startups-india', 'how-to-file-itr-in-india-step-by-step', 'common-bookkeeping-mistakes-small-businesses'],
    ctaServiceSlug: 'tds-services',
    ctaHeading: 'Need Dependable Monthly & Quarterly TDS Support?',
    ctaDescription: 'We assist with monthly TDS computations, challan matching, Form 24Q/26Q/27Q preparation, and TRACES certificates.',
  },
  {
    slug: 'common-bookkeeping-mistakes-small-businesses',
    title: 'Common Bookkeeping Mistakes Small Businesses Should Avoid',
    category: 'Bookkeeping & MIS',
    author: 'Ashutosh Karn',
    publishedDate: '17 June 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'General Indian Accounting & Tax Record-Keeping Best Practices',
    readingTime: '5 min read',
    excerpt:
      'Seven recurring accounting gaps—from mixing personal and business banking to ignoring monthly reconciliations—and how structured processes eliminate year-end chaos.',
    seoTitle: 'Common Bookkeeping Mistakes Small Businesses Make in India',
    seoDescription:
      'Avoid the 7 most expensive bookkeeping mistakes in Indian SMEs and startups: commingled expenses, delayed BRS, GST mismatches, and uncategorized suspense entries.',
    sections: [
      {
        id: 'mixing-personal-business',
        heading: '1. Mixing Personal and Business Bank Transactions',
        paragraphs: [
          'Using a single bank account or card for both household expenses and business operations blurs actual profitability, complicates tax deductibility reviews, and turns year-end reconciliation into guesswork. Maintaining a dedicated business current account from day one dramatically simplifies bookkeeping.',
        ],
      },
      {
        id: 'skipping-monthly-reconciliation',
        heading: '2. Leaving Bank & Payment Gateway Reconciliations Until Year-End',
        paragraphs: [
          'When bank statements, UPI settlements, and Razorpay/Stripe payouts are only reconciled once a year before tax filing, duplicate invoices, missing vendor bills, and unrecorded gateway fees go unnoticed for months.',
        ],
      },
      {
        id: 'other-frequent-gaps',
        heading: '3. Five Other Everyday Ledger Errors',
        paragraphs: [
          'Beyond banking discipline, small businesses routinely lose clarity through preventable operational habits:',
        ],
        bullets: [
          'Booking expenses purely on bank payment dates without recording underlying vendor invoices, which breaks GST Input Tax Credit tracking.',
          'Parking unclear transactions inside a "Suspense Account" and never resolving them before quarter-end.',
          'Treating capital asset purchases (laptops, office equipment, machinery) as routine repairs instead of capitalizing them for proper depreciation.',
          'Failing to match sales books against monthly GSTR-1 filings, creating year-end turnover differences.',
          'Not maintaining digital copies of bills and rent/vendor contracts, risking disallowances during verification.',
        ],
      },
      {
        id: 'building-clean-routine',
        heading: 'A Simple Monthly Close Routine Fixes Most Problems',
        paragraphs: [
          'Closing books by the 10th of each month—recording all bills, completing bank reconciliation, reviewing aged debtors/creditors, and matching GST/TDS ledgers—keeps your business continuously informed and ready for statutory filings.',
        ],
      },
    ],
    officialReferences: [
      { label: 'Ministry of Corporate Affairs (mca.gov.in)', url: 'https://www.mca.gov.in/' },
      { label: 'Income Tax Books of Account Provisions (incometaxindia.gov.in)', url: 'https://incometaxindia.gov.in/' },
    ],
    relatedSlugs: ['importance-of-bank-reconciliation-businesses', 'monthly-compliance-checklist-startups-india', 'input-tax-credit-reconciliation-gstr-2b'],
    ctaServiceSlug: 'accounting-bookkeeping',
    ctaHeading: 'Ready for Clean, Reconciled Monthly Books?',
    ctaDescription: 'Explore structured monthly bookkeeping designed for startups, consultants, and Indian SMEs.',
  },
  {
    slug: 'input-tax-credit-reconciliation-gstr-2b',
    title: 'Input Tax Credit (ITC) Reconciliation: Protecting Working Capital Under GST',
    category: 'GST',
    author: 'Ashutosh Karn',
    publishedDate: '24 June 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'Section 16 of CGST Act, 2017 & Rule 36(4)',
    readingTime: '6 min read',
    excerpt:
      'Why monthly purchase register vs. GSTR-2B reconciliation is critical to avoid ITC reversals, interest exposure, and working capital blockage.',
    seoTitle: 'Input Tax Credit (ITC) Reconciliation Guide: GSTR-2B vs Books',
    seoDescription:
      'Learn how to reconcile your purchase register with GSTR-2B under Indian GST, handle missing vendor invoices, check blocked credits under Section 17(5), and avoid DRC-01C.',
    sections: [
      {
        id: 'why-gstr2b-governs',
        heading: 'Why GSTR-2B Governs Monthly ITC Claims',
        paragraphs: [
          'Under Section 16(2)(aa) of the CGST Act and Rule 36(4), a business can generally claim Input Tax Credit in GSTR-3B only for invoices and debit notes that have been furnished by suppliers in their GSTR-1/IFF and communicated in the recipient’s static auto-drafted GSTR-2B statement.',
          'Claiming ITC based solely on your accounting purchase register without checking GSTR-2B can trigger automated portal intimations (Form GST DRC-01C), requiring reversal with applicable interest.',
        ],
      },
      {
        id: 'four-reconciliation-buckets',
        heading: 'Categorizing Monthly Reconciliation Results',
        paragraphs: [
          'After GSTR-2B is generated (typically on the 14th of the following month), matching it against your purchase register sorts invoices into four actionable buckets:',
        ],
        bullets: [
          'Exact Matches: Invoice number, date, GSTIN, taxable value, and tax split align across both books and GSTR-2B—ready for eligibility verification.',
          'Value / Tax Mismatches: Minor rounding differences versus substantive taxable value discrepancies requiring vendor credit/debit notes or amendments.',
          'In Books, Missing in GSTR-2B: Supplier has not filed GSTR-1 yet, filed under the wrong GSTIN, or is on QRMP—defer ITC claim and follow up immediately.',
          'In GSTR-2B, Missing in Books: Unrecorded vendor bills, duplicate entries, or personal/ineligible expenses—verify before claiming.',
        ],
      },
      {
        id: 'blocked-credits-and-180-day-rule',
        heading: 'Beyond Matching: Section 17(5) & 180-Day Payment Rule',
        paragraphs: [
          'Even when an invoice appears cleanly in GSTR-2B, ITC is not automatically claimable. Businesses must exclude blocked credits under Section 17(5) (such as specified motor vehicles, food/beverages, club memberships, or personal consumption) and monitor the 180-day supplier payment rule under Section 16(2).',
        ],
      },
    ],
    officialReferences: [
      { label: 'Official GST Portal — GSTR-2B Advisory (gst.gov.in)', url: 'https://www.gst.gov.in/' },
      { label: 'CBIC CGST Act & Rules (cbic-gst.gov.in)', url: 'https://cbic-gst.gov.in/' },
    ],
    relatedSlugs: ['gstr-1-vs-gstr-3b-key-differences', 'gst-registration-complete-guide-small-businesses', 'common-bookkeeping-mistakes-small-businesses'],
    ctaServiceSlug: 'gst-services',
    ctaHeading: 'Need Monthly GSTR-2B Reconciliation & Vendor Follow-up Trackers?',
    ctaDescription: 'We run invoice-level purchase register vs. GSTR-2B matching every month before your GSTR-3B is finalized.',
  },
  {
    slug: 'monthly-compliance-checklist-startups-india',
    title: 'Monthly Compliance Checklist for Startups in India',
    category: 'Business Compliance',
    author: 'Ashutosh Karn',
    publishedDate: '04 July 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'Standard Statutory Calendar (confirm entity-specific applicability & portal extensions)',
    readingTime: '5 min read',
    excerpt:
      'A clean month-by-month operational checklist covering TDS deposits, GST filings, PF/ESIC (where applicable), bookkeeping close, and management MIS for Indian startups.',
    seoTitle: 'Monthly Compliance Checklist for Startups in India | Ashutosh Karn',
    seoDescription:
      'Practical monthly tax, GST, TDS, bookkeeping, and MIS compliance calendar for Indian startups, LLPs, and early-stage businesses.',
    sections: [
      {
        id: 'monthly-statutory-dates',
        heading: 'Core Monthly Statutory Milestones',
        paragraphs: [
          'Startups often accumulate avoidable late fees simply because compliance deadlines are tracked mentally instead of inside a recurring monthly calendar. Below is a standard baseline cadence (actual applicability depends on registrations, employee headcount, and scheme selection):',
        ],
        table: {
          headers: ['Typical Due Date', 'Compliance Activity', 'Applies To'],
          rows: [
            ['7th of next month', 'Deposit of TDS / TCS deducted in prior month', 'Entities holding TAN & deducting TDS'],
            ['11th of next month', 'GSTR-1 (monthly filers) / IFF by 13th (QRMP optional)', 'Regular GST-registered businesses'],
            ['15th of next month', 'EPF & ESIC monthly challan payment & return (where applicable)', 'Entities meeting statutory headcount / registration rules'],
            ['20th of next month', 'GSTR-3B return & net GST payment (22nd/24th quarterly for QRMP)', 'GST-registered businesses'],
            ['25th of next month', 'GST PMT-06 monthly tax payment (Months 1 & 2 of quarter)', 'QRMP scheme taxpayers'],
          ],
        },
      },
      {
        id: 'internal-finance-cadence',
        heading: 'Internal Bookkeeping & MIS Hygiene Every Month',
        paragraphs: [
          'Pairing statutory filings with three internal finance routines keeps startups continuously audit-ready and gives founders reliable runway visibility:',
        ],
        bullets: [
          'By the 5th: Upload all bank statements, credit card statements, vendor bills, and payroll sheets to a shared monthly folder.',
          'By the 10th: Complete bank reconciliation (BRS), review accounts receivable aging, and reconcile sales registers ahead of GSTR-1.',
          'By the 18th: Review GSTR-2B ITC exceptions and finalize monthly P&L, cash burn, and variance MIS pack.',
        ],
      },
      {
        id: 'quarterly-annual-watch',
        heading: 'Don’t Overlook Quarterly & Annual Milestones',
        paragraphs: [
          'Alongside monthly tasks, schedule quarterly TDS returns (24Q/26Q), Advance Tax instalments (15 Jun, 15 Sep, 15 Dec, 15 Mar), DIR-3 KYC for directors/designated partners, and annual MCA/ROC or LLP filings well in advance.',
        ],
      },
    ],
    officialReferences: [
      { label: 'Income Tax Calendar (incometaxindia.gov.in)', url: 'https://incometaxindia.gov.in/' },
      { label: 'GST Portal (gst.gov.in)', url: 'https://www.gst.gov.in/' },
      { label: 'Ministry of Corporate Affairs (mca.gov.in)', url: 'https://www.mca.gov.in/' },
    ],
    relatedSlugs: ['llp-annual-compliance-india-form-8-form-11', 'tds-return-filing-guide-india', 'importance-of-bank-reconciliation-businesses'],
    ctaServiceSlug: 'business-compliance',
    ctaHeading: 'Want a Tailored Compliance Calendar for Your Startup?',
    ctaDescription: 'We combine monthly bookkeeping, GST/TDS tracking, and proactive due-date coordination so founders stay focused on execution.',
  },
  {
    slug: 'llp-annual-compliance-india-form-8-form-11',
    title: 'LLP Annual Compliance in India: Form 11, Form 8 & Tax Filings',
    category: 'Business Compliance',
    author: 'Ashutosh Karn',
    publishedDate: '14 July 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'Limited Liability Partnership Act, 2008 & MCA V3 Portal',
    readingTime: '6 min read',
    excerpt:
      'Essential annual MCA and income tax obligations for Indian LLPs, key due dates, audit thresholds, and why nil-activity LLPs must still file on time.',
    seoTitle: 'LLP Annual Compliance Guide in India: Form 11, Form 8 & ITR',
    seoDescription:
      'Complete guide to LLP annual compliance in India: MCA Form 11, Form 8, DIR-3 KYC, ITR-5 deadlines, statutory audit thresholds, and late fee risks.',
    sections: [
      {
        id: 'mandatory-llp-filings',
        heading: 'Core Annual Filings for Every Registered LLP',
        paragraphs: [
          'A Limited Liability Partnership enjoys lighter governance than a Private Limited company, yet annual MCA and Income Tax filings remain mandatory every financial year—even if the LLP had zero revenue or no operational activity.',
        ],
        table: {
          headers: ['Filing / Form', 'Statutory Purpose', 'Standard Annual Due Date'],
          rows: [
            ['Form 11 (MCA)', 'Annual Return summarizing partners, contributions, and management details', '30 May (within 60 days of FY close)'],
            ['Form 8 (MCA)', 'Statement of Account & Solvency declaring assets, liabilities & solvency', '30 October (within 30 days after 6 months of FY close)'],
            ['DIR-3 KYC / Web KYC', 'Annual KYC verification for all Designated Partners holding DPIN/DIN', '30 September (verify current MCA circulars)'],
            ['ITR-5 (Income Tax)', 'Annual Income Tax Return of the LLP', '31 July (non-audit) or 31 October (audit cases)'],
          ],
        },
      },
      {
        id: 'llp-audit-thresholds',
        heading: 'When Does an LLP Require a Statutory Audit?',
        paragraphs: [
          'Under the LLP Rules, 2009, an LLP must have its accounts audited by an independent practicing Chartered Accountant if its annual turnover exceeds ₹40 lakh OR its total partner capital contribution exceeds ₹25 lakh in a financial year.',
          'Separately, Income Tax audit applicability under Section 44AB should also be checked annually based on turnover and cash-transaction criteria.',
        ],
      },
      {
        id: 'late-fee-impact',
        heading: 'Why Timely Bookkeeping Prevents Heavy MCA Additional Fees',
        paragraphs: [
          'Delayed filing of LLP Form 8 or Form 11 attracts a daily additional fee of ₹100 per day per form under MCA rules—with no upper cap—which can rapidly exceed the normal compliance cost for a small firm. Finalizing books of accounts promptly after 31 March keeps all three milestones (Form 11, ITR-5, and Form 8) calm and predictable.',
        ],
      },
    ],
    officialReferences: [
      { label: 'Ministry of Corporate Affairs — LLP Services (mca.gov.in)', url: 'https://www.mca.gov.in/' },
      { label: 'Income Tax e-Filing Portal (incometax.gov.in)', url: 'https://www.incometax.gov.in/' },
    ],
    relatedSlugs: ['monthly-compliance-checklist-startups-india', 'importance-of-bank-reconciliation-businesses', 'common-bookkeeping-mistakes-small-businesses'],
    ctaServiceSlug: 'business-compliance',
    ctaHeading: 'Need Organized Annual Documentation for Your LLP?',
    ctaDescription: 'We maintain clean LLP books, prepare financial schedules for Form 8 & Form 11, and coordinate statutory certifications where mandated.',
  },
  {
    slug: 'importance-of-bank-reconciliation-businesses',
    title: 'The Importance of Monthly Bank Reconciliation for Growing Businesses',
    category: 'Bookkeeping & MIS',
    author: 'Ashutosh Karn',
    publishedDate: '22 July 2026',
    lastReviewed: 'FY 2026–27',
    applicablePeriod: 'Core Internal Control & Financial Reporting Practice',
    readingTime: '5 min read',
    excerpt:
      'Why reconciling bank and payment gateway statements every month is one of the highest-leverage internal controls for preventing cash leaks, errors, and audit delays.',
    seoTitle: 'Importance of Bank Reconciliation (BRS) for Businesses | Ashutosh Karn',
    seoDescription:
      'Discover how monthly Bank Reconciliation Statements (BRS) protect cash flow, catch duplicate charges, maintain accurate books, and simplify year-end audits.',
    sections: [
      {
        id: 'what-is-brs',
        heading: 'What Bank Reconciliation Actually Verifies',
        paragraphs: [
          'A Bank Reconciliation Statement (BRS) compares every debit and credit in your accounting software’s bank ledger against your official bank statement (and payment gateway settlement reports) for the same period.',
          'Timing differences—such as cheques issued but not yet presented or card settlements in transit—are documented explicitly, while unrecorded bank charges, auto-debits, interest credits, or posting mistakes are corrected immediately.',
        ],
      },
      {
        id: 'five-benefits',
        heading: 'Five Practical Benefits for Business Owners',
        paragraphs: [
          'Regular monthly BRS is far more than a bookkeeping formality; it acts as an early-warning financial control:',
        ],
        bullets: [
          'True Cash Visibility: Prevents making vendor or hiring commitments based on overstated book balances.',
          'Early Error & Fraud Detection: Spots unauthorized auto-debits, duplicate vendor payments, or uncredited customer transfers within weeks instead of months.',
          'Accurate Receivables & Payables: Ensures customer receipts are applied to the right invoices so you never send embarrassing payment reminders to clients who already paid.',
          'Cleaner Tax & GST Filings: Captures bank charges, loan interest splits, and direct receipts accurately in the right accounting period.',
          'Faster External Audits: Reconciled year-end bank ledgers with clean BRS schedules are among the very first items auditors request.',
        ],
      },
      {
        id: 'brs-best-practices',
        heading: 'Best Practices for Modern Digital Businesses',
        paragraphs: [
          'If your business uses multiple current accounts, corporate cards, UPI QR codes, or payment gateways (Razorpay, Cashfree, Stripe), treat each settlement wallet as its own clearing ledger and reconcile gross collections, gateway fees (with GST), and net bank payouts monthly.',
        ],
      },
    ],
    officialReferences: [
      { label: 'Institute of Chartered Accountants of India — Guidance & Standards (icai.org)', url: 'https://www.icai.org/' },
    ],
    relatedSlugs: ['common-bookkeeping-mistakes-small-businesses', 'monthly-compliance-checklist-startups-india', 'input-tax-credit-reconciliation-gstr-2b'],
    ctaServiceSlug: 'accounting-bookkeeping',
    ctaHeading: 'Keep Every Bank Account & Gateway Reconciled Monthly',
    ctaDescription: 'We handle systematic bookkeeping, multi-account BRS, and monthly financial reporting for Indian businesses.',
  },
];

export function getArticleBySlug(slug: string): ResourceArticle | undefined {
  return RESOURCE_ARTICLES.find((article) => article.slug === slug);
}
