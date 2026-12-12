import React from 'react';
import { WHY_CHOOSE_US } from '../../data/homeData';

export function WhyChooseUsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
            WORKING STANDARDS
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#101C35] leading-tight">
            Financial Support Built Around Your Business.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            A disciplined, client-first service model grounded in clarity, confidentiality, and
            consistent documentation—without opaque processes or inflated promises.
          </p>
        </div>

        {/* Hairline Editorial Grid — Avoids Repetitive Card Clutter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {WHY_CHOOSE_US.map((item) => (
            <div key={item.number} className="pt-6 border-t border-slate-200">
              <p className="font-mono text-xs font-semibold text-[#2457D6] mb-2.5">
                {item.number}.
              </p>
              <h3 className="font-display text-lg font-bold text-[#101C35] mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
