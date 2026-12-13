import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  SOFTWARE_COMPARISON_ROWS,
  ERP_PLATFORMS,
  ERP_INDEPENDENCE_NOTICE,
  ErpPlatformId,
} from '../../data/erpSolutionsData';
import { SoftwareBrandMark } from './SoftwareBrandMark';

type FocusOption = 'all' | ErpPlatformId;

export function SoftwareComparisonSection() {
  const [focusPlatform, setFocusPlatform] = useState<FocusOption>('all');

  const isHighlighted = (id: ErpPlatformId) => focusPlatform === id;
  const isDimmed = (id: ErpPlatformId) => focusPlatform !== 'all' && focusPlatform !== id;

  return (
    <section
      id="software-comparison"
      className="py-16 lg:py-24 bg-[#F7F9FC] border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Highlight Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              OBJECTIVE PLATFORM COMPARISON
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#101C35] leading-tight">
              Tally Prime vs. Zoho Books vs. Odoo ERP
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              A side-by-side functional comparison based on official product architecture so you
              can evaluate deployment style, GST readiness, inventory depth, and extensibility.
            </p>
          </div>

          {/* Interactive Focus Filter */}
          <div
            role="tablist"
            aria-label="Highlight platform in comparison"
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-md self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'Compare All' },
                { id: 'tally-prime', label: 'Tally Prime' },
                { id: 'zoho-books', label: 'Zoho Books' },
                { id: 'odoo-erp', label: 'Odoo ERP' },
              ] as const
            ).map((tab) => {
              const active = focusPlatform === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFocusPlatform(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#101C35] text-white'
                      : 'text-slate-600 hover:text-[#101C35] hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Matrix View (lg and above) */}
        <div className="hidden lg:block bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse table-fixed">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F7F9FC]">
                <th className="w-[19%] px-5 py-5 text-xs font-semibold tracking-wider text-slate-500 uppercase align-bottom">
                  Comparison Criteria
                </th>
                <th
                  className={`w-[27%] px-5 py-5 border-l border-slate-200 align-top transition-opacity ${
                    isHighlighted('tally-prime') ? 'bg-[#EEF4FF]/70' : ''
                  } ${isDimmed('tally-prime') ? 'opacity-50' : ''}`}
                >
                  <SoftwareBrandMark platform="tally-prime" size="sm" />
                  <Link
                    to="/solutions/tally-prime"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                  >
                    <span>Explore Tally Prime</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </th>
                <th
                  className={`w-[27%] px-5 py-5 border-l border-slate-200 align-top transition-opacity ${
                    isHighlighted('zoho-books') ? 'bg-[#EEF4FF]/70' : ''
                  } ${isDimmed('zoho-books') ? 'opacity-50' : ''}`}
                >
                  <SoftwareBrandMark platform="zoho-books" size="sm" />
                  <Link
                    to="/solutions/zoho-books"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                  >
                    <span>Explore Zoho Books</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </th>
                <th
                  className={`w-[27%] px-5 py-5 border-l border-slate-200 align-top transition-opacity ${
                    isHighlighted('odoo-erp') ? 'bg-[#EEF4FF]/70' : ''
                  } ${isDimmed('odoo-erp') ? 'opacity-50' : ''}`}
                >
                  <SoftwareBrandMark platform="odoo-erp" size="sm" />
                  <Link
                    to="/solutions/odoo-erp"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                  >
                    <span>Explore Odoo ERP</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {SOFTWARE_COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                  <th
                    scope="row"
                    className="px-5 py-4 font-display text-xs sm:text-sm font-bold text-[#101C35] align-top bg-[#F7F9FC]/60"
                  >
                    {row.criterion}
                  </th>
                  <td
                    className={`px-5 py-4 text-xs sm:text-[13.5px] leading-relaxed text-slate-700 border-l border-slate-200 align-top transition-opacity ${
                      isHighlighted('tally-prime') ? 'bg-[#EEF4FF]/40' : ''
                    } ${isDimmed('tally-prime') ? 'opacity-45' : ''}`}
                  >
                    {row.tallyPrime}
                  </td>
                  <td
                    className={`px-5 py-4 text-xs sm:text-[13.5px] leading-relaxed text-slate-700 border-l border-slate-200 align-top transition-opacity ${
                      isHighlighted('zoho-books') ? 'bg-[#EEF4FF]/40' : ''
                    } ${isDimmed('zoho-books') ? 'opacity-45' : ''}`}
                  >
                    {row.zohoBooks}
                  </td>
                  <td
                    className={`px-5 py-4 text-xs sm:text-[13.5px] leading-relaxed text-slate-700 border-l border-slate-200 align-top transition-opacity ${
                      isHighlighted('odoo-erp') ? 'bg-[#EEF4FF]/40' : ''
                    } ${isDimmed('odoo-erp') ? 'opacity-45' : ''}`}
                  >
                    {row.odooErp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Responsive Cards View (below lg) */}
        <div className="lg:hidden space-y-4">
          {SOFTWARE_COMPARISON_ROWS.map((row) => (
            <div
              key={row.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden"
            >
              <div className="bg-[#F7F9FC] px-4 py-3 border-b border-slate-200">
                <h3 className="font-display text-sm font-bold text-[#101C35]">{row.criterion}</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {(focusPlatform === 'all' || focusPlatform === 'tally-prime') && (
                  <div className="p-4">
                    <p className="text-xs font-bold text-[#1B4D9B] mb-1">Tally Prime</p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {row.tallyPrime}
                    </p>
                  </div>
                )}
                {(focusPlatform === 'all' || focusPlatform === 'zoho-books') && (
                  <div className="p-4">
                    <p className="text-xs font-bold text-[#226DB4] mb-1">Zoho Books</p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {row.zohoBooks}
                    </p>
                  </div>
                )}
                {(focusPlatform === 'all' || focusPlatform === 'odoo-erp') && (
                  <div className="p-4">
                    <p className="text-xs font-bold text-[#714B67] mb-1">Odoo ERP</p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {row.odooErp}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Official Documentation & Verification Footnote */}
        <div className="mt-6 bg-white border border-slate-200 rounded-lg p-5 space-y-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="font-semibold text-[#101C35]">Verify Official Vendor Specs:</span>
            {ERP_PLATFORMS.map((p) => (
              <a
                key={p.id}
                href={p.officialDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#2457D6] hover:text-[#1B46B2] font-medium"
              >
                <span>{p.name} Docs</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500">
            Capabilities, plan limits, and official software subscription/licensing fees are
            controlled by each respective vendor and change periodically. {ERP_INDEPENDENCE_NOTICE}
          </p>
        </div>
      </div>
    </section>
  );
}
