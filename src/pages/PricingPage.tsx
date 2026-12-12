import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { PRICING_TIERS } from '../config/siteConfig';

const SCOPE_FACTORS = [
  {
    title: 'Entity Structure',
    detail:
      'Compliance complexity differs across salaried individuals, sole proprietorships, partnerships, LLPs, and private limited entities.',
  },
  {
    title: 'Monthly Transaction Volume',
    detail:
      'Number of monthly sales invoices, vendor bills, bank accounts, and payment gateway settlement streams.',
  },
  {
    title: 'Filing Frequency & Registrations',
    detail:
      'Monthly vs. QRMP GST filing, multi-state GSTINs, quarterly TDS forms (24Q/26Q/27Q), and export/LUT requirements.',
  },
  {
    title: 'Current State of Books',
    detail:
      'Whether books are maintained cleanly every month or require prior-period cleanup and reconciliation before filing.',
  },
];

export function PricingPage() {
  return (
    <>
      <SeoHead
        title="Pricing & Engagement Scope | Ashutosh Karn Accounting & Compliance"
        description="Transparent scope-based pricing framework for ITR assistance, GST compliance, monthly bookkeeping, and business compliance support in India."
        path="/pricing"
      />

      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]} />

          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              PRICING &amp; ENGAGEMENT MODELS
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
              Transparent, Scope-Aligned Fee Proposals
            </h1>
            <p className="text-base text-slate-600 mt-3.5 leading-relaxed">
              Every engagement starts with a clear written scope covering deliverables, timelines,
              and exact professional fees before work begins. Standard starting rates are published
              only once confirmed—no surprise add-ons or arbitrary estimates.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-slate-500">{tier.billingCycle}</span>
                    <Link
                      to={`/services/${tier.serviceSlug}`}
                      className="text-xs font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                    >
                      Service Details &rarr;
                    </Link>
                  </div>

                  <h2 className="font-display text-xl font-bold text-[#101C35]">{tier.name}</h2>
                  <p className="text-sm text-slate-600 mt-1.5">{tier.subtitle}</p>

                  <div className="my-6 py-5 border-y border-slate-100">
                    {tier.configuredPrice ? (
                      <div>
                        <span className="text-xs text-slate-500 block">Starting from</span>
                        <span className="font-mono tabular-nums text-3xl font-bold text-[#101C35]">
                          {tier.configuredPrice}
                        </span>
                      </div>
                    ) : (
                      <div>
                        <p className="font-display text-lg font-bold text-[#101C35]">
                          {tier.placeholderLabel}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {tier.scopeNote}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-[#101C35] mb-3">
                    Typical Scope Inclusions
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {tier.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Ideal for: {tier.idealFor}</span>
                  <Link
                    to={`/contact?service=${encodeURIComponent(tier.serviceQueryValue)}`}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Get Written Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Customised Solution Box */}
          <div className="mt-8 bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                Need a customised solution? Contact us for a quote.
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Bundle monthly bookkeeping, GST returns, TDS compliance, and MIS reporting under a
                single predictable monthly retainer.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#101C35] hover:bg-[#1B2A4A] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* What Determines Your Quote */}
      <section className="py-14 lg:py-18 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
              HOW QUOTES ARE PREPARED
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
              Four Factors That Determine Engagement Fees
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SCOPE_FACTORS.map((factor, i) => (
              <div key={factor.title} className="pt-5 border-t border-slate-200">
                <p className="font-mono text-xs font-semibold text-[#2457D6] mb-2">
                  0{i + 1}.
                </p>
                <h3 className="font-display text-base font-bold text-[#101C35] mb-1.5">
                  {factor.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{factor.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#F7F9FC] border border-slate-200 rounded-lg p-5 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#101C35] mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Government portal fees, statutory taxes, challans, and third-party statutory
              certification fees (where an independent practicing CA/CS sign-off is required by
              law) are always communicated separately and paid directly at actuals.
            </p>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
