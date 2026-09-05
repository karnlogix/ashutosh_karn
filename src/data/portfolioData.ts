import {
  Qualification,
  Certification,
  ToolItem,
  AuditArea,
  RiskMatrixItem,
  CaroClause,
  WorkflowStep,
  FinancialMetric,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Ashutosh Kumar',
  title: 'CA Candidate',
  specialization: 'Statutory Audit • Assurance • Risk Advisory',
  email: 'ashutoshkarn@outlook.com',
  phone: '+91 8800943511',
  phoneDisplay: '+91 88009 43511',
  location: 'West Delhi, New Delhi, India',
  linkedinUrl: 'https://linkedin.com/in/ashutoshkrn',
  linkedinHandle: 'linkedin.com/in/ashutoshkrn',
  cvDownloadPath: './assets/Ashutosh_Kumar_CV.pdf',
  objective:
    'Driven CA candidate with a robust foundation in Statutory Audit, CARO 2020, Accounting Standards, and the Companies Act 2013. Seeking a dynamic articleship opportunity to support Statutory Audit, Assurance, and Risk Advisory engagements. Combines technical proficiency in SAP, Tally Prime, and MS Excel with strong analytical acumen and professional skepticism to deliver high-quality audit outcomes.',
  statusBadge: 'CA Intermediate Cleared • May 2026',
  articleshipIntent:
    'Actively seeking an intensive 2-year Articleship / Industrial training in Statutory Audit, Assurance, and Risk Advisory at leading professional services firms.',
};

export const EXECUTIVE_SNAPSHOT = [
  {
    id: 'ca-inter',
    label: 'CA INTERMEDIATE',
    primary: 'May 2026',
    detail: 'ICAI • Both Groups Cleared',
    subtext: 'Exemptions in Cost & Mgmt Accounting and Adv. Accounting',
    highlight: true,
  },
  {
    id: 'score',
    label: 'INTERMEDIATE SCORE',
    primary: '323 Marks',
    detail: 'Cumulative Score',
    subtext: 'Double subject exemption distinction',
    highlight: false,
  },
  {
    id: 'degree',
    label: 'BACHELOR OF COMMERCE',
    primary: 'Delhi University',
    detail: 'Class of 2025 • 6.03 CGPA',
    subtext: 'Financial Accounting, Corporate Law & Auditing',
    highlight: false,
  },
  {
    id: 'focus',
    label: 'PRIMARY AUDIT FOCUS',
    primary: 'Statutory Audit',
    detail: 'Assurance & Risk Advisory',
    subtext: 'CARO 2020, Standards on Auditing (SAs), Schedule III',
    highlight: false,
  },
  {
    id: 'tech',
    label: 'CORE TECHNOLOGY',
    primary: 'SAP • Excel • Tally',
    detail: 'Zoho Books & GenAI',
    subtext: 'S/4HANA Cloud Professional Services certified',
    highlight: false,
  },
];

export const QUALIFICATIONS: Qualification[] = [
  {
    id: 'ca-inter',
    qualification: 'CA Intermediate',
    institute: 'Institute of Chartered Accountants of India (ICAI)',
    year: 'May 2026',
    score: '323',
    scoreLabel: 'Aggregate Marks',
    status: 'Cleared',
    remark: 'Subject exemptions in Cost & Management Accounting and Advanced Accounting',
    highlights: [
      'Cleared both groups in accordance with ICAI revised scheme of education.',
      'Secured prestigious subject exemptions in Cost & Management Accounting and Advanced Accounting (60+ marks benchmark).',
      'Thorough examination mastery of Standards on Auditing (SAs), Schedule III disclosure standards, and Corporate Law.',
    ],
    keySubjects: [
      'Advanced Accounting',
      'Auditing & Ethics',
      'Cost & Management Accounting',
      'Corporate & Other Laws',
      'Taxation (Income Tax & GST)',
      'Financial Management & Strategic Management',
    ],
  },
  {
    id: 'bcom',
    qualification: 'Bachelor of Commerce (B.Com)',
    institute: 'Delhi University (DU)',
    year: '2025',
    score: '6.03 CGPA',
    scoreLabel: 'Final Grade',
    status: 'Graduated',
    remark: 'Commerce graduate; coursework in Financial Accounting, Corporate Law & Auditing',
    highlights: [
      'Comprehensive three-year undergraduate curriculum emphasizing commercial and corporate disciplines.',
      'Core academic coursework in Financial Accounting, Corporate Law & Auditing.',
      'Balanced rigorous university degree examinations alongside professional chartered accountancy preparation.',
    ],
    keySubjects: ['Financial Accounting', 'Corporate Law', 'Auditing Principles', 'Business Economics', 'Company Accounts'],
  },
  {
    id: 'ca-foundation',
    qualification: 'CA Foundation',
    institute: 'Institute of Chartered Accountants of India (ICAI)',
    year: 'Dec 2023',
    score: '210',
    scoreLabel: 'Aggregate Marks',
    status: 'Cleared',
    remark: 'Cleared with strong in Mercantile Law, Business Economics & Accounts',
    highlights: [
      'Achieved distinction pass standard in foundational commercial examinations.',
      'Demonstrated high aptitude in Mercantile Law, Business Economics, and Principles of Accounting.',
    ],
    keySubjects: ['Principles and Practice of Accounting', 'Business Laws & Business Correspondence', 'Business Mathematics & Logical Reasoning', 'Business Economics'],
  },
  {
    id: 'class-xii',
    qualification: 'Senior Secondary Examination (Class XII)',
    institute: 'Central Board of Secondary Education (CBSE)',
    year: '2022',
    score: '500',
    scoreLabel: 'Stream Total',
    status: 'Passed with Distinction',
    remark: 'Scored 97 in Business Studies; Commerce stream with Accountancy & Economics, 95 in Accounts',
    highlights: [
      'Scored 97/100 in Business Studies, exemplifying institutional governance understanding.',
      'Scored 95/100 in Accountancy, building strong double-entry ledger and reconciliation fundamentals.',
      'Completed full Commerce stream with Accountancy, Economics, Business Studies, and Mathematics foundation.',
    ],
    keySubjects: ['Accountancy (95)', 'Business Studies (97)', 'Economics', 'English', 'Mathematics'],
  },
  {
    id: 'class-x',
    qualification: 'Secondary School Examination (Class X)',
    institute: 'Central Board of Secondary Education (CBSE)',
    year: '2018',
    score: '387',
    scoreLabel: 'Aggregate Marks',
    status: 'Passed',
    remark: 'Scored 90 in Hindi; strong academic foundation across core subjects',
    highlights: [
      'Solid multi-disciplinary scholastic grounding across analytical sciences, mathematics, and linguistics.',
      'Scored 90 in Hindi with consistent academic merit across core general subjects.',
    ],
    keySubjects: ['Mathematics', 'Science', 'Social Studies', 'English', 'Hindi (90)'],
  },
];

export const AUDIT_AREAS: AuditArea[] = [
  {
    id: 'statutory-audit',
    title: 'Statutory Audit',
    code: 'SA-100',
    description:
      'Rigorous independent examination of financial statements under the Companies Act 2013, ensuring true and fair presentation without material misstatements.',
    assertionFocus: ['Completeness', 'Existence / Occurrence', 'Valuation & Allocation', 'Cut-off', 'Presentation'],
    keyProcedures: [
      'Substantive testing of material line items and journal entries',
      'Analytical review of variances against prior periods and industry trends',
      'Compliance verification with Accounting Standards and Schedule III disclosures',
    ],
    governingStandard: 'Companies Act 2013, Sec 139–143 & SAs 200–700 series',
  },
  {
    id: 'financial-reporting',
    title: 'Financial Reporting & Schedule III',
    code: 'FR-200',
    description:
      'In-depth understanding of financial statement preparation under Schedule III (Division I for AS, Division II for Ind AS), Director’s Report, and corporate compliance.',
    assertionFocus: ['Classification', 'Completeness', 'Rights & Obligations', 'Understandability'],
    keyProcedures: [
      'Balance Sheet and Statement of Profit and Loss structure verification',
      'Disclosures review: age analysis of trade payables/receivables, borrowings, and contingent liabilities',
      'Reconciliation of notes to accounts with the trial balance and general ledgers',
    ],
    governingStandard: 'Companies Act 2013 Schedule III & ICAI Guidance Notes',
  },
  {
    id: 'caro-2020',
    title: 'CARO 2020 Reporting',
    code: 'CR-300',
    description:
      'Systematic review of Companies (Auditor’s Report) Order, 2020 clauses spanning tangible/intangible assets, inventory physical verification, loans & advances, and fraud.',
    assertionFocus: ['Physical Existence', 'Title Deeds', 'Working Capital Sanctions', 'Statutory Dues'],
    keyProcedures: [
      'Verification of fixed asset register maintenance and physical verification cycles',
      'Evaluation of quarterly returns filed with banks against books of accounts',
      'Assessment of whistleblower complaints, benami property proceedings, and default in repayment',
    ],
    governingStandard: 'Companies (Auditor’s Report) Order, 2020 (21 Clauses)',
  },
  {
    id: 'risk-assessment',
    title: 'Risk-Based Audit Approach',
    code: 'RA-400',
    description:
      'Identification and assessment of Risks of Material Misstatement (RoMM) at both financial statement and assertion levels through internal control evaluation.',
    assertionFocus: ['Inherent Risk', 'Control Risk', 'Detection Risk', 'Fraud Risk Factors'],
    keyProcedures: [
      'Materiality determination (Overall Materiality, Performance Materiality, Threshold for triviality)',
      'Designing substantive analytical procedures and test of details calibrated to risk levels',
      'Application of statistical and non-statistical audit sampling techniques (SA 530)',
    ],
    governingStandard: 'SA 315 (Identifying & Assessing RoMM) & SA 320 (Materiality)',
  },
  {
    id: 'internal-controls',
    title: 'Internal Controls & IFC',
    code: 'IC-500',
    description:
      'Conceptual comprehension of Internal Financial Controls (IFC) over financial reporting as mandated by Section 143(3)(i) of the Companies Act 2013.',
    assertionFocus: ['Design Adequacy', 'Operating Effectiveness', 'Segregation of Duties'],
    keyProcedures: [
      'Walkthrough tests of core cycles: Order-to-Cash, Procure-to-Pay, and Payroll',
      'Control activity testing for management review controls and authorization matrices',
      'Identifying deficiencies and evaluating compensating automated or manual controls',
    ],
    governingStandard: 'Guidance Note on Audit of Internal Financial Controls Over Financial Reporting',
  },
  {
    id: 'vouching-verification',
    title: 'Vouching, Verification & Cut-Off',
    code: 'VV-600',
    description:
      'Substantive audit execution techniques to establish authenticity, validity, proper period recording, and mathematical accuracy of transactions.',
    assertionFocus: ['Cut-off', 'Accuracy', 'Occurrence', 'Existence'],
    keyProcedures: [
      'Year-end cut-off testing on sales dispatch notes, GRNs, and credit notes',
      'Vouching sample receipts, bank statements, tax challans, and commercial contracts',
      'Third-party balance confirmation circularization and reconciliation (SA 505)',
    ],
    governingStandard: 'SA 500 (Audit Evidence) & SA 501 / SA 505 / SA 520',
  },
];

export const RISK_MATRIX: RiskMatrixItem[] = [
  {
    id: 'rm-1',
    area: 'Revenue Recognition',
    riskLevel: 'High',
    inherentRisk: 'High',
    controlRisk: 'Medium',
    auditFocus: 'Cut-off testing, unearned revenue deferrals, commercial contract terms, and fictitious invoicing checks.',
    keyAssertions: ['Occurrence', 'Cut-off', 'Measurement'],
    indicativeProcedures:
      'Inspect sales invoices surrounding balance sheet date, match with Goods Dispatch Notes (GDNs), and cross-verify with GST E-way bills.',
  },
  {
    id: 'rm-2',
    area: 'Inventory Valuation & Physical Stock',
    riskLevel: 'High',
    inherentRisk: 'High',
    controlRisk: 'Medium',
    auditFocus: 'NRV testing, slow-moving inventory provisions, and observation of count procedures under CARO Clause 2.',
    keyAssertions: ['Existence', 'Valuation (Lower of Cost & NRV)', 'Completeness'],
    indicativeProcedures:
      'Review inventory aging schedules, reconcile physical count sheets with ERP stock ledgers, and examine subsequent realization prices.',
  },
  {
    id: 'rm-3',
    area: 'Fixed Assets & Capital Work-in-Progress',
    riskLevel: 'Medium',
    inherentRisk: 'Medium',
    controlRisk: 'Low',
    auditFocus: 'Capitalization criteria, impairment indicators, CWIP aging schedules, and title deed verification.',
    keyAssertions: ['Rights & Obligations', 'Existence', 'Valuation / Depreciation'],
    indicativeProcedures:
      'Inspect purchase invoices and contractor certificates, verify title deeds held in company name (CARO Clause 1), and recompute depreciation as per Schedule II.',
  },
  {
    id: 'rm-4',
    area: 'Related Party Transactions',
    riskLevel: 'High',
    inherentRisk: 'High',
    controlRisk: 'Medium',
    auditFocus: 'Arm’s length pricing compliance, Board/Audit Committee approvals under Sec 188, and AS 18 disclosures.',
    keyAssertions: ['Completeness', 'Accuracy', 'Presentation & Disclosure'],
    indicativeProcedures:
      'Review Register of Contracts (MBP-4), scrutinize bank ledgers for uncustomary advances, and verify compliance with Sections 177 & 188 of Companies Act.',
  },
  {
    id: 'rm-5',
    area: 'Loans & Advances to Promoters / Entities',
    riskLevel: 'Medium',
    inherentRisk: 'Medium',
    controlRisk: 'Medium',
    auditFocus: 'Terms prejudicial to company interest, repayment schedules, and reporting under CARO Clause 3 & Sec 185/186.',
    keyAssertions: ['Validity', 'Recoverability', 'Statutory Limits'],
    indicativeProcedures:
      'Confirm loan agreements, verify board resolutions, evaluate credit risk provisions, and ensure adherence to statutory interest rate floors.',
  },
  {
    id: 'rm-6',
    area: 'Internal Controls over Financial Reporting',
    riskLevel: 'Medium',
    inherentRisk: 'Medium',
    controlRisk: 'Low',
    auditFocus: 'Segregation of duties in ERP, user access rights, manual journal entry approvals, and bank reconciliations.',
    keyAssertions: ['Design Adequacy', 'Operating Effectiveness'],
    indicativeProcedures:
      'Perform walkthrough tests for the Procure-to-Pay cycle, test segregation of conflicting roles in SAP, and review monthly BRS sign-offs.',
  },
];

export const AUDIT_WORKFLOW: WorkflowStep[] = [
  {
    step: 1,
    phase: 'Phase 01',
    title: 'Understand the Entity & Its Environment',
    description:
      'Analyze the entity’s business model, industry regulatory landscape, internal accounting policies, and internal control framework.',
    standards: 'SA 315 & SA 240',
    deliverable: 'Client Profile Memorandum & Inherent Risk Identification',
  },
  {
    step: 2,
    phase: 'Phase 02',
    title: 'Identify Risks of Material Misstatement',
    description:
      'Pinpoint specific financial statement areas vulnerable to error or management override. Establish fraud risk hypotheses.',
    standards: 'SA 315 & SA 330',
    deliverable: 'Risk Assessment Matrix & Audit Strategy Plan',
  },
  {
    step: 3,
    phase: 'Phase 03',
    title: 'Determine Materiality & Tolerable Error',
    description:
      'Compute Overall Materiality based on appropriate financial benchmarks (e.g. % of PBT, revenue, or assets) alongside Performance Materiality.',
    standards: 'SA 320 & SA 450',
    deliverable: 'Materiality Threshold Schedule & Sampling Parameters',
  },
  {
    step: 4,
    phase: 'Phase 04',
    title: 'Test Controls & Substantive Transactions',
    description:
      'Execute tests of operating effectiveness of internal controls, followed by substantive analytical reviews and tests of transaction details.',
    standards: 'SA 330, SA 500, SA 530',
    deliverable: 'Working Papers, Sampling Sheets & Exception Logs',
  },
  {
    step: 5,
    phase: 'Phase 05',
    title: 'Evaluate Audit Evidence & Assertions',
    description:
      'Synthesize gathered evidence against core assertions (Completeness, Existence, Valuation, Cut-off). Circularize confirmations where needed.',
    standards: 'SA 500, SA 505, SA 520, SA 580',
    deliverable: 'Summary of Unadjusted Audit Differences (SUAD)',
  },
  {
    step: 6,
    phase: 'Phase 06',
    title: 'Form Audit Conclusion & Independent Report',
    description:
      'Evaluate overall presentation against Schedule III and Accounting Standards. Draft Independent Auditor’s Report & CARO Annexure.',
    standards: 'SA 700, SA 705, SA 706 & CARO 2020',
    deliverable: 'Independent Auditor’s Report & Management Letter',
  },
];

export const CARO_CLAUSES: CaroClause[] = [
  {
    clauseNumber: 'Clause (i)',
    clauseTitle: 'Property, Plant & Equipment (Fixed Assets)',
    category: 'Fixed Assets',
    statutoryScope:
      'Proper records of quantitative details and situation; physical verification program at reasonable intervals; title deeds held in company name; benami property proceedings.',
    reportingRequirements: [
      'Verification of PPE register completeness and reconciliation with physical inventory',
      'Examination of immovable properties held in name of promoters or non-corporate names',
      'Reporting on revaluation of PPE / intangible assets exceeding 10% of aggregate carrying value',
    ],
    relevanceToArticleship:
      'Core procedural familiarity with asset register verification, title deed inspection checklists, and physical verification reconciliation statements.',
  },
  {
    clauseNumber: 'Clause (ii)',
    clauseTitle: 'Inventory & Working Capital Limits',
    category: 'Inventory',
    statutoryScope:
      'Physical verification of inventory coverage and procedure; discrepancies of 10% or more in aggregate for each class; quarterly stock statements filed with banks exceeding ₹5 crore sanctions.',
    reportingRequirements: [
      'Adequacy of inventory physical verification intervals and management coverage',
      'Audit reconciliation of quarterly stock statements submitted to banks against audited general ledgers',
      'Reporting material variances in book stock versus physical inventory counts',
    ],
    relevanceToArticleship:
      'Hands-on grasp of bank stock statement variance reconciliations and cut-off procedures during physical inventory audits.',
  },
  {
    clauseNumber: 'Clause (iii)',
    clauseTitle: 'Loans, Investments, Guarantees & Advances',
    category: 'Loans',
    statutoryScope:
      'Grant of loans or advances in the nature of loans, guarantees, or security to companies, firms, LLPs, or other parties. Checking terms prejudicial to company interest and overdue recovery.',
    reportingRequirements: [
      'Reporting aggregate amount during the year and balance outstanding at balance sheet date',
      'Whether terms and conditions of loans are prejudicial to the company’s economic interests',
      'Tracking loans overdue for more than 90 days and reasonable steps taken for recovery',
    ],
    relevanceToArticleship:
      'Vetting loan agreements, repayment schedules, interest accrual calculations, and statutory compliance with Sections 185/186.',
  },
  {
    clauseNumber: 'Clause (xiv)',
    clauseTitle: 'Internal Audit System',
    category: 'Internal Audit',
    statutoryScope:
      'Whether the company has an internal audit system commensurate with the size and nature of its business; whether statutory auditor considered internal audit reports.',
    reportingRequirements: [
      'Applicability assessment under Section 138 of Companies Act 2013',
      'Reviewing internal audit reports rendered during the fiscal year under review',
      'Evaluating management action taken on serious weaknesses flagged by internal auditors',
    ],
    relevanceToArticleship:
      'Connecting statutory audit scope with internal audit observations to calibrate substantive testing depth.',
  },
  {
    clauseNumber: 'Clause (xi)',
    clauseTitle: 'Fraud Reporting & Whistleblower Complaints',
    category: 'Fraud Reporting',
    statutoryScope:
      'Notice or reporting of any fraud by the company or on the company; Form ADT-4 filed with Central Govt under Sec 143(12); whistleblower complaints received during the year.',
    reportingRequirements: [
      'Any fraud noticed or reported by company officers or employees during the audit cycle',
      'Whether auditor filed report in Form ADT-4 with the Ministry of Corporate Affairs',
      'Consideration of whistleblower complaints received by the audit committee or management',
    ],
    relevanceToArticleship:
      'Heightened professional skepticism (SA 240) in examining suspicious journal entries, round-tripping, and whistleblower logs.',
  },
  {
    clauseNumber: 'Clause (xiii)',
    clauseTitle: 'Related Party Compliance & Disclosures',
    category: 'Related Parties',
    statutoryScope:
      'Compliance with Sections 177 and 188 of Companies Act 2013 for all transactions with related parties; disclosures in financial statements as per applicable Accounting Standards.',
    reportingRequirements: [
      'Verification of omnibus and specific audit committee approvals under Section 177',
      'Board and shareholder resolutions for transactions exceeding prescribed statutory thresholds (Sec 188)',
      'Completeness of related party disclosures in accordance with AS 18',
    ],
    relevanceToArticleship:
      'Audit procedures for inspecting MBP-4 registers, verifying pricing benchmarks, and validating notes to accounts.',
  },
];

export const TECHNICAL_TOOLKIT: ToolItem[] = [
  {
    name: 'Microsoft Excel',
    category: 'Financial Modeling & Audit Testing',
    usedFor: 'Data analysis • Reporting • Presentation',
    relevantTo: [
      'Substantive audit sampling and stratification',
      'Complex VLOOKUP, INDEX/MATCH, and XLOOKUP reconciliations',
      'Dynamic Pivot Tables for multi-period analytical reviews',
      'Automating lead schedule calculations and working paper links',
    ],
    iconType: 'Table',
  },
  {
    name: 'SAP S/4HANA Cloud',
    category: 'Enterprise Resource Planning (ERP)',
    usedFor: 'ERP processes • Professional services',
    relevantTo: [
      'Certified in SAP S/4HANA Cloud Public Edition (Professional Services)',
      'Navigation of General Ledger (FI) and Controlling (CO) transactions',
      'Extracting standard audit data: Trial Balance, vendor/customer aging, line item displays (FBL3N/FBL1N)',
      'Evaluating automated system controls and segregation of duties',
    ],
    iconType: 'Database',
  },
  {
    name: 'Tally Prime',
    category: 'Commercial Accounting Software',
    usedFor: 'Accounting workflows • Voucher auditing',
    relevantTo: [
      'Comprehensive voucher entry and daybook scrutiny',
      'Generating and auditing balance sheets, profit & loss, and trial balances',
      'Statutory compliance tracking: GST liability and TDS deduction verification',
      'Inventory ledger audits and bank reconciliation statements (BRS)',
    ],
    iconType: 'FileSpreadsheet',
  },
  {
    name: 'Zoho Books',
    category: 'Cloud Accounting Solutions',
    usedFor: 'Accounting workflows • Cloud compliance',
    relevantTo: [
      'Navigating cloud ledger structures and chart of accounts',
      'Tracking accounts receivable and automated invoicing workflows',
      'Vendor bill verification and purchase order matching (3-way match)',
      'Exporting financial reports for audit evidence and analysis',
    ],
    iconType: 'Cloud',
  },
  {
    name: 'Microsoft PowerPoint',
    category: 'Executive Presentation & Reporting',
    usedFor: 'Audit reporting • Executive presentations',
    relevantTo: [
      'Synthesizing audit findings into concise executive summaries',
      'Visualizing internal control deficiencies for Audit Committees',
      'Crafting structured professional presentations for stakeholders',
      'Clear representation of financial ratios and variance trends',
    ],
    iconType: 'Presentation',
  },
  {
    name: 'Generative AI & Modern Tools',
    category: 'AI & Research Efficiency',
    usedFor: 'Financial analysis • Technical writing • Regulatory research',
    relevantTo: [
      'Accelerating regulatory research across MCA notifications, CBDT circulars, and GST rules',
      'Drafting precise audit query memos and management representation letters',
      'Completed Claude 101 (Anthropic & Google) in generative AI fundamentals',
      'Assisting data synthesis and structured comparative analytical procedures',
    ],
    iconType: 'Sparkles',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'sap-s4hana',
    name: 'SAP S/4HANA Cloud Public Edition – Professional Services',
    provider: 'SAP',
    category: 'ERP & Systems',
    description: 'Hands-on training in core ERP processes for professional services delivery and business workflows.',
    skillsAcquired: [
      'Professional services delivery architecture',
      'General Ledger and cost center posting cycles',
      'Project billing, time recording, and revenue recognition in ERP',
    ],
  },
  {
    id: 'icitss-it',
    name: 'ICITSS – Information Technology',
    provider: 'ICAI (Institute of Chartered Accountants of India)',
    hours: '90 Hours',
    category: 'ICAI Mandatory',
    description: 'Foundational IT skills for accounting, database queries, and modern computer-assisted audit practice.',
    skillsAcquired: [
      'Advanced spreadsheet audit models',
      'Computer Assisted Audit Techniques (CAATs)',
      'Database fundamentals and digital audit trails',
    ],
  },
  {
    id: 'icitss-op',
    name: 'ICITSS – Orientation Programme',
    provider: 'ICAI (Institute of Chartered Accountants of India)',
    hours: '90 Hours',
    category: 'ICAI Mandatory',
    description: 'Grounding in professional ethics, code of conduct, communication, and articleship effectiveness.',
    skillsAcquired: [
      'Professional ethics and fundamental principles (IESBA / ICAI)',
      'Corporate governance and auditor independence',
      'Professional communication and team collaboration',
    ],
  },
  {
    id: 'mckinsey-forward',
    name: 'McKinsey Forward Programme',
    provider: 'McKinsey & Company',
    category: 'Leadership',
    description: 'Practical business toolkit covering leadership, structured problem-solving, and workplace effectiveness.',
    skillsAcquired: [
      'Structured analytical frameworks (MECE principle)',
      'Synthesizing complex information under tight deadlines',
      'Resilient problem-solving and professional agility',
    ],
  },
  {
    id: 'coursera-finance',
    name: 'Fundamentals of Finance',
    provider: 'Coursera',
    category: 'Finance & Analytical',
    description: 'Core financial concepts, time value of money, capital budgeting, and corporate valuation analysis.',
    skillsAcquired: [
      'Financial statement ratio analysis and benchmark modeling',
      'Capital structure and cost of capital evaluation',
      'Cash flow forecasting and liquidity assessment',
    ],
  },
  {
    id: 'claude-101',
    name: 'Claude 101',
    provider: 'Anthropic & Google',
    category: 'AI & Tech',
    description: 'Introduction to generative AI fundamentals, prompt engineering, and intelligent workflow automation.',
    skillsAcquired: [
      'Effective prompt structuring for regulatory research',
      'Safe integration of AI in business workflows',
      'Synthesizing dense technical documentation',
    ],
  },
];

export const CORE_STRENGTHS = [
  {
    id: 'analytical-thinking',
    title: 'Analytical Thinking',
    principle: 'Deconstructing Complexity into Structured Inferences',
    description:
      'Ability to dissect intricate financial data, trace transactions to source ledgers, and identify anomalies across substantial transactional volumes.',
    iconName: 'LineChart',
    tag: 'Quantitative Acumen',
  },
  {
    id: 'attention-to-detail',
    title: 'Attention to Detail',
    principle: 'Zero-Tolerance for Material Inaccuracies',
    description:
      'Meticulous scrutiny of disclosure footnotes, statutory compliance dates, contract fine print, and reconciliation variances.',
    iconName: 'CheckCircle2',
    tag: 'Meticulous Precision',
  },
  {
    id: 'professional-skepticism',
    title: 'Professional Skepticism',
    principle: 'Questioning Mind with Objective Corroboration',
    description:
      'Approaching financial representations with an inquiring, critical mind as mandated by SA 200, never accepting assertions without verifiable corroborative evidence.',
    iconName: 'ShieldAlert',
    tag: 'Audit Integrity',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    principle: 'Agile Adaptation to Evolving Regulations',
    description:
      'Proactive commitment to mastering evolving MCA amendments, ICAI Guidance Notes, Tax circulars, and enterprise technologies.',
    iconName: 'BookOpen',
    tag: 'Continuous Growth',
  },
  {
    id: 'financial-understanding',
    title: 'Financial Understanding',
    principle: 'Connecting Numbers to Underlying Economic Reality',
    description:
      'A holistic perspective that connects double-entry entries to operating business models, supply chain flows, and statutory frameworks.',
    iconName: 'Coins',
    tag: 'Commercial Grounding',
  },
];

export const CAREER_DIRECTION_PATH = [
  {
    stage: '01',
    title: 'STATUTORY AUDIT',
    subtitle: 'Core Foundation',
    description:
      'Mastering field audit methodologies, substantive procedures, Schedule III compliance, and issuance of independent audit opinions.',
  },
  {
    stage: '02',
    title: 'ASSURANCE & COMPLIANCE',
    subtitle: 'Expanding Rigor',
    description:
      'Deepening expertise in CARO 2020 reporting, corporate governance adherence, and compliance with statutory frameworks.',
  },
  {
    stage: '03',
    title: 'RISK & INTERNAL CONTROLS',
    subtitle: 'Strategic Protection',
    description:
      'Evaluating internal financial controls (IFC), design and operating effectiveness, and identifying business risk factors.',
  },
  {
    stage: '04',
    title: 'FINANCIAL REPORTING',
    subtitle: 'Technical Mastery',
    description:
      'Applying Indian Accounting Standards (AS / Ind AS), corporate tax computations, and complex consolidation mechanics.',
  },
  {
    stage: '05',
    title: 'BROADER FINANCE & ADVISORY',
    subtitle: 'Long-Term Impact',
    description:
      'Leveraging deep audit training into holistic strategic finance, transactional diligence, and executive business advisory.',
  },
];

export const ILLUSTRATIVE_FINANCIAL_DATA: FinancialMetric[] = [
  { year: 'FY 2021-22', revenue: 420, expenses: 350, profit: 70, assets: 680, liabilities: 390 },
  { year: 'FY 2022-23', revenue: 510, expenses: 415, profit: 95, assets: 790, liabilities: 420 },
  { year: 'FY 2023-24', revenue: 640, expenses: 490, profit: 150, assets: 940, liabilities: 480 },
  { year: 'FY 2024-25', revenue: 780, expenses: 580, profit: 200, assets: 1120, liabilities: 550 },
  { year: 'FY 2025-26', revenue: 910, expenses: 670, profit: 240, assets: 1310, liabilities: 610 },
];

export const ADDITIONAL_INFO = {
  languages: [
    { name: 'English', proficiency: 'Professional Working Proficiency' },
    { name: 'Hindi', proficiency: 'Native / Full Proficiency' },
  ],
  interests: [
    {
      name: 'Equity Market Analysis',
      description: 'Tracking fundamental corporate earnings reports, balance sheet quality, and capital allocation trends.',
      icon: 'TrendingUp',
    },
    {
      name: 'Geopolitical Affairs',
      description: 'Analyzing global trade policies, central bank interest rate trajectories, and macroeconomic stability.',
      icon: 'Globe',
    },
    {
      name: 'Cricket',
      description: 'Appreciating tactical game strategy, team dynamics, resilience, and pressure execution.',
      icon: 'Activity',
    },
  ],
};
