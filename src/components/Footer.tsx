import React from 'react';
import { Download, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B101D] text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-xs bg-blue-600 text-white font-serif font-bold text-xs flex items-center justify-center">
                AK
              </span>
              <span className="font-serif text-lg font-bold text-white tracking-wider">
                ASHUTOSH KUMAR
              </span>
            </div>
            <p className="text-xs font-mono text-slate-300 mt-1">
              CA Candidate • Statutory Audit, Assurance &amp; Risk Advisory
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5 text-blue-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>Email</span>
            </a>

            <a
              href={PERSONAL_INFO.cvDownloadPath}
              download="Ashutosh_Kumar_CV.pdf"
              className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-blue-400" />
              <span>Download CV</span>
            </a>

            <button
              onClick={scrollToTop}
              type="button"
              className="p-2 rounded-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer ml-auto md:ml-2"
              title="Return to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-300">
          <div>
            &copy; 2026 Ashutosh Kumar. All rights reserved.
          </div>
          <div className="text-[11px] text-slate-300">
            Professional Portfolio • Built for Articleship Recruitment in Audit &amp; Assurance
          </div>
        </div>
      </div>
    </footer>
  );
};
