import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, FileCheck2, Info, ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ServiceIcon } from '../components/common/ServiceIcon';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { SERVICES, getServiceBySlug } from '../data/servicesData';
import { SITE_CONFIG } from '../config/siteConfig';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  const jsonLd = useMemo(() => {
    if (!service) return undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.seoDescription,
        provider: {
          '@type': 'ProfessionalService',
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.domain,
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${SITE_CONFIG.domain}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: `${SITE_CONFIG.domain}/services/${service.slug}`,
          },
        ],
      },
    ];
  }, [service]);

  if (!service) {
    return <NotFoundPage />;
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        jsonLd={jsonLd}
      />

      {/* Service Hero Band */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#EEF4FF] text-[#2457D6]">
                  <ServiceIcon name={service.icon} className="w-5 h-5" />
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Service {service.number} &middot; {service.category}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-2xl">
                {service.overview}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.dropdownValue)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
                >
                  <span>Discuss {service.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] text-sm font-semibold text-[#101C35] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors"
                >
                  View Pricing Approach
                </Link>
              </div>
            </div>

            {/* Sidebar Quick Summary Card */}
            <aside className="lg:col-span-4 bg-[#F7F9FC] border border-slate-200 rounded-lg p-6">
              <h2 className="font-display text-sm font-bold text-[#101C35] mb-3">
                Who This Service Fits Best
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {service.whoIsItFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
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

      {/* Main Content Body */}
      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Regulatory / Statutory Scope Notice (prominently displayed when present) */}
          {service.regulatoryNote && (
            <div className="bg-white border border-slate-300 rounded-lg p-5 sm:p-6 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-[#101C35] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-bold text-[#101C35]">
                  Scope &amp; Regulatory Compliance Note
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                  {service.regulatoryNote}
                </p>
              </div>
            </div>
          )}

          {/* Detailed Deliverables */}
          <div>
            <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
              WHAT IS INCLUDED
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35] mb-6">
              Scope &amp; Key Deliverables
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.detailedDeliverables.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6"
                >
                  <p className="font-mono text-xs font-semibold text-[#2457D6] mb-1.5">
                    {String(idx + 1).padStart(2, '0')}.
                  </p>
                  <h3 className="font-display text-base font-bold text-[#101C35] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Documents Checklist & Execution Process */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-4">
                <FileCheck2 className="w-5 h-5 text-[#2457D6]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#101C35]">
                  Typical Documents Required
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-600">
                {service.documentsChecklist.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-[#101C35] mb-4">
                How We Execute This Engagement
              </h2>
              <ol className="space-y-4">
                {service.workflowSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3.5 text-sm text-slate-600">
                    <span className="font-mono text-xs font-bold text-[#2457D6] mt-0.5 shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Service FAQs */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#101C35] mb-5">
              Common Questions About {service.title}
            </h2>
            <div className="divide-y divide-slate-200">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="font-display text-sm sm:text-base font-semibold text-[#101C35]">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Services Internal Linking */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="font-display text-xl font-bold text-[#101C35]">
                Explore Related Services
              </h2>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>All Services</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="bg-white border border-slate-200 hover:border-[#2457D6] rounded-lg p-5 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-slate-500">{item.category}</p>
                    <h3 className="font-display text-sm font-bold text-[#101C35] mt-1">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2457D6] mt-4">
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
