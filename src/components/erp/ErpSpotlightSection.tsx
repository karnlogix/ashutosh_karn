import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Workflow } from 'lucide-react';
import { ERP_PLATFORMS, ERP_INDEPENDENCE_NOTICE } from '../../data/erpSolutionsData';
import { SoftwareBrandMark } from './SoftwareBrandMark';

interface ErpSpotlightSectionProps {
  showHubLink?: boolean;
}

export function ErpSpotlightSection({ showHubLink = true }: ErpSpotlightSectionProps) {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              ACCOUNTING SOFTWARE &amp; ERP SOLUTIONS
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#101C35] leading-tight">
              Smart Accounting. Smarter Business Operations.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Move beyond traditional bookkeeping with technology-driven accounting and ERP
              solutions. From Tally Prime and Zoho Books to Odoo ERP, get support in configuring
              and streamlining your business financial operations.
            </p>
          </div>

          {showHubLink && (
            <Link
              to="/solutions/accounting-software-erp"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2] whitespace-nowrap shrink-0"
            >
              <span>Compare All Platforms</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Three Premium Software Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ERP_PLATFORMS.map((platform) => (
            <article
              key={platform.id}
              className="bg-[#F7F9FC] border border-slate-200 hover:border-slate-300 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="pb-4 mb-5 border-b border-slate-200/80 flex items-center justify-between gap-3">
                  <SoftwareBrandMark platform={platform.id} size="md" />
                </div>

                <h3 className="font-display text-base font-bold text-[#101C35] leading-snug">
                  {platform.tagline}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mt-2">
                  {platform.homeCardDescription}
                </p>

                <ul className="mt-5 pt-4 border-t border-slate-200/70 space-y-2.5">
                  {platform.homeCardServices.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/solutions/${platform.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] hover:text-[#2457D6] transition-colors whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(platform.dropdownValue)}`}
                  className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors whitespace-nowrap"
                >
                  Request Consultation
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Automation & Integration Sub-Banner */}
        <div className="mt-8 bg-[#101C35] text-white rounded-lg p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5 max-w-2xl">
            <span className="mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/10 text-blue-300 shrink-0">
              <Workflow className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-blue-300">
                AUTOMATION &amp; INTEGRATION SERVICES
              </p>
              <h3 className="font-display text-lg font-bold text-white mt-1">
                Accounting, Taxation, Compliance &amp; Business Automation &mdash; All Under One
                Roof.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Need Excel-to-accounting imports, API integrations, custom financial reports,
                automated reconciliation workflows, or Odoo customisation?
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/solutions/automation-integrations"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-[#101C35] bg-white hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
            >
              <span>Explore Automation Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Independent Consultancy Trademark Disclosure */}
        <p className="mt-5 text-[11px] leading-relaxed text-slate-500">
          {ERP_INDEPENDENCE_NOTICE}
        </p>
      </div>
    </section>
  );
}
