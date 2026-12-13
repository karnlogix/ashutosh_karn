import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ErpSpotlightSection } from '../components/erp/ErpSpotlightSection';
import { SoftwareComparisonSection } from '../components/erp/SoftwareComparisonSection';
import { SoftwareSelectionSection } from '../components/erp/SoftwareSelectionSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import {
  ERP_TARGET_CUSTOMERS,
  AUTOMATION_SERVICES,
} from '../data/erpSolutionsData';
import { SITE_CONFIG } from '../config/siteConfig';

export function AccountingSoftwareErpPage() {
  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Accounting Software & ERP Solutions',
        description:
          'Independent setup, configuration, data migration, automation, and accounting advisory for Tally Prime, Zoho Books, and Odoo ERP in India.',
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
            name: 'Accounting Software & ERP Solutions',
            item: `${SITE_CONFIG.domain}/solutions/accounting-software-erp`,
          },
        ],
      },
    ],
    [],
  );

  return (
    <>
      <SeoHead
        title="Accounting Software & ERP Solutions: Tally Prime, Zoho Books & Odoo ERP | Ashutosh Karn"
        description="Technology-enabled accounting, ERP configuration, data migration, and workflow automation for Tally Prime, Zoho Books, and Odoo ERP across Indian SMEs and startups."
        path="/solutions/accounting-software-erp"
        jsonLd={jsonLd}
      />

      {/* Hub Hero */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: 'Accounting Software & ERP Solutions' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6]">
                ACCOUNTING SOFTWARE &amp; ERP SOLUTIONS
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#101C35] leading-[1.12]">
                Accounting, Taxation, Compliance &amp; Business Automation &mdash; All Under One
                Roof.
              </h1>
              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                Modern businesses need more than retroactive data entry. We help you evaluate,
                configure, migrate, and streamline Tally Prime, Zoho Books, and Odoo ERP around
                clean Indian accounting standards, GST workflows, and actionable reporting.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/contact?service=Software%20Selection%20Consultation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
                >
                  <span>Discuss Your Software Setup</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#software-comparison"
                  className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] text-sm font-semibold text-[#101C35] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors"
                >
                  Compare Tally, Zoho &amp; Odoo
                </a>
              </div>
            </div>

            {/* Target Customers Panel */}
            <aside className="lg:col-span-4 bg-[#F7F9FC] border border-slate-200 rounded-lg p-6">
              <h2 className="font-display text-sm font-bold text-[#101C35] mb-3.5">
                Who We Support
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {ERP_TARGET_CUSTOMERS.map((customer) => (
                  <li key={customer} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{customer}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Platforms Showcase */}
      <ErpSpotlightSection showHubLink={false} />

      {/* Interactive Comparison Matrix */}
      <SoftwareComparisonSection />

      {/* Software Selection Consultation */}
      <SoftwareSelectionSection />

      {/* Automation & Integration Preview */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
                BEYOND STANDARD SETUP
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
                Automation &amp; Integration Services
              </h2>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                Reduce manual spreadsheet effort by connecting billing tools, bank statements,
                Excel workbooks, and ERP reports into structured workflows.
              </p>
            </div>
            <Link
              to="/solutions/automation-integrations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2] whitespace-nowrap"
            >
              <span>View All Automation Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AUTOMATION_SERVICES.slice(0, 6).map((item) => (
              <div
                key={item.number}
                className="bg-white border border-slate-200 rounded-lg p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#2457D6] mb-1.5">
                  {item.number}.
                </p>
                <h3 className="font-display text-base font-bold text-[#101C35] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
