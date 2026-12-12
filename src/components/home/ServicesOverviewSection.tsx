import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, ServiceItem } from '../../data/servicesData';
import { ServiceIcon } from '../common/ServiceIcon';

const CATEGORIES: Array<'All' | ServiceItem['category']> = [
  'All',
  'Accounting & Reporting',
  'Taxation & GST',
  'Compliance & Advisory Support',
];

export function ServicesOverviewSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceItem['category']>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section className="py-16 lg:py-24 bg-[#F7F9FC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
              CORE CAPABILITIES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#101C35] leading-tight">
              Professional Services to Simplify Your Finances
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Structured execution across day-to-day bookkeeping, indirect and direct tax
              compliance, regulatory calendars, and decision-ready management reporting.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-md self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#101C35] text-white'
                      : 'text-slate-600 hover:text-[#101C35] hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.slug}
              className="bg-white border border-slate-200 hover:border-slate-300 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#EEF4FF] text-[#2457D6]">
                    <ServiceIcon name={service.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {service.number} · {service.category}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#101C35] tracking-tight">
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#2457D6] transition-colors"
                  >
                    {service.title}
                  </Link>
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                  {service.shortDescription}
                </p>

                <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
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

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C35] hover:text-[#2457D6] transition-colors whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.dropdownValue)}`}
                  className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-[#2457D6] bg-[#EEF4FF] hover:bg-[#2457D6] hover:text-white rounded-md transition-colors whitespace-nowrap"
                >
                  Get in Touch
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
