import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, UserCheck, Laptop, Rocket, Building } from 'lucide-react';
import { WHO_WE_SERVE } from '../../data/homeData';

const SEGMENT_ICONS = {
  individuals: UserCheck,
  freelancers: Laptop,
  startups: Rocket,
  smes: Building,
} as const;

export function WhoWeServeSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#F7F9FC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
            CLIENT PROFILES
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#101C35] leading-tight">
            Tailored Support Across Every Business Stage
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Whether you are filing a personal income tax return or managing monthly books, GST,
            and TDS for a growing entity, engagements are calibrated to your actual volume.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHO_WE_SERVE.map((segment) => {
            const Icon = SEGMENT_ICONS[segment.id as keyof typeof SEGMENT_ICONS] || Building;
            return (
              <div
                key={segment.id}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#101C35] text-white shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#101C35]">
                      {segment.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600">{segment.summary}</p>

                  <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-700">
                    {segment.services.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="text-[#2457D6] font-semibold" aria-hidden="true">
                          &ndash;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    to={`/services/${segment.recommendedSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2] transition-colors"
                  >
                    <span>Explore Relevant Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
