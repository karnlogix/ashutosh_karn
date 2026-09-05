import React from 'react';
import { Award, GraduationCap, Target, Cpu, CheckCircle2 } from 'lucide-react';
import { EXECUTIVE_SNAPSHOT } from '../data/portfolioData';

export const ExecutiveSnapshot: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'ca-inter':
        return <Award className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      case 'score':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'degree':
        return <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'focus':
        return <Target className="w-4 h-4 text-rose-600 dark:text-rose-400" />;
      case 'tech':
        return <Cpu className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      default:
        return <Award className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <section
      id="executive-snapshot"
      className="py-10 border-y border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-[#0E1526]/70 backdrop-blur-xs"
      aria-label="Executive Snapshot Summary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-slate-700 dark:text-slate-300 font-bold">
              Executive Snapshot // Factual Overview
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
            Source: Official ICAI &amp; University Transcripts
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {EXECUTIVE_SNAPSHOT.map((card) => (
            <div
              key={card.id}
              id={`snapshot-card-${card.id}`}
              className="group p-4 rounded-sm bg-[#FBFBFA] dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800/90 hover:border-blue-400 dark:hover:border-blue-500/60 transition-all duration-200 shadow-2xs hover:shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold">
                    {card.label}
                  </span>
                  {getIcon(card.id)}
                </div>
                <div className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {card.primary}
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-0.5">{card.detail}</p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                {card.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
