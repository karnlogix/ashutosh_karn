import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Mail, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  SITE_CONFIG,
  getMailtoUrl,
  getWhatsAppUrl,
  isWhatsAppConfigured,
} from '../../config/siteConfig';

export function WhatsAppFloat() {
  const [showSetupNotice, setShowSetupNotice] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const configured = isWhatsAppConfigured();
  const whatsappUrl = getWhatsAppUrl();

  useEffect(() => {
    if (!showSetupNotice) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setShowSetupNotice(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSetupNotice(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showSetupNotice]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!configured) {
      e.preventDefault();
      setShowSetupNotice((prev) => !prev);
    }
  };

  return (
    <div
      ref={popoverRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5"
    >
      {showSetupNotice && !configured && (
        <div
          role="dialog"
          aria-label="WhatsApp Direct Contact Information"
          className="w-[300px] sm:w-[320px] rounded-lg bg-white border border-slate-200 shadow-lg p-4 text-left"
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-sm font-semibold text-[#101C35]">
              Direct Consultation Options
            </p>
            <button
              type="button"
              onClick={() => setShowSetupNotice(false)}
              className="p-1 text-slate-400 hover:text-[#101C35] rounded"
              aria-label="Close notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 mb-3">
            WhatsApp direct chat will activate once the business WhatsApp number is configured.
            In the meantime, reach out directly by email or the consultation form.
          </p>
          <div className="flex flex-col gap-2">
            <a
              href={getMailtoUrl(
                'Accounting & Compliance Consultation',
                SITE_CONFIG.contact.whatsappMessage,
              )}
              className="inline-flex items-center justify-center gap-2 w-full px-3.5 py-2 text-xs font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email {SITE_CONFIG.contact.email}</span>
            </a>
            <Link
              to="/contact"
              onClick={() => setShowSetupNotice(false)}
              className="inline-flex items-center justify-center gap-1.5 w-full px-3.5 py-2 text-xs font-semibold text-[#101C35] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
            >
              <span>Open Consultation Form</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <a
        href={whatsappUrl}
        target={configured ? '_blank' : undefined}
        rel={configured ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        aria-label="Chat on WhatsApp"
        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md bg-[#101C35] hover:bg-[#1B2A4A] text-white text-xs sm:text-sm font-semibold shadow-md border border-slate-700/40 transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
