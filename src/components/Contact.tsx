import React, { useState } from 'react';
import { Mail, Phone, Linkedin, MapPin, Copy, Check, Download, ArrowUpRight, ShieldCheck, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#0B101D] border-t border-slate-200 dark:border-slate-800 relative w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading and Context */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-800 dark:text-blue-400">
                10 // Direct Engagement
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              Let&apos;s Connect.
            </h2>

            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              Open to connecting with professionals, recruiters, and teams working across audit, assurance, accounting,
              and risk advisory.
            </p>

            <div className="p-4 rounded-xs bg-slate-50 dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Articleship Opportunities &amp; Professional Discourse</span>
              </div>
              <p className="leading-relaxed">
                Available for formal interviews and technical assessment discussions for upcoming CA articleship
                intakes across Delhi NCR and leading national practices.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.cvDownloadPath}
                download="Ashutosh_Kumar_CV.pdf"
                id="contact-download-cv-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] hover:bg-[#152340] dark:hover:bg-white font-semibold text-xs transition-colors shadow-2xs"
              >
                <Download className="w-4 h-4" />
                <span>Download Curriculum Vitae (PDF)</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-linkedin-direct-btn"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-600" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Channels Cards */}
          <div className="lg:col-span-6 space-y-4 min-w-0">
            {/* Email Card */}
            <div className="p-4 sm:p-5 rounded-sm bg-slate-50 dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xs bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0">
                  <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold">
                    Email Correspondence
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
                  className="px-3 py-1.5 rounded-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="px-3 py-1.5 rounded-xs bg-blue-600 text-white hover:bg-blue-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                  <span>Send</span>
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-sm bg-slate-50 dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xs bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0">
                  <Phone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold">
                    Direct Telephone
                  </span>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {PERSONAL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'phone')}
                  className="px-3 py-1.5 rounded-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  title="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="px-3 py-1.5 rounded-xs bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Call
                </a>
              </div>
            </div>

            {/* LinkedIn & Location Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-sm bg-slate-50 dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 transition-colors flex items-start gap-3.5 group"
              >
                <div className="w-9 h-9 rounded-xs bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0">
                  <Linkedin className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold">
                    LinkedIn Network
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-1 mt-0.5">
                    {PERSONAL_INFO.linkedinHandle}
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </a>

              <div className="p-5 rounded-sm bg-slate-50 dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xs bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0">
                  <MapPin className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase block font-semibold">
                    Current Location
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block mt-0.5">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
