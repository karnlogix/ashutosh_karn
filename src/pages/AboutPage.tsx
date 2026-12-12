import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShieldCheck, Layers, BookOpen } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { SITE_CONFIG } from '../config/siteConfig';
import consultingArchitectureImg from '../assets/images/consulting_architecture_1797078468777.jpg';

const CREDENTIALS = [
  {
    title: 'CA Intermediate (Both Groups Cleared)',
    body: 'Institute of Chartered Accountants of India (ICAI) — with subject exemptions in Advanced Accounting and Cost & Management Accounting.',
  },
  {
    title: 'Bachelor of Commerce (B.Com)',
    body: 'University of Delhi — academic foundation across Financial Accounting, Corporate Law, Taxation, and Auditing principles.',
  },
  {
    title: 'ICAI ICITSS Training',
    body: 'Completed mandatory Information Technology (90 hrs) and Orientation Programme (90 hrs) focused on digital accounting workflows and professional ethics.',
  },
  {
    title: 'SAP S/4HANA Cloud — Professional Services',
    body: 'Certified training in enterprise general ledger processes, cost centers, and structured financial workflows.',
  },
];

const SOFTWARE_PLATFORMS = [
  {
    name: 'Tally Prime',
    usage: 'Voucher accounting, GST ledgers, TDS registers, BRS, and trial balance reviews.',
  },
  {
    name: 'Zoho Books',
    usage: 'Cloud bookkeeping, invoicing workflows, GST reconciliation, and receivable tracking.',
  },
  {
    name: 'Microsoft Excel',
    usage: 'MIS packs, GSTR-2B reconciliations, fixed asset schedules, and variance models.',
  },
  {
    name: 'SAP S/4HANA Cloud',
    usage: 'Structured ERP general ledger extraction, vendor/customer aging, and reporting.',
  },
];

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      <SeoHead
        title="About Ashutosh Karn | Finance, Accounting & Compliance Partner"
        description="Learn about Ashutosh Karn's verified academic background, software capabilities, ethical standards, and structured approach to accounting, GST, taxation, and compliance support."
        path="/about"
      />

      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6]">
                ABOUT THE PRACTICE
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
                Structured Accounting &amp; Compliance Support Built on Precision and Clarity.
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                {SITE_CONFIG.brandName} operates as an independent financial, accounting, and
                business compliance support practice serving Indian individuals, freelancers,
                startups, proprietorships, partnerships, LLPs, and SMEs.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                The objective is straightforward: keep your books reconciled, your GST and tax
                documentation prepared ahead of deadlines, and your management reports clear enough
                to support sound business decisions—without jargon or unnecessary complexity.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
                >
                  <span>Schedule an Initial Discussion</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="w-full h-full min-h-[260px] rounded-lg overflow-hidden border border-slate-200 bg-[#101C35]">
                {!imgFailed ? (
                  <img
                    src={consultingArchitectureImg}
                    alt="Modern navy and glass architectural corporate facade representing structured financial consulting"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full p-8 flex flex-col justify-end text-white bg-gradient-to-br from-[#101C35] to-[#1B2A4A]">
                    <p className="font-display text-xl font-bold">{SITE_CONFIG.brandName}</p>
                    <p className="text-xs text-slate-300 mt-1">{SITE_CONFIG.tagline}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Academic & Technical Background */}
      <section className="py-16 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
              VERIFIED CREDENTIALS
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
              Academic Foundation &amp; Technical Training
            </h2>
            <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
              Every credential stated below reflects actual completed qualifications and training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="bg-white border border-slate-200 rounded-lg p-6"
              >
                <div className="flex items-start gap-3">
                  <BookOpen
                    className="w-5 h-5 text-[#2457D6] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-[#101C35]">
                      {cred.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{cred.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms & Workflow Approach */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
                SYSTEMS &amp; TOOLING
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
                Modern Accounting Tools, Clean Reconciliations
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Clean accounting depends on both regulatory awareness and disciplined software
                hygiene. Workflows are adapted to the accounting systems Indian businesses actually
                use.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SOFTWARE_PLATFORMS.map((tool) => (
                <div
                  key={tool.name}
                  className="bg-[#F7F9FC] border border-slate-200 rounded-lg p-5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="w-4 h-4 text-[#2457D6]" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold text-[#101C35]">{tool.name}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{tool.usage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ethical Boundaries & Professional Disclosure */}
      <section className="py-16 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <ShieldCheck
                className="w-6 h-6 text-[#101C35] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-3">
                <h2 className="font-display text-xl font-bold text-[#101C35]">
                  Professional Transparency &amp; Scope Boundaries
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Trust begins with honest representation. Ashutosh Karn is{' '}
                  <strong className="text-[#101C35]">not a Chartered Accountant (CA)</strong> and
                  does not hold ICAI membership or a Certificate of Practice (CoP).
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Services provided directly cover bookkeeping, accounting maintenance, GST and
                      TDS return preparation assistance, ITR computation support, compliance
                      calendar tracking, MIS reporting, and client-side audit preparation
                      documentation.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Reserved statutory functions—including statutory audits under the Companies
                      Act, tax audits under Section 44AB, GST audits, and independent statutory
                      certifications—are never offered independently and must be executed by an
                      authorized practicing Chartered Accountant or relevant statutory professional.
                    </span>
                  </li>
                </ul>
                <div className="pt-1">
                  <Link
                    to="/disclaimer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                  >
                    <span>Read Full Professional Disclaimer</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
