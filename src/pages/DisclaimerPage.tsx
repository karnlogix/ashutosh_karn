import React from 'react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SITE_CONFIG } from '../config/siteConfig';

export function DisclaimerPage() {
  return (
    <>
      <SeoHead
        title="Professional Disclaimer | Ashutosh Karn"
        description="Important professional and legal disclaimer regarding accounting support scope, non-CA status, reserved statutory attest functions, and informational tax guides."
        path="/disclaimer"
      />

      <section className="bg-white border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />
          <p className="text-xs font-medium text-slate-500 mb-2">
            Professional &amp; Regulatory Disclosure
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101C35]">
            Disclaimer
          </h1>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 space-y-7 text-sm sm:text-[15px] leading-relaxed text-slate-700">
            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                1. Non-Chartered Accountant &amp; Non-Attest Disclosure
              </h2>
              <p>
                {SITE_CONFIG.ownerFullName} ({SITE_CONFIG.domain}) is{' '}
                <strong className="text-[#101C35]">
                  not a practicing Chartered Accountant (CA)
                </strong>
                , does not hold membership of the Institute of Chartered Accountants of India
                (ICAI) as a practicing member, and does not hold a Certificate of Practice (CoP).
                Nothing on this website should be construed as a claim of Chartered Accountant
                designation, ICAI firm registration, or authorization to perform regulated attest
                functions.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                2. Distinction Between Support Services &amp; Reserved Statutory Functions
              </h2>
              <p>
                Services described on this website are strictly limited to non-attest financial and
                compliance support, including bookkeeping, general accounting, MIS and financial
                reporting, GST/ITR/TDS computation and filing assistance, compliance calendar
                tracking, and client-side pre-audit documentation preparation.
              </p>
              <p>
                Reserved statutory services under Indian law—including Statutory Audits under the
                Companies Act, 2013, Tax Audits under Section 44AB of the Income-tax Act, GST
                Audits, Net Worth / Turnover Certifications, and MCA/ROC statutory certifications
                mandating digital signature of a practicing CA, CS, or CMA—are{' '}
                <strong className="text-[#101C35]">not independently performed</strong>. Where an
                engagement requires statutory attestation or certification, it must be independently
                executed by a duly authorized practicing professional.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                3. Informational Nature of Website &amp; Resource Articles
              </h2>
              <p>
                All guides, checklists, tables, and sample dashboards published on{' '}
                {SITE_CONFIG.domain} are provided strictly for general informational purposes.
                Illustrative figures shown in visual previews are sample demo data and do not
                represent actual client outcomes.
              </p>
              <p>
                Indian taxation, GST, TDS, and corporate compliance laws are subject to frequent
                amendments through Finance Acts, CBDT/CBIC circulars, and MCA notifications.
                Readers should verify current statutory rules on official government portals (such
                as incometax.gov.in, gst.gov.in, tdscpc.gov.in, and mca.gov.in) or seek formal
                professional advice before acting on general content.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                4. No Guaranteed Outcomes
              </h2>
              <p>
                All services are subject to applicable Indian laws, client-supplied documentation
                accuracy, and regulatory eligibility. No guarantee is made regarding tax savings,
                refund approvals, or regulatory assessment results.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                5. Third-Party Accounting Software &amp; ERP Trademarks
              </h2>
              <p>
                Tally Prime is a registered trademark of Tally Solutions Pvt. Ltd., Zoho Books is
                a trademark of Zoho Corporation Pvt. Ltd., and Odoo is a trademark of Odoo S.A.{' '}
                {SITE_CONFIG.ownerFullName} operates as an independent accounting, configuration,
                and automation service provider and does not claim to be an authorised reseller,
                certified implementation partner, or official partner of Tally, Zoho, or Odoo.
                Software subscriptions and licences are procured directly by clients from official
                vendors or authorised channels, and technical features depend on vendor editions,
                versions, and supported modules.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
