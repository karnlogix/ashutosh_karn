import React from 'react';
import {
  FileCheck2,
  Scale,
  FileSpreadsheet,
  ShieldAlert,
  Calculator,
  FolderArchive,
  ArrowRight,
} from 'lucide-react';

interface ExpertiseItem {
  number: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  concepts: string[];
  statutoryBasis: string;
}

export const Expertise: React.FC = () => {
  const expertiseItems: ExpertiseItem[] = [
    {
      number: '01',
      title: 'Statutory Audit',
      icon: <FileCheck2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      description:
        'Independent examination of books of accounts to provide reasonable assurance that financial statements are free from material misstatement whether caused by fraud or error.',
      concepts: ['Substantive Testing', 'Materiality (SA 320)', 'Analytical Review', 'Auditor’s Independence'],
      statutoryBasis: 'Sec 139–143 of Companies Act 2013 & Standards on Auditing',
    },
    {
      number: '02',
      title: 'CARO 2020 Reporting',
      icon: <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      description:
        'In-depth review across 21 prescribed reporting clauses governing fixed asset title deeds, inventory physical count procedures, bank loan utilization, and fraud reporting.',
      concepts: ['PPE Title Deeds (Cl. 1)', 'Working Capital Discrepancies (Cl. 2)', 'ADT-4 MCA Filing (Cl. 11)', 'Related Parties (Cl. 13)'],
      statutoryBasis: 'Companies (Auditor’s Report) Order, 2020',
    },
    {
      number: '03',
      title: 'Financial Reporting',
      icon: <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      description:
        'Preparation and audit of General Purpose Financial Statements conforming to Schedule III (Division I for AS, Division II for Ind AS), Director’s Report, and ICAI Guidance Notes.',
      concepts: ['Schedule III Balance Sheet', 'Statement of Profit & Loss', 'Trade Payables/Receivables Ageing', 'Contingent Liabilities'],
      statutoryBasis: 'Companies Act 2013 & Indian Accounting Standards (AS)',
    },
    {
      number: '04',
      title: 'Risk-Based Audit',
      icon: <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      description:
        'Modern audit approach prioritizing testing depth according to evaluated Risks of Material Misstatement (RoMM) at both financial statement level and assertion level.',
      concepts: ['Inherent & Control Risk', 'Detection Risk', 'Audit Sampling (SA 530)', 'Internal Financial Controls (IFC)'],
      statutoryBasis: 'SA 315 & SA 330 Frameworks',
    },
    {
      number: '05',
      title: 'Accounting & Taxation',
      icon: <Calculator className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      description:
        'Practical grasp of Indian Accounting Standards (AS), Goods and Services Tax (GST) Input Tax Credit reconciliations, and Tax Deducted at Source (TDS) under Income Tax Act.',
      concepts: ['Accounting Standards (AS)', 'GST ITC & GSTR Reconciliations', 'TDS Withholding Rules', 'Tax Computation Provisions'],
      statutoryBasis: 'Income Tax Act 1961 & Central GST Act 2017',
    },
    {
      number: '06',
      title: 'Audit Documentation & Evidence',
      icon: <FolderArchive className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      description:
        'Comprehensive maintenance of electronic and physical audit working papers to establish sufficient and appropriate audit evidence (SA 500) supporting the audit opinion.',
      concepts: ['Audit File Archival (SA 230)', 'External Confirmations (SA 505)', 'Vouching Receipts & Vouchers', 'Management Representations (SA 580)'],
      statutoryBasis: 'SA 230 (Audit Documentation) & SA 500 Series',
    },
  ];

  return (
    <section id="expertise" className="py-20 bg-slate-50 dark:bg-[#0E1526] border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              04 // Core Competencies
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Audit &amp; Assurance Expertise
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-sans">
            Structured grounding in technical standards, statutory reporting mandates, and substantive verification
            disciplines.
          </p>
        </div>

        {/* 6 Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseItems.map((item) => (
            <div
              key={item.number}
              id={`expertise-card-${item.number}`}
              className="group relative p-6 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 dark:hover:border-blue-400/60 transition-all duration-200 shadow-2xs hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-serif font-bold text-2xl text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all">
                    {item.number}
                  </span>
                  <div className="p-2 rounded-xs bg-slate-100 dark:bg-slate-800/80 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 transition-colors">
                    {item.icon}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100 mt-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed font-sans">
                  {item.description}
                </p>

                {/* Concepts Tags */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase font-bold block mb-1.5">
                    Core Conceptual Elements:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.concepts.map((concept, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2 py-0.5 rounded-xs bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-medium"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Statutory Basis Footer */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-400 flex items-center justify-between">
                <span className="truncate">{item.statutoryBasis}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
