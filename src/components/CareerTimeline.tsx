import React, { useState } from 'react';
import { Award, GraduationCap, Calendar, CheckCircle2, ChevronDown, ChevronUp, BookOpen, School } from 'lucide-react';
import { QUALIFICATIONS } from '../data/portfolioData';
import { Qualification } from '../types';

export const CareerTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('ca-inter');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="journey" className="py-20 bg-[#FBFBFA] dark:bg-[#0B101D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              03 // Academic &amp; Professional Trajectory
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            My CA Journey
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2">
            A continuous progression of academic rigor, commercial grounding, and professional chartered accountancy
            milestones.
          </p>
        </div>

        {/* Timeline Flow */}
        <div className="relative">
          {/* Vertical Center Line for Desktop / Left Line for Mobile */}
          <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-8">
            {QUALIFICATIONS.map((item, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === item.id;
              const isCAInter = item.id === 'ca-inter';

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline node icon */}
                  <div
                    className={`absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 transition-colors ${
                      isCAInter
                        ? 'bg-blue-600 border-white dark:border-[#0B101D] text-white shadow-md ring-4 ring-blue-100 dark:ring-blue-950'
                        : 'bg-white dark:bg-[#111827] border-slate-400 dark:border-slate-600 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {isCAInter ? (
                      <Award className="w-4 h-4" />
                    ) : item.id === 'bcom' ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : (
                      <School className="w-4 h-4" />
                    )}
                  </div>

                  {/* Spacer for 2-column alternating desktop layout */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Card Container */}
                  <div className="pl-12 sm:pl-0 sm:w-1/2 w-full">
                    <div
                      className={`mx-0 sm:mx-6 p-5 rounded-sm border transition-all duration-200 ${
                        isCAInter
                          ? 'bg-white dark:bg-[#131C30] border-blue-600 dark:border-blue-500 shadow-md ring-1 ring-blue-600/20'
                          : 'bg-white/90 dark:bg-[#111827] border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                            {item.year}
                          </span>
                          {isCAInter && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
                              CLEARED • MAY 2026
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                          {item.score} {item.scoreLabel && `(${item.scoreLabel})`}
                        </span>
                      </div>

                      {/* Main Title & Institute */}
                      <div className="mt-3">
                        <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100">
                          {item.qualification}
                        </h3>
                        <p className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mt-0.5">
                          <School className="w-3.5 h-3.5 text-slate-500" />
                          {item.institute}
                        </p>
                      </div>

                      {/* Remark summary */}
                      <div className="mt-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xs border border-slate-100 dark:border-slate-800">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">Academic Remark:</span>{' '}
                        {item.remark}
                      </div>

                      {/* Expandable toggle */}
                      <div className="mt-3 pt-2 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => toggleExpand(item.id)}
                          className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Academic Detail' : 'Inspect Academic Detail'}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      {/* Expanded Details */}
                      {isExpanded && (
                        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs animate-in fade-in duration-150">
                          <div>
                            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold block mb-1">
                              Transcript Highlights
                            </span>
                            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                              {item.highlights.map((h, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {item.keySubjects && (
                            <div>
                              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold block mb-1">
                                Core Tested Curricula
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {item.keySubjects.map((sub, i) => (
                                  <span
                                    key={i}
                                    className="px-2 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] border border-slate-200 dark:border-slate-700"
                                  >
                                    {sub}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
