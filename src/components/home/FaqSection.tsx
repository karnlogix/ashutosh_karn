import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOMEPAGE_FAQS } from '../../data/homeData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(HOMEPAGE_FAQS[0].id);

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101C35] leading-tight">
              Practical Answers on Tax, GST &amp; Bookkeeping
            </h2>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Clear, factual answers to the questions clients ask most before starting an
              engagement.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {HOMEPAGE_FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#101C35] group-hover:text-[#2457D6] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#2457D6]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="pb-5 pr-6 text-sm leading-relaxed text-slate-600"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
