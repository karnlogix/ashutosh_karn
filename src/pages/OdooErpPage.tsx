import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Info,
  ArrowLeft,
  BookOpenCheck,
  TrendingUp,
  ShoppingCart,
  Boxes,
  Users,
  ReceiptText,
  Wallet,
  FolderKanban,
} from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SoftwareBrandMark } from '../components/erp/SoftwareBrandMark';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import {
  getErpPlatformBySlug,
  ODOO_APPLICATIONS,
  ODOO_SCOPE_TIERS,
  ERP_INDEPENDENCE_NOTICE,
  OdooAppItem,
} from '../data/erpSolutionsData';
import { SITE_CONFIG } from '../config/siteConfig';

function OdooAppIcon({ iconKey }: { iconKey: OdooAppItem['iconKey'] }) {
  const cls = 'w-5 h-5';
  switch (iconKey) {
    case 'BookOpenCheck':
      return <BookOpenCheck className={cls} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'ShoppingCart':
      return <ShoppingCart className={cls} aria-hidden="true" />;
    case 'Boxes':
      return <Boxes className={cls} aria-hidden="true" />;
    case 'Users':
      return <Users className={cls} aria-hidden="true" />;
    case 'ReceiptText':
      return <ReceiptText className={cls} aria-hidden="true" />;
    case 'Wallet':
      return <Wallet className={cls} aria-hidden="true" />;
    case 'FolderKanban':
      return <FolderKanban className={cls} aria-hidden="true" />;
  }
}

export function OdooErpPage() {
  const platform = getErpPlatformBySlug('odoo-erp')!;

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Odoo ERP Solutions',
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
            name: 'Odoo ERP Solutions',
            item: `${SITE_CONFIG.domain}/solutions/odoo-erp`,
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
        path="/solutions/odoo-erp"
        jsonLd={jsonLd}
      />

      {/* Premium Executive Hero Band */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Software & ERP', to: '/solutions/accounting-software-erp' },
              { label: 'Odoo ERP Solutions' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <SoftwareBrandMark platform="odoo-erp" size="lg" />

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#101C35] leading-[1.12]">
                Odoo ERP Implementation for Unified Finance &amp; Business Operations
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-2xl">
                {platform.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(platform.dropdownValue)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
                >
                  <span>Schedule Odoo ERP Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/solutions/accounting-software-erp#software-comparison"
                  className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] text-sm font-semibold text-[#101C35] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors"
                >
                  Compare with Tally &amp; Zoho Books
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-[#F7F9FC] border border-slate-200 rounded-lg p-6">
              <h2 className="font-display text-sm font-bold text-[#101C35] mb-3.5">
                Who Benefits Most From Odoo ERP
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {platform.targetCustomers.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#714B67] mt-0.5 shrink-0"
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

      {/* Odoo Applications Grid (All 8 Required Apps) */}
      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#714B67] mb-2">
              CONNECTED ERP MODULES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
              Core Odoo Applications We Configure Together
            </h2>
            <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
              Instead of maintaining separate islands for CRM, inventory, procurement, and
              bookkeeping, Odoo connects operational transactions directly into your general
              ledger.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ODOO_APPLICATIONS.map((app) => (
              <div
                key={app.name}
                className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#714B67]/10 text-[#714B67] mb-4">
                  <OdooAppIcon iconKey={app.iconKey} />
                </div>
                <h3 className="font-display text-base font-bold text-[#101C35] mb-1.5">
                  {app.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{app.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clear Distinction: Standard Configuration vs Custom Development vs Third-Party Integration */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              TRANSPARENT ENGAGEMENT BOUNDARIES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
              Standard Configuration vs. Custom Development vs. Integrations
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
              Every Odoo project is scoped with clear separation between out-of-the-box
              configuration, bespoke module development, and external API integration work so
              budgets, timelines, and future upgradeability remain transparent.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ODOO_SCOPE_TIERS.map((tier) => (
              <div
                key={tier.tier}
                className="bg-[#F7F9FC] border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#714B67] mb-1.5">
                    {tier.tier}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#101C35] mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tier.scopeSummary}</p>

                  <ul className="mt-5 pt-4 border-t border-slate-200/80 space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {tier.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 16-Point Odoo ERP Services */}
      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              END-TO-END IMPLEMENTATION SCOPE
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35] mb-7">
              Odoo ERP Services &amp; Deliverables
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {platform.services.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-lg p-5"
                >
                  <p className="font-mono text-xs font-semibold text-[#714B67] mb-1.5">
                    {String(idx + 1).padStart(2, '0')}.
                  </p>
                  <h3 className="font-display text-sm font-bold text-[#101C35] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Implementation Phases */}
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              DELIVERY METHODOLOGY
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35] mb-7">
              Phased Odoo Implementation Approach
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {platform.implementationPhases.map((step) => (
                <div
                  key={step.phase}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <p className="font-mono text-xl font-bold text-[#714B67] mb-3">{step.phase}</p>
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
              Frequently Asked Questions &mdash; Odoo ERP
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

          {/* Official Docs & Independence Notice */}
          <div className="bg-white border border-slate-300 rounded-lg p-5 sm:p-6 space-y-3">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#101C35] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {ERP_INDEPENDENCE_NOTICE} Custom module development and third-party API
                  integrations are subject to hosting architecture (e.g., Odoo.sh or self-hosted
                  deployments; Odoo Online standard SaaS restricts custom Python modules).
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
              <Link
                to="/solutions/automation-integrations"
                className="text-[#2457D6] hover:text-[#1B46B2]"
              >
                Automation &amp; Integrations &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
