import React from 'react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SITE_CONFIG } from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Ashutosh Karn"
        description="Privacy Policy detailing how AshutoshKarn.in collects, uses, safeguards, and retains contact and engagement information."
        path="/privacy-policy"
      />

      <section className="bg-white border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
          <p className="text-xs font-medium text-slate-500 mb-2">Last Updated: 2026</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101C35]">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 space-y-7 text-sm sm:text-[15px] leading-relaxed text-slate-700">
            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                1. Overview &amp; Commitment to Confidentiality
              </h2>
              <p>
                {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}) respects your privacy and handles
                all inquiry details and client financial records with strict confidentiality in
                accordance with applicable Indian data protection principles, including the Digital
                Personal Data Protection Act, 2023.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                2. Information We Collect
              </h2>
              <p>We collect only information you voluntarily provide when contacting us:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Contact details such as your full name, email address, and phone number.</li>
                <li>Business structure, selected service category, and inquiry notes.</li>
                <li>
                  During active engagements (only after written confirmation), accounting and tax
                  documents strictly required to execute the agreed scope of work.
                </li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                3. Purpose of Use
              </h2>
              <p>Information provided by you is used strictly to:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Respond to consultation inquiries and prepare accurate scope proposals.</li>
                <li>Deliver agreed accounting, bookkeeping, tax preparation, or MIS services.</li>
                <li>
                  Share compliance reminders and statutory deadline updates relevant to an active
                  engagement.
                </li>
              </ul>
              <p>
                We never sell, rent, or trade your personal or financial information to marketing
                brokers or unauthorized third parties.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                4. Third-Party Services &amp; Government Portals
              </h2>
              <p>
                When delivering compliance support, necessary filings are prepared for official
                Indian government portals (such as incometax.gov.in, gst.gov.in, tdscpc.gov.in, or
                mca.gov.in) solely upon client instruction and authorization. External links
                featured on this website are governed by their respective privacy policies.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#101C35]">
                5. Data Retention &amp; Deletion Requests
              </h2>
              <p>
                Inquiry records and engagement working papers are retained only for as long as
                reasonably required to provide services or comply with statutory record-keeping
                expectations. You may request access, correction, or deletion of your inquiry data
                at any time by writing to{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[#2457D6] underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
