import React from 'react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SITE_CONFIG } from '../config/siteConfig';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Ashutosh Karn"
        description="Terms and Conditions governing use of AshutoshKarn.in and accounting, bookkeeping, taxation, and compliance support engagements."
        path="/terms-and-conditions"
      />

      <section className="bg-white border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]} />
          <p className="text-xs font-medium text-slate-500 mb-2">Last Updated: 2026</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101C35]">
            Terms &amp; Conditions
          </h1>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 space-y-7 text-sm sm:text-[15px] leading-relaxed text-slate-700">
            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using {SITE_CONFIG.domain}, you agree to be bound by these Terms
                &amp; Conditions. Browsing this website or submitting an initial inquiry does not by
                itself establish a formal client engagement.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                2. Scope of Services &amp; Written Engagement
              </h2>
              <p>
                All accounting, bookkeeping, GST/ITR/TDS preparation assistance, compliance
                coordination, and MIS reporting engagements are governed by an explicit written
                scope, timeline, and fee agreement confirmed before execution begins. All services
                are subject to applicable Indian laws, professional regulations, and statutory
                eligibility requirements.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                3. Client Responsibility for Source Information
              </h2>
              <p>
                Clients remain solely responsible for the accuracy, completeness, and authenticity
                of all invoices, bank statements, vouchers, payroll registers, and disclosures
                provided for bookkeeping or return preparation. Timely delivery of filings depends
                on receiving complete source documents within agreed cut-off dates.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                4. Statutory Fees, Taxes &amp; Third-Party Certifications
              </h2>
              <p>
                Government portal fees, statutory taxes, interest, late fees, and fees of
                independent practicing professionals (such as practicing Chartered Accountants,
                Company Secretaries, or Advocates where statutory certification or audit sign-off
                is required by law) are separate from our service fees unless explicitly specified
                in writing.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                5. No Guarantee of Tax Savings or Regulatory Outcomes
              </h2>
              <p>
                We apply diligent accounting and tax preparation practices, but we do not guarantee
                specific tax savings, refund amounts, portal processing timelines, or outcomes of
                governmental assessments or notices.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                6. Governing Law &amp; Jurisdiction
              </h2>
              <p>
                These Terms &amp; Conditions are governed by the laws of India. Any disputes
                arising in connection with use of this website or engagements shall be subject to
                the competent courts of New Delhi, India.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
