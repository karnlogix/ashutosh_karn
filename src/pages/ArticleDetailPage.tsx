import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, Info, ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { RESOURCE_ARTICLES, getArticleBySlug } from '../data/articlesData';
import { SITE_CONFIG } from '../config/siteConfig';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  const jsonLd = useMemo(() => {
    if (!article) return undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        author: {
          '@type': 'Person',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.domain,
        },
        mainEntityOfPage: `${SITE_CONFIG.domain}/resources/${article.slug}`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Resources',
            item: `${SITE_CONFIG.domain}/resources`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: `${SITE_CONFIG.domain}/resources/${article.slug}`,
          },
        ],
      },
    ];
  }, [article]);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedArticles = article.relatedSlugs
    .map((s) => RESOURCE_ARTICLES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={`/resources/${article.slug}`}
        type="article"
        jsonLd={jsonLd}
      />

      {/* Article Header */}
      <header className="bg-white border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Resources', to: '/resources' },
              { label: article.title },
            ]}
          />

          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 mb-3">
              {article.category} &middot; By {article.author} &middot; Published{' '}
              {article.publishedDate} &middot; {article.readingTime}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
              {article.title}
            </h1>
            <p className="text-base text-slate-600 mt-4 leading-relaxed">{article.excerpt}</p>
          </div>
        </div>
      </header>

      {/* Article Body + Sticky TOC */}
      <section className="py-12 lg:py-16 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sidebar Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 order-2 lg:order-1">
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <p className="font-display text-xs font-bold tracking-wider text-[#101C35] uppercase mb-3">
                  Table of Contents
                </p>
                <nav aria-label="Article sections">
                  <ul className="space-y-2.5 text-sm">
                    {article.sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex items-start gap-2 text-slate-600 hover:text-[#2457D6] transition-colors"
                        >
                          <span className="font-mono text-xs text-slate-400 mt-0.5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Sidebar Consultation CTA */}
              <div className="bg-[#101C35] text-white rounded-lg p-6">
                <p className="font-display text-base font-bold leading-snug">
                  {article.ctaHeading}
                </p>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {article.ctaDescription}
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
                  >
                    <span>Get Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/services/${article.ctaServiceSlug}`}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-slate-200 bg-white/10 hover:bg-white/15 rounded-md transition-colors"
                  >
                    View Related Service
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main Prose Content */}
            <article className="lg:col-span-8 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10 space-y-8 order-1 lg:order-2 min-w-0">
              {/* Date-Awareness Notice */}
              <div className="bg-[#F7F9FC] border border-slate-200 rounded-md p-4 flex items-start gap-3 text-xs text-slate-600">
                <Info className="w-4 h-4 text-[#2457D6] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#101C35]">
                    Date-Aware Reference ({article.lastReviewed})
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    Scope: {article.applicablePeriod}. Indian tax thresholds, due dates, and portal
                    rules are periodically amended by Finance Acts, CBDT, CBIC, and MCA. Always
                    verify active notifications on official government portals before filing.
                  </p>
                </div>
              </div>

              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#101C35] leading-snug">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-[15.5px] leading-[1.75] text-slate-700"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 pl-1 pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-700"
                        >
                          <span className="text-[#2457D6] font-bold mt-0.5" aria-hidden="true">
                            &ndash;
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto border border-slate-200 rounded-md mt-3">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#F7F9FC] border-b border-slate-200">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 font-semibold text-[#101C35] whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 align-top leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-medium text-[#101C35]'
                                      : 'text-slate-600'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}

              {/* Official Government Sources */}
              <div className="pt-6 border-t border-slate-200">
                <h3 className="font-display text-sm font-bold text-[#101C35] mb-3">
                  Official Government Reference Portals
                </h3>
                <ul className="space-y-2">
                  {article.officialReferences.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2457D6] hover:text-[#1B46B2]"
                      >
                        <span>{ref.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                  Informational Disclaimer: This guide is published for general educational
                  awareness and does not constitute formal legal opinion or tax certification.
                  Please see our{' '}
                  <Link to="/disclaimer" className="underline hover:text-[#101C35]">
                    Professional Disclaimer
                  </Link>
                  .
                </p>
              </div>
            </article>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-14 pt-10 border-t border-slate-200">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-xl font-bold text-[#101C35]">Related Guides</h2>
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>All Resources</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((rel) => (
                  <article
                    key={rel.slug}
                    className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs text-slate-500">
                        {rel.category} &middot; {rel.readingTime}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#101C35] mt-2 leading-snug">
                        <Link
                          to={`/resources/${rel.slug}`}
                          className="hover:text-[#2457D6] transition-colors"
                        >
                          {rel.title}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      to={`/resources/${rel.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2457D6] mt-4"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
