import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../../config/siteConfig';

export function PricingPreviewSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#F7F9FC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
              TRANSPARENT ENGAGEMENTS
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#101C35] leading-tight">
              Clear Scope-Based Pricing Structure
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Fees are quoted upfront in writing based on your entity type, monthly transaction
              volume, and filing scope—never hidden behind surprise add-ons.
            </p>
          </div>

          <Link
            to="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2] whitespace-nowrap"
          >
            <span>View Full Pricing Guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1.5">{tier.billingCycle}</p>
                <h3 className="font-display text-base font-bold text-[#101C35]">{tier.name}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{tier.subtitle}</p>

                <div className="my-5 py-4 border-y border-slate-100">
                  {tier.configuredPrice ? (
                    <div>
                      <span className="text-xs text-slate-500 block">Starting from</span>
                      <span className="font-mono tabular-nums text-2xl font-bold text-[#101C35]">
                        {tier.configuredPrice}
                      </span>
                    </div>
                  ) : (
                    <div>
                      <p className="font-display text-base font-bold text-[#101C35]">
                        {tier.placeholderLabel}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {tier.scopeNote}
                      </p>
                    </div>
                  )}
                </div>

                <ul className="space-y-2.5 text-xs text-slate-700">
                  {tier.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-[#2457D6] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  to={`/contact?service=${encodeURIComponent(tier.serviceQueryValue)}`}
                  className="inline-flex items-center justify-center w-full px-4 py-2.5 text-xs font-semibold text-[#101C35] bg-slate-100 hover:bg-[#101C35] hover:text-white rounded-md transition-colors whitespace-nowrap"
                >
                  Request Scope Quote
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Customised Solution Note */}
        <div className="mt-8 bg-white border border-slate-200 rounded-lg px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#101C35]">
            Need a customised solution? Contact us for a quote tailored to your monthly volume and
            compliance calendar.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request Custom Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
