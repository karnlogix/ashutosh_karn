import React, { useState } from 'react';
import { Scale, CheckCircle2, FileText, Info, ShieldCheck, ArrowRight } from 'lucide-react';
import { CARO_CLAUSES } from '../data/portfolioData';
import { CaroClause } from '../types';

export const CaroExplorer: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Fixed Assets');

  const activeClause =
    CARO_CLAUSES.find((c) => c.category === activeCategory) || CARO_CLAUSES[0];

  return (
    <section id="caro" className="py-20 bg-[#FBFBFA] dark:bg-[#0B101D] border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              05 // Specialized Regulatory Module
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            CARO 2020 — Areas of Focus
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-sans">
            An interactive statutory breakdown of applicable reporting clauses under the Companies (Auditor’s Report)
            Order, 2020.
          </p>

          <div className="mt-3 p-2.5 rounded-xs bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2 font-mono">
            <Info className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>Educational analysis based on curriculum syllabus &amp; skills from CV. Not derived from client engagements.</span>
          </div>
        </div>

        {/* Interactive Layout: Left selector pills, right detailed card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Category Tabs */}
          <div className="lg:col-span-4 space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold block mb-2">
              Select Reporting Area:
            </span>
            {CARO_CLAUSES.map((clause) => {
              const isActive = clause.category === activeCategory;
              return (
                <button
                  key={clause.category}
                  onClick={() => setActiveCategory(clause.category)}
                  className={`w-full text-left p-3.5 rounded-sm border transition-all cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-white dark:bg-[#15213A] border-blue-600 dark:border-blue-500 shadow-sm ring-1 ring-blue-600/30'
                      : 'bg-white/70 dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 font-bold block">
                      {clause.clauseNumber}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isActive ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {clause.category}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? 'text-blue-600 dark:text-blue-400 translate-x-0.5' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Clause Detail */}
          <div className="lg:col-span-8 p-6 sm:p-7 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-blue-800 dark:text-blue-400 uppercase tracking-wider">
                  {activeClause.clauseNumber} // CARO 2020 Order
                </span>
                <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeClause.clauseTitle}
                </h3>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                Auditor&apos;s Reporting Duty
              </span>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold mb-1">
                Statutory Reporting Scope:
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeClause.statutoryScope}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold mb-2">
                Prescribed Audit Inquiries &amp; Disclosures:
              </h4>
              <div className="space-y-2">
                {activeClause.reportingRequirements.map((req, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xs">
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold mb-1">
                Relevance to Articleship Execution:
              </h4>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                {activeClause.relevanceToArticleship}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
