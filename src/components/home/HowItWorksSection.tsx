import React from 'react';
import { HOW_IT_WORKS } from '../../data/homeData';

export function HowItWorksSection() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
            ENGAGEMENT PROCESS
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#101C35] leading-tight">
            How We Work Together
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            A straightforward four-step workflow designed to eliminate guesswork and keep you
            informed from first conversation to final deliverable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="bg-[#F7F9FC] border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-2xl font-bold text-[#2457D6] tabular-nums mb-4">
                  {item.step}
                </p>
                <h3 className="font-display text-base font-bold text-[#101C35] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
