import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, Info, ArrowLeft, Layers } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SoftwareBrandMark } from '../components/erp/SoftwareBrandMark';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import {
  getErpPlatformBySlug,
  ERP_INDEPENDENCE_NOTICE,
} from '../data/erpSolutionsData';
import { SITE_CONFIG } from '../config/siteConfig';

const ZOHO_ECOSYSTEM_APPS = [
  {
    name: 'Zoho CRM',
    detail: 'Sync customer accounts, sales quotes, and invoice statuses between sales and finance teams.',
  },
  {
    name: 'Zoho Inventory',
    detail: 'Connect multi-warehouse stock movements, sales orders, and purchase bills to core accounting.',
  },
  {
    name: 'Zoho Expense',
    detail: 'Automate employee receipt capture, approvals, and reimbursement postings into expense ledgers.',
  },
  {
    name: 'Zoho Payroll & Analytics',
    detail: 'Streamline salary journal entries (where active) and build deeper visual management dashboards.',
  },
];

export function ZohoBooksPage() {
  const platform = getErpPlatformBySlug('zoho-books')!;

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Zoho Books Solutions',
        description: platform.seoDescription,
        provider: {
          '@type': 'ProfessionalService',
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.domain,
        },
        areaServed: { '@type': 'Country', name: 'India' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Accounting Software & ERP',
            item: `${SITE_CONFIG.domain}/solutions/accounting-software-erp`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Zoho Books Solutions',
            item: `${SITE_CONFIG.domain}/solutions/zoho-books`,
          },
        ],
      },
    ],
    [platform.seoDescription],
  );

  return (
    <>
      <SeoHead
        title={platform.seoTitle}
        description={platform.seoDescription}
        path="/solutions/zoho-books"
        jsonLd={jsonLd}
      />

      {/* Hero Band */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Software & ERP', to: '/solutions/accounting-software-erp' },
              { label: 'Zoho Books Solutions' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <SoftwareBrandMark platform="zoho-books" size="lg" />

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
                Zoho Books Setup, Migration &amp; Cloud Accounting Automation
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-2xl">
                {platform.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(platform.dropdownValue)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
                >
                  <span>Request Zoho Books Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/solutions/accounting-software-erp#software-comparison"
                  className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] text-sm font-semibold text-[#101C35] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors"
                >
                  Compare with Tally &amp; Odoo
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-[#F7F9FC] border border-slate-200 rounded-lg p-6">
              <h2 className="font-display text-sm font-bold text-[#101C35] mb-3.5">
                Ideal Business Profiles
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {platform.targetCustomers.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#226DB4] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Core Zoho Books Services */}
      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              COMPLETE ZOHO BOOKS CAPABILITIES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35] mb-7">
              What We Configure &amp; Automate in Zoho Books
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {platform.services.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <p className="font-mono text-xs font-semibold text-[#226DB4] mb-2">
                    {String(idx + 1).padStart(2, '0')}.
                  </p>
                  <h3 className="font-display text-base font-bold text-[#101C35] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Zoho Ecosystem Integration Highlight */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-2">
              <Layers className="w-5 h-5 text-[#226DB4]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#101C35]">
                Connected Zoho Ecosystem Integration Support
              </h2>
            </div>
            <p className="text-sm text-slate-600 mb-6 max-w-3xl leading-relaxed">
              Where supported by your active Zoho subscription tier, we configure native data
              flows so accounting stays synchronized with your commercial and operational Zoho
              apps.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ZOHO_ECOSYSTEM_APPS.map((app) => (
                <div
                  key={app.name}
                  className="bg-[#F7F9FC] border border-slate-200 rounded-md p-5"
                >
                  <h3 className="font-display text-sm font-bold text-[#101C35] mb-1.5">
                    {app.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{app.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Implementation Phases */}
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              STRUCTURED ROLLOUT
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35] mb-7">
              Four-Stage Zoho Books Implementation Flow
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {platform.implementationPhases.map((step) => (
                <div
                  key={step.phase}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <p className="font-mono text-xl font-bold text-[#226DB4] mb-3">{step.phase}</p>
                  <h3 className="font-display text-base font-bold text-[#101C35] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#101C35] mb-5">
              Frequently Asked Questions &mdash; Zoho Books
            </h2>
            <div className="divide-y divide-slate-200">
              {platform.faqs.map((faq) => (
                <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="font-display text-sm sm:text-base font-semibold text-[#101C35]">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Official Reference & Independence Notice */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 sm:p-6 space-y-3">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#101C35] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {ERP_INDEPENDENCE_NOTICE}
                </p>
                <a
                  href={platform.officialDocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                >
                  <span>{platform.officialDocLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Cross-navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Link
              to="/solutions/accounting-software-erp"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] hover:text-[#2457D6]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Software &amp; ERP Solutions</span>
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link to="/solutions/tally-prime" className="text-[#2457D6] hover:text-[#1B46B2]">
                Tally Prime Solutions &rarr;
              </Link>
              <Link to="/solutions/odoo-erp" className="text-[#2457D6] hover:text-[#1B46B2]">
                Odoo ERP Solutions &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
