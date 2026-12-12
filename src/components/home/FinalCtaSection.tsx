import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, isWhatsAppConfigured } from '../../config/siteConfig';

export function FinalCtaSection() {
  const whatsappConfigured = isWhatsAppConfigured();

  return (
    <section className="py-16 lg:py-20 bg-[#101C35] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-blue-300 mb-2.5">
              START A CONVERSATION
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              Let&apos;s Get Your Finances in Order.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
              Tell us what you need help with. We will discuss your requirements and the
              appropriate next steps.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {whatsappConfigured ? (
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            ) : (
              <Link
                to="/contact#direct-channels"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
