import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { SoftwareBrandMark } from './SoftwareBrandMark';

const DECISION_GUIDES = [
  {
    platform: 'tally-prime' as const,
    slug: 'tally-prime',
    guidance:
      'Tally Prime is an option for businesses needing established accounting and inventory workflows, strong multi-godown stock tracking, and dependable Indian GST reporting.',
  },
  {
    platform: 'zoho-books' as const,
    slug: 'zoho-books',
    guidance:
      'Zoho Books is an option for businesses seeking cloud-based accounting, automated invoicing, bank feeds, and smooth integration with the Zoho ecosystem.',
  },
  {
    platform: 'odoo-erp' as const,
    slug: 'odoo-erp',
    guidance:
      'Odoo is an option for businesses seeking integrated ERP workflows across multiple departments—connecting Accounting with Sales, Purchase, Inventory, CRM, and Projects.',
  },
];

export function SoftwareSelectionSection() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Explanation & CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#2457D6]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>SOFTWARE SELECTION CONSULTATION</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101C35] leading-tight">
              Not Sure Which Accounting Software Is Right for Your Business?
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Choosing software purely on popularity often leads to under-used subscriptions or
              expensive migrations later. Because we work independently across Tally Prime, Zoho
              Books, and Odoo—without vendor sales quotas—we evaluate options strictly around your
              accounting volume, inventory complexity, and team workflow.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              Get objective assistance with{' '}
              <strong className="text-[#101C35]">
                software evaluation, configuration, and implementation planning
              </strong>{' '}
              before you commit to a platform.
            </p>

            <div className="pt-2">
              <Link
                to="/contact?service=Software%20Selection%20Consultation"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Book Software Selection Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Decision Cards */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border border-slate-200 rounded-lg bg-[#F7F9FC] overflow-hidden">
            {DECISION_GUIDES.map((item) => (
              <div
                key={item.platform}
                className="p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2 max-w-xl">
                  <SoftwareBrandMark platform={item.platform} size="sm" />
                  <p className="text-sm text-slate-600 leading-relaxed">{item.guidance}</p>
                </div>
                <Link
                  to={`/solutions/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2457D6] hover:text-[#1B46B2] whitespace-nowrap shrink-0"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
