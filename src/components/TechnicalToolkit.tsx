import React from 'react';
import {
  Table,
  Database,
  FileSpreadsheet,
  Cloud,
  Presentation,
  Sparkles,
  Check,
  Cpu,
} from 'lucide-react';
import { TECHNICAL_TOOLKIT } from '../data/portfolioData';

export const TechnicalToolkit: React.FC = () => {
  const getToolIcon = (iconType: string) => {
    switch (iconType) {
      case 'Table':
        return <Table className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'FileSpreadsheet':
        return <FileSpreadsheet className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
      case 'Presentation':
        return <Presentation className="w-5 h-5 text-orange-600 dark:text-orange-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      default:
        return <Cpu className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="toolkit" className="py-20 bg-slate-50 dark:bg-[#0E1526] border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              06 // Technology Enablement
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Technical Toolkit
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-sans">
            Modern audit demands tech-enabled efficiency. Sourced directly from certified coursework and practical
            software navigation.
          </p>
          <div className="mt-3 text-xs font-mono text-slate-600 dark:text-slate-300">
            [ Replaced generic percentage progress bars with contextual audit application matrices ]
          </div>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNICAL_TOOLKIT.map((tool) => (
            <div
              key={tool.name}
              id={`tool-card-${tool.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              className="p-6 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 transition-all duration-200 shadow-2xs hover:shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Header with Icon and Category */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-xs bg-slate-100 dark:bg-slate-800">
                    {getToolIcon(tool.iconType)}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-semibold">
                    {tool.category}
                  </span>
                </div>

                {/* Tool Name */}
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100 mt-3">
                  {tool.name}
                </h3>

                {/* Used For Badge */}
                <div className="mt-2 text-xs font-mono font-semibold text-blue-800 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-xs border border-blue-200 dark:border-blue-900/60 inline-block">
                  {tool.usedFor}
                </div>

                {/* Relevant to capabilities */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase font-bold block mb-2">
                    Audit Application &amp; Workflows:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {tool.relevantTo.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 flex items-center justify-between">
                <span>Verified in CV</span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold">Applied Workflow</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
