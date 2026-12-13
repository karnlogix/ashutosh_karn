import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { HeroSection } from '../components/home/HeroSection';
import { ServicesOverviewSection } from '../components/home/ServicesOverviewSection';
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection';
import { WhoWeServeSection } from '../components/home/WhoWeServeSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { PricingPreviewSection } from '../components/home/PricingPreviewSection';
import { FaqSection } from '../components/home/FaqSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { ErpSpotlightSection } from '../components/erp/ErpSpotlightSection';
import { SoftwareComparisonSection } from '../components/erp/SoftwareComparisonSection';
import { SoftwareSelectionSection } from '../components/erp/SoftwareSelectionSection';
import { SITE_CONFIG } from '../config/siteConfig';
import { HOMEPAGE_FAQS } from '../data/homeData';
import { RESOURCE_ARTICLES } from '../data/articlesData';

export function HomePage() {
  const featuredArticles = RESOURCE_ARTICLES.slice(0, 3);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
        description: SITE_CONFIG.description,
        email: SITE_CONFIG.contact.email,
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        sameAs: [SITE_CONFIG.contact.linkedinUrl],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
    [],
  );

  return (
    <>
      <SeoHead
        title="Ashutosh Karn | Accounting, Taxation, Compliance & ERP Solutions in India"
        description="Accounting, taxation, compliance & business automation under one roof: bookkeeping, GST, ITR, TDS, MIS, Tally Prime, Zoho Books, and Odoo ERP solutions in India."
        path="/"
        jsonLd={jsonLd}
      />

      <HeroSection />
      <ServicesOverviewSection />
      <ErpSpotlightSection />
      <SoftwareComparisonSection />
      <SoftwareSelectionSection />
      <WhyChooseUsSection />
      <WhoWeServeSection />
      <HowItWorksSection />
      <PricingPreviewSection />

      {/* Concise Resources Spotlight for Internal Linking & Topical Authority */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-[#2457D6] mb-2">
                KNOWLEDGE CENTRE
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101C35]">
                Practical Indian Tax &amp; Compliance Guides
              </h2>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2] whitespace-nowrap"
            >
              <span>Browse All 10 Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-[#F7F9FC] border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500">
                    {article.category} &middot; {article.readingTime} &middot;{' '}
                    {article.lastReviewed}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#101C35] mt-2.5 leading-snug">
                    <Link
                      to={`/resources/${article.slug}`}
                      className="hover:text-[#2457D6] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200/70">
                  <Link
                    to={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C35] hover:text-[#2457D6] transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
