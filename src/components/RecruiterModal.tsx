import React from 'react';
import { X, Download, Linkedin, Mail, Phone, MapPin, Award, ShieldCheck, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface RecruiterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterModal: React.FC<RecruiterModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-modal-title"
    >
      <div
        className="bg-white dark:bg-[#0E1626] border border-slate-300 dark:border-slate-700 max-w-lg w-full rounded-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B1426] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xs bg-blue-600 flex items-center justify-center font-serif font-bold text-base">
              AK
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-blue-300 font-semibold uppercase block">
                5-Second Recruiter Brief
              </span>
              <h2 id="recruiter-modal-title" className="font-serif text-lg font-bold">
                {PERSONAL_INFO.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xs text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-xs font-sans text-slate-700 dark:text-slate-300">
          {/* Status & Focus */}
          <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold">
                Status
              </span>
              <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1 mt-0.5">
                <Award className="w-3.5 h-3.5 text-blue-600" /> CA Candidate
              </span>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold block mt-0.5">
                Cleared Inter (May 2026) • 323 M
              </span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold">
                Location
              </span>
              <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500" /> West Delhi, New Delhi
              </span>
              <span className="text-[11px] text-slate-600 dark:text-slate-300 block mt-0.5">
                Eligible for Articleship
              </span>
            </div>
          </div>

          {/* Focus Disciplines */}
          <div>
            <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold mb-1">
              Target Disciplines:
            </span>
            <div className="p-2.5 rounded-xs bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100">
              Statutory Audit • Assurance • Risk Advisory • Financial Reporting
            </div>
          </div>

          {/* Academic Exemptions */}
          <div>
            <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold mb-1">
              CA Intermediate Distinctions:
            </span>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded-xs bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-900 font-mono text-[11px]">
                Cost &amp; Management Accounting (Exemption)
              </span>
              <span className="px-2 py-0.5 rounded-xs bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-900 font-mono text-[11px]">
                Advanced Accounting (Exemption)
              </span>
            </div>
          </div>

          {/* Core Tools */}
          <div>
            <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold mb-1">
              Core Technical Stack:
            </span>
            <div className="font-mono text-[11px] text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900 p-2 rounded-xs border border-slate-200 dark:border-slate-800">
              MS Excel • SAP S/4HANA Cloud • Tally Prime • Zoho Books • Generative AI
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <a
              href={PERSONAL_INFO.cvDownloadPath}
              download="Ashutosh_Kumar_CV.pdf"
              id="recruiter-modal-download-cv-btn"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xs bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] hover:bg-[#152340] dark:hover:bg-white font-semibold text-xs transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Official CV (PDF)</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="recruiter-modal-linkedin-btn"
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 font-semibold text-xs"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                id="recruiter-modal-email-btn"
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xs border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 font-semibold text-xs"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 dark:bg-[#0A101C] px-6 py-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-600 dark:text-slate-300">
          <span>Phone: {PERSONAL_INFO.phoneDisplay}</span>
          <button
            type="button"
            onClick={onClose}
            className="text-blue-700 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
          >
            Close Window [ESC]
          </button>
        </div>
      </div>
    </div>
  );
};
