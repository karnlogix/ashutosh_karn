import React from 'react';
import { LineChart, CheckCircle2, ShieldAlert, BookOpen, Coins, Check } from 'lucide-react';
import { CORE_STRENGTHS } from '../data/portfolioData';

export const Strengths: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'LineChart':
        return <LineChart className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Coins':
        return <Coins className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
      default:
        return <Check className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="strengths" className="py-20 bg-slate-50 dark:bg-[#0E1526] border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              08 // Professional Capability Framework
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            What I Bring to an Engagement
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-sans">
            A consulting-grade capability framework anchored in objective rigor, professional standards, and commercial
            understanding.
          </p>
        </div>

        {/* Capability Framework - 5 Columns or Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {CORE_STRENGTHS.map((strength, index) => (
            <div
              key={strength.id}
              className="p-5 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-blue-500/60 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 font-bold">
                    0{index + 1}
                  </span>
                  <div className="p-1.5 rounded-xs bg-slate-100 dark:bg-slate-800">
                    {getIcon(strength.iconName)}
                  </div>
                </div>

                <span className="mt-3 text-[10px] font-mono uppercase tracking-wider text-blue-800 dark:text-blue-400 font-bold block">
                  {strength.tag}
                </span>
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-slate-100 mt-1">
                  {strength.title}
                </h3>
                <p className="text-[11px] font-mono text-slate-600 dark:text-slate-300 italic mt-1 leading-snug">
                  &ldquo;{strength.principle}&rdquo;
                </p>

                <p className="text-xs text-slate-700 dark:text-slate-300 mt-3 leading-relaxed font-sans">
                  {strength.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                Core Quality Verified
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
