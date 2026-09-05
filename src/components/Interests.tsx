import React from 'react';
import { TrendingUp, Globe, Activity, Languages, ShieldCheck } from 'lucide-react';
import { ADDITIONAL_INFO } from '../data/portfolioData';

export const Interests: React.FC = () => {
  const getInterestIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Activity className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="additional-info" className="py-16 bg-slate-50 dark:bg-[#0E1526] border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Languages & Mandatory ICITSS Status */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 shadow-2xs">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-100 font-bold">
                  ICAI Articleship Eligibility
                </h3>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
                Completed both mandatory ICAI pre-articleship courses:{' '}
                <strong className="text-slate-900 dark:text-slate-100">ICITSS Information Technology Course (90 hrs)</strong>{' '}
                and <strong className="text-slate-900 dark:text-slate-100">ICITSS Orientation Programme (90 hrs)</strong>.
                Fully compliant with ICAI articleship commencement regulations.
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-900 dark:text-slate-100 mb-2">
                  <Languages className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Language Proficiencies
                </div>
                <div className="space-y-1.5">
                  {ADDITIONAL_INFO.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{lang.name}</span>
                      <span className="text-slate-600 dark:text-slate-300 font-mono text-[11px]">{lang.proficiency}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Intellectual Interests */}
          <div className="lg:col-span-7">
            <div className="p-6 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 shadow-2xs">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 font-bold">
                  Extracurricular &amp; Intellectual Pursuits
                </span>
                <h3 className="text-sm font-serif font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  Analytical Interests Informing Business Acumen
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                {ADDITIONAL_INFO.interests.map((interest) => (
                  <div
                    key={interest.name}
                    className="p-3.5 rounded-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex flex-col justify-between"
                  >
                    <div>
                      <div className="p-1.5 rounded-xs bg-white dark:bg-slate-800 w-fit mb-2">
                        {getInterestIcon(interest.icon)}
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {interest.name}
                      </h4>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {interest.description}
                      </p>
                    </div>
                    <div className="mt-3 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                      CV Verified
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
