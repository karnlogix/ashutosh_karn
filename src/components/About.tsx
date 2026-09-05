import React from 'react';
import { BookOpen, ShieldCheck, Scale, FileCheck, Layers, ArrowUpRight, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      title: 'Statutory Audit & Assurance Foundation',
      description:
        'Thorough theoretical and regulatory grounding in the Companies Act 2013, Standards on Auditing (SAs 200–700 series), and Schedule III financial statement preparation (Division I & II).',
    },
    {
      icon: <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      title: 'CARO 2020 & Governance Disclosures',
      description:
        'Familiar with applicable CARO 2020 clauses, including fixed asset title verification, physical inventory procedures, working capital bank reconciliation scrutiny, and related-party transactions under Sections 177 & 188.',
    },
    {
      icon: <FileCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      title: 'Substantive Testing & Audit Assertions',
      description:
        'Conceptual execution knowledge of audit procedures—vouching receipts and payments, verifying asset/liability carrying values, cut-off testing, and systematically addressing SA 500 audit assertions.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      title: 'Technology-Enabled Audit Workflows',
      description:
        'Combining foundational accounting acumen with modern enterprise software: certified in SAP S/4HANA Cloud Professional Services, experienced in Tally Prime, Zoho Books, advanced Excel analysis, and Generative AI research.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#FBFBFA] dark:bg-[#0B101D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              01 // Professional Profile
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            An analytical approach to audit and finance.
          </h2>
          <div className="w-16 h-1 bg-blue-600 dark:bg-blue-400 mt-4" />
        </div>

        {/* Editorial Content & Side Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Editorial Text */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
            <p className="font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              As a Chartered Accountancy candidate who has cleared both groups of the CA Intermediate examination with
              double subject exemptions in Cost &amp; Management Accounting and Advanced Accounting, my professional
              objective is centered entirely on delivering value within Statutory Audit, Assurance, and Risk Advisory
              practices.
            </p>

            <p>
              Auditing demands far more than mechanical checks—it requires an innate{' '}
              <strong className="text-slate-900 dark:text-slate-100 font-semibold">professional skepticism</strong>, an
              uncompromising focus on audit assertions (completeness, occurrence, valuation, cut-off), and the analytical
              maturity to evaluate management representations against objective evidence. My academic preparation has
              focused on the Companies Act 2013, Indian Accounting Standards (AS), and risk-based audit methodologies
              governed by the Standards on Auditing.
            </p>

            <p>
              In parallel with core financial regulatory studies, I have prioritized technological agility. Rather than
              treating ERP and accounting software as downstream tools, I completed specialized hands-on training in{' '}
              <strong className="text-slate-900 dark:text-slate-100 font-semibold">
                SAP S/4HANA Cloud Public Edition (Professional Services)
              </strong>
              , alongside extensive practice in Tally Prime, Zoho Books, and advanced spreadsheet modeling in Microsoft
              Excel.
            </p>

            <div className="pt-2">
              <div className="p-4 rounded-xs bg-slate-100 dark:bg-[#131B2E] border-l-4 border-blue-600 dark:border-blue-400 text-sm italic text-slate-800 dark:text-slate-200">
                &ldquo;{PERSONAL_INFO.objective}&rdquo;
              </div>
            </div>
          </div>

          {/* Side Capability Architecture */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white dark:bg-[#111827] p-6 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold pb-2 border-b border-slate-200 dark:border-slate-800">
                Core Professional Competencies
              </h3>

              <div className="space-y-4">
                {pillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-start gap-3 group">
                    <div className="p-2 rounded-xs bg-slate-100 dark:bg-slate-800 shrink-0 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 transition-colors">
                      {pillar.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-normal">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-600 dark:text-slate-300">Articleship Availability:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">Immediate / Ongoing Cycle</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
