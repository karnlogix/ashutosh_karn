import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import {
  AUTOMATION_SERVICES,
  ERP_INDEPENDENCE_NOTICE,
} from '../data/erpSolutionsData';
import { SITE_CONFIG } from '../config/siteConfig';

export function AutomationIntegrationsPage() {
  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Accounting Automation & Integration Services',
        description:
          'Accounting workflow automation, Excel and accounting software integration, API integration, data import/export automation, custom financial reports, and Odoo customisation.',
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
            name: 'Automation & Integration Services',
            item: `${SITE_CONFIG.domain}/solutions/automation-integrations`,
          },
        ],
      },
    ],
    [],
  );

  return (
    <>
      <SeoHead
        title="Accounting Workflow Automation & ERP Integration Services | Ashutosh Karn"
        description="Streamline finance operations with accounting workflow automation, Excel-to-accounting templates, API integrations, custom financial reports, automated reconciliations, and Odoo customisation."
        path="/solutions/automation-integrations"
        jsonLd={jsonLd}
      />

      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Software & ERP', to: '/solutions/accounting-software-erp' },
              { label: 'Automation & Integration Services' },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6]">
              AUTOMATION &amp; INTEGRATION SERVICES
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
              Automate Repetitive Accounting Work &amp; Connect Your Financial Data
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-slate-600">
              Manual CSV formatting, repetitive invoice uploads, and disconnected bank or gateway
              spreadsheets drain hours every month and introduce avoidable errors. We design
              practical automation workflows, reconciliation templates, custom reports, and
              supported API integrations tailored to your accounting stack.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/contact?service=Accounting%20Automation%20%26%20Integration"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
              >
                <span>Discuss an Automation Workflow</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/solutions/accounting-software-erp"
                className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] text-sm font-semibold text-[#101C35] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors"
              >
                Explore Supported Platforms
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AUTOMATION_SERVICES.map((item) => (
              <article
                key={item.number}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#2457D6] mb-2">
                    {item.number}.
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#101C35]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                    {item.description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
                    {item.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <Check
                          className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-white border border-slate-300 rounded-lg p-5 sm:p-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#101C35] mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Technical Scope Disclosure: Automation, API integrations, and Odoo custom module
              development depend on the target platform’s subscription tier, available official
              APIs, and hosting architecture. Feasibility and scope are verified explicitly during
              initial discovery before implementation begins. {ERP_INDEPENDENCE_NOTICE}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Link
              to="/solutions/accounting-software-erp"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] hover:text-[#2457D6]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Software &amp; ERP Solutions</span>
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link to="/solutions/odoo-erp" className="text-[#2457D6] hover:text-[#1B46B2]">
                Odoo ERP Solutions &rarr;
              </Link>
              <Link to="/services/financial-reporting-mis" className="text-[#2457D6] hover:text-[#1B46B2]">
                Financial Reporting &amp; MIS &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
