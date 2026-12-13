import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ServiceIcon } from '../components/common/ServiceIcon';
import { ErpSpotlightSection } from '../components/erp/ErpSpotlightSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { SERVICES, ServiceItem } from '../data/servicesData';

const CATEGORIES: Array<'All' | ServiceItem['category']> = [
  'All',
  'Accounting & Reporting',
  'Taxation & GST',
  'Compliance & Advisory Support',
];

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceItem['category']>('All');

  const visibleServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Accounting, GST, Income Tax, TDS & Compliance Services | Ashutosh Karn"
        description="Explore online bookkeeping, GST return assistance, ITR filing support, TDS compliance, ROC/LLP compliance coordination, audit preparation, and monthly MIS reporting in India."
        path="/services"
      />

      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />

          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              SERVICE PORTFOLIO
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
              Comprehensive Accounting, Tax &amp; Compliance Support
            </h1>
            <p className="text-base text-slate-600 mt-3.5 leading-relaxed">
              Practical, documentation-driven financial services structured for Indian individuals,
              freelancers, startups, partnerships, LLPs, and growing SMEs. Select any service below
              to review detailed deliverables, required documents, and scope notes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by practice area"
            className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-[#F7F9FC] border border-slate-200 rounded-md"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#101C35] text-white'
                      : 'text-slate-600 hover:text-[#101C35] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleServices.map((service) => (
              <article
                key={service.slug}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#EEF4FF] text-[#2457D6]">
                      <ServiceIcon name={service.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {service.number} &middot; {service.category}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-[#101C35]">
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#2457D6] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                    {service.overview}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-[#101C35] mb-2.5">Key Deliverables</p>
                    <ul className="space-y-2">
                      {service.cardDeliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                        >
                          <Check
                            className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] hover:text-[#2457D6]"
                  >
                    <span>View Full Service Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.dropdownValue)}`}
                    className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors whitespace-nowrap"
                  >
                    Request Consultation
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ErpSpotlightSection />
      <FinalCtaSection />
    </>
  );
}
