import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { HERO_TRUST_POINTS } from '../../data/homeData';
import { FinancialDashboardPreview } from './FinancialDashboardPreview';

export function HeroSection() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Two-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6]">
              ACCOUNTING | TAXATION | BUSINESS COMPLIANCE
            </p>

            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold tracking-tight text-[#101C35] leading-[1.12]">
              Your Business Deserves Better Financial Clarity.
            </h1>

            <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-xl">
              From bookkeeping and GST compliance to income tax preparation and financial
              reporting, get reliable financial and compliance support to keep your business
              organised and moving forward.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center px-6 py-3 min-h-[46px] text-sm font-semibold text-[#101C35] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors whitespace-nowrap"
              >
                Explore Services
              </Link>
            </div>

            <p className="text-xs text-slate-500 pt-1">
              Serving Indian individuals, freelancers, startups, LLPs &amp; SMEs · Pan-India remote
              support
            </p>
          </div>

          {/* Right Column: Financial Dashboard Visual */}
          <div className="lg:col-span-6 w-full min-w-0">
            <FinancialDashboardPreview />
          </div>
        </div>

        {/* Full-Width 4-Column Trust Strip Below Hero Split */}
        <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_TRUST_POINTS.map((point) => (
            <div key={point.title} className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-sm bg-[#EEF4FF] text-[#2457D6] shrink-0">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#101C35]">{point.title}</p>
                <p className="text-xs leading-relaxed text-slate-600 mt-1">{point.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
