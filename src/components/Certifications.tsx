import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Building, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 bg-[#FBFBFA] dark:bg-[#0B101D] border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
              07 // Accreditations &amp; Programs
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Verified Certifications
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-sans">
            Formal professional development bridging statutory ICAI requirements, ERP mastery, leadership frameworks,
            and emerging technologies.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              id={`cert-card-${cert.id}`}
              className="group relative p-6 rounded-sm bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 hover:border-blue-500/80 dark:hover:border-blue-400/80 hover:-translate-y-1 transition-all duration-200 shadow-2xs hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Category & Hours Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold uppercase">
                    {cert.category}
                  </span>
                  {cert.hours && (
                    <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400">
                      {cert.hours}
                    </span>
                  )}
                </div>

                {/* Certification Title */}
                <h3 className="font-serif text-base font-bold text-slate-900 dark:text-slate-100 mt-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                  {cert.name}
                </h3>

                {/* Provider */}
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-slate-500" />
                  {cert.provider}
                </p>

                {/* Description */}
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-2.5 leading-relaxed font-sans">
                  {cert.description}
                </p>

                {/* Competencies Acquired */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase font-bold block mb-1.5">
                    Skills Acquired:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {cert.skillsAcquired.map((skill, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Status Badge */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Credential Completed
                </span>
                <span className="text-slate-600 dark:text-slate-400">CV Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
