import React from 'react';
import { ArrowDown, ArrowRight, Compass, Target, CheckCircle2 } from 'lucide-react';
import { CAREER_DIRECTION_PATH } from '../data/portfolioData';

export const CareerFocus: React.FC = () => {
  const targetAreas = [
    'Statutory Audit & Tax Audits',
    'Assurance & Regulatory Compliance',
    'Risk Advisory & Internal Financial Controls (IFC)',
    'Financial Reporting (Schedule III, AS/Ind AS)',
    'Corporate Accounting & Direct/Indirect Tax',
  ];

  return (
    <section id="career-direction" className="py-20 bg-[#FBFBFA] dark:bg-[#0B101D] border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              09 // Strategic Alignment
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Where I Want to Create Value
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-sans">
            A defined professional roadmap for articleship training and long-term career specialization.
          </p>
          <div className="mt-2 text-xs font-mono text-slate-600 dark:text-slate-300">
            * Reflects professional focus areas and career aspirations for upcoming articleship engagements.
          </div>
        </div>

        {/* Visual Pathway - Desktop horizontal or mobile vertical */}
        <div className="mb-12">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold block mb-4">
            Longitudinal Skill Evolution Pathway:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative">
            {CAREER_DIRECTION_PATH.map((step, idx) => (
              <div
                key={step.stage}
                className="p-4 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-blue-500/60 transition-all flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      STEP {step.stage}
                    </span>
                    <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300">
                      {step.subtitle}
                    </span>
                  </div>
                  <h3 className="font-serif text-sm font-bold text-slate-900 dark:text-slate-100 mt-2.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-slate-600 dark:text-slate-300 flex items-center justify-between">
                  <span>Target Discipline</span>
                  {idx < CAREER_DIRECTION_PATH.length - 1 && (
                    <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-blue-500 shrink-0" />
                  )}
                  {idx < CAREER_DIRECTION_PATH.length - 1 && (
                    <ArrowDown className="lg:hidden w-3.5 h-3.5 text-blue-500 shrink-0" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Areas of Immediate Articleship Interest */}
        <div className="p-6 rounded-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xs">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold mb-3">
            Primary Disciplines for Articleship Consideration:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {targetAreas.map((area, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
